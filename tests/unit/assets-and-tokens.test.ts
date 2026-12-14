import { describe, expect, it } from 'vitest';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { COLORS, LAYOUT } from '@/design/tokens';

function walkBinaryAssets(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkBinaryAssets(full));
    } else if (/\.(png|jpe?g|webp|ico)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

describe('design system tokens & zero-duplicate media contract', () => {
  it('matches measured Ref 01 core colors and WCAG touch targets', () => {
    expect(COLORS.headerBg).toBe('#160E09');
    expect(COLORS.brownDark).toBe('#2A1B12');
    expect(COLORS.cream).toBe('#F4EBE2');
    expect(COLORS.orangeCta).toBe('#E47B28');
    expect(COLORS.redAlert).toBe('#971817');
    expect(LAYOUT.minTouchTarget).toBeGreaterThanOrEqual(44);
  });

  it('contains zero duplicate binary assets by SHA-256 inside assets/', () => {
    const assetsDir = path.resolve(process.cwd(), 'assets');
    const files = walkBinaryAssets(assetsDir);
    expect(files.length).toBeGreaterThanOrEqual(35);

    const byHash = new Map<string, string>();
    for (const file of files) {
      const hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
      const prev = byHash.get(hash);
      expect(prev, `Duplicate asset SHA-256: ${file} matches ${prev}`).toBeUndefined();
      byHash.set(hash, path.relative(assetsDir, file));
    }
  });
});
