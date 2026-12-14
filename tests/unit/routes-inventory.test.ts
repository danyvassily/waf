import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { PRIMARY_NAV_ITEMS, ROUTES } from '@/lib/routes';

const ALLOWED_APP_FILES = new Set([
  '_layout.tsx',
  '+html.tsx',
  'index.tsx',
  'carte.tsx',
  'a-propos.tsx',
  '+not-found.tsx',
]);

const FORBIDDEN_PATTERNS = [/V2/i, /Final/i, /Copy/i, /backup/i];

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(full));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

describe('routes inventory & anti-duplication contract', () => {
  it('exposes strictly the three commercial routes and technical files in app/', () => {
    const appDir = path.resolve(process.cwd(), 'app');
    const files = walkFiles(appDir).map((f) => path.relative(appDir, f));
    expect(files.sort()).toEqual([...ALLOWED_APP_FILES].sort());
  });

  it('contains no forbidden duplicate/variant filenames in app/ or src/', () => {
    const appFiles = walkFiles(path.resolve(process.cwd(), 'app'));
    const srcFiles = walkFiles(path.resolve(process.cwd(), 'src'));
    for (const file of [...appFiles, ...srcFiles]) {
      const base = path.basename(file);
      for (const pattern of FORBIDDEN_PATTERNS) {
        expect(base, `Forbidden filename detected: ${file}`).not.toMatch(pattern);
      }
    }
  });

  it('defines strictly three primary navigation links matching the three commercial routes', () => {
    expect(PRIMARY_NAV_ITEMS).toHaveLength(3);
    expect(PRIMARY_NAV_ITEMS.map((i) => i.href)).toEqual([
      ROUTES.home,
      ROUTES.menu,
      ROUTES.about,
    ]);
  });
});
