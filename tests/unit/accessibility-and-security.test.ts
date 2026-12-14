import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { COLORS } from '@/design/tokens';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

function linearize(c: number): number {
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function walkSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkSourceFiles(full));
    } else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

describe('WAF LOT 07 — WCAG 2.2 AA contrast & client bundle security', () => {
  const AA_NORMAL_PAIRS: readonly [string, string, string][] = [
    ['inkPrimary on cream', COLORS.inkPrimary, COLORS.cream],
    ['inkSecondary on cream', COLORS.inkSecondary, COLORS.cream],
    ['inkMuted on cream', COLORS.inkMuted, COLORS.cream],
    ['inkMuted on creamCard', COLORS.inkMuted, COLORS.creamCard],
    ['orangeTextOnCream on cream', COLORS.orangeTextOnCream, COLORS.cream],
    ['orangeTextOnCream on creamElevated', COLORS.orangeTextOnCream, COLORS.creamElevated],
    ['greenTextOnCream on creamElevated', COLORS.greenTextOnCream, COLORS.creamElevated],
    ['greenTextOnCream on creamCard', COLORS.greenTextOnCream, COLORS.creamCard],
    ['redLink on cream', COLORS.redLink, COLORS.cream],
    ['white on headerBg', COLORS.white, COLORS.headerBg],
    ['whiteWarm on surfaceDark', COLORS.whiteWarm, COLORS.surfaceDark],
    ['whiteMuted on footerBg', COLORS.whiteMuted, COLORS.footerBg],
    ['goldAccent on headerBg', COLORS.goldAccent, COLORS.headerBg],
    ['goldAccent on brownDark', COLORS.goldAccent, COLORS.brownDark],
    ['headerBg on orangeCta (primary CTA)', COLORS.headerBg, COLORS.orangeCta],
    ['white on redAlert (no-reservation banner)', COLORS.white, COLORS.redAlert],
    ['white on greenTextOnCream (active veggie chip)', COLORS.white, COLORS.greenTextOnCream],
  ];

  it('meets WCAG 2.2 AA (>= 4.5:1) for all normal text token pairs', () => {
    for (const [label, fg, bg] of AA_NORMAL_PAIRS) {
      const ratio = contrastRatio(fg, bg);
      expect(ratio, `${label} (${fg} on ${bg}) = ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('contains zero leaked secrets or private keys in app/ and src/', () => {
    const root = process.cwd();
    const files = [
      ...walkSourceFiles(path.join(root, 'app')),
      ...walkSourceFiles(path.join(root, 'src')),
    ];
    const secretPatterns = [
      /ghp_[A-Za-z0-9]{20,}/,
      /github_pat_[A-Za-z0-9_]{20,}/,
      /sk-[A-Za-z0-9]{20,}/,
      /AIza[0-9A-Za-z_-]{30,}/,
      /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/,
    ];
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      for (const pattern of secretPatterns) {
        expect(content, `Secret pattern ${pattern} matched in ${file}`).not.toMatch(pattern);
      }
    }
  });
});
