import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { FOUNDERS_STORY, RESTAURANT_INFO } from '@/data/restaurant';

describe('content & restaurant data contract', () => {
  it('matches docs/CONTENT.md founders copy character for character', () => {
    const contentPath = path.resolve(process.cwd(), 'docs/CONTENT.md');
    const markdown = fs.readFileSync(contentPath, 'utf8');
    const paragraph = markdown
      .split(/\r?\n/)
      .find((line) => line.startsWith('Chers amis, derrière chaque plat'));

    expect(paragraph).toBeDefined();
    expect(FOUNDERS_STORY).toBe(paragraph);
    expect(RESTAURANT_INFO.foundersStory).toBe(paragraph);
  });

  it('does not invent unvalidated commercial fields', () => {
    expect(RESTAURANT_INFO.address).toBeUndefined();
    expect(RESTAURANT_INFO.hours).toBeUndefined();
    expect(RESTAURANT_INFO.phone).toBeUndefined();
    expect(RESTAURANT_INFO.email).toBeUndefined();
    expect(RESTAURANT_INFO.reservationPolicy).toBeUndefined();
    expect(RESTAURANT_INFO.verifiedAt).toBeUndefined();
  });

  it('uses the verified official Instagram account URL', () => {
    expect(RESTAURANT_INFO.socialLinks.instagram).toBe('https://www.instagram.com/westafriica/');
  });
});
