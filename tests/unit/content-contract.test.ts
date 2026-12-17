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

  it('uses the flyer phone number and the supplied contact email', () => {
    expect(RESTAURANT_INFO.address).toBe("64 rue d'Auxonne, 21000 Dijon");
    expect(RESTAURANT_INFO.phone).toBe('03 80 51 30 55');
    expect(RESTAURANT_INFO.phoneHref).toBe('tel:+33380513055');
    expect(RESTAURANT_INFO.hours.length).toBeGreaterThanOrEqual(5);
    expect(RESTAURANT_INFO.email).toBe('westafrica224@gmail.com');
    expect(RESTAURANT_INFO.reservationPolicyTitle).toBe('PAS DE RÉSERVATION');
    expect(RESTAURANT_INFO.verifiedAt).toBe('2026-12-14');
  });

  it('closes at midnight on Friday and Saturday and keeps Saturday lunch', () => {
    expect(RESTAURANT_INFO.hours.slice(-3)).toEqual([
      { day: 'Vendredi', evening: '18h30 – 00h00' },
      { day: 'Samedi', midday: '11h30 – 14h30', evening: '18h30 – 00h00' },
      { day: 'Dimanche', evening: '18h30 – 23h00' },
    ]);
  });

  it('uses the verified official Instagram account URL', () => {
    expect(RESTAURANT_INFO.socialLinks.instagram).toBe('https://www.instagram.com/westafriica/');
  });
});
