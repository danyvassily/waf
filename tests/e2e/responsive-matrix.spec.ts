import { expect, test } from '@playwright/test';
import { continueOnHome } from './welcome';

/**
 * Matrice complète des 21 viewports exigés par rules/RESPONSIVE.md
 * (320 px → 2560 px + mobile paysage 667×375).
 */
const MATRIX_VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-393', width: 393, height: 852 },
  { name: 'mobile-414', width: 414, height: 896 },
  { name: 'mobile-430', width: 430, height: 932 },
  { name: 'mobile-480', width: 480, height: 854 },
  { name: 'phablet-600', width: 600, height: 960 },
  { name: 'mobile-landscape-667x375', width: 667, height: 375 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'tablet-810', width: 810, height: 1080 },
  { name: 'tablet-820', width: 820, height: 1180 },
  { name: 'tablet-834', width: 834, height: 1194 },
  { name: 'tablet-1024', width: 1024, height: 768 },
  { name: 'laptop-1180', width: 1180, height: 820 },
  { name: 'laptop-1280', width: 1280, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1536', width: 1536, height: 864 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
  { name: 'desktop-2560', width: 2560, height: 1440 },
] as const;

const ROUTES = ['/', '/carte', '/a-propos'] as const;

test.describe('WAF LOT 06 — Full 21-viewport responsive matrix & interactive states', () => {
  for (const route of ROUTES) {
    test(`21-viewport zero overflow & visible bounds on ${route}`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await page.setViewportSize({ width: 320, height: 568 });
      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status()).toBe(200);

      for (const vp of MATRIX_VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.waitForTimeout(40);

        const audit = await page.evaluate(() => {
          const docEl = document.documentElement;
          const cw = docEl.clientWidth;
          const interactive = Array.from(
            document.querySelectorAll('a, button, [role="button"], [role="link"], [role="tab"]'),
          );
          const outOfBounds: string[] = [];
          for (const el of interactive) {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (rect.right > cw + 1.5 || rect.left < -1.5) {
              outOfBounds.push(
                `${el.tagName}:${(el.textContent ?? '').trim().slice(0, 24)}[${Math.round(rect.left)}..${Math.round(rect.right)}/${cw}]`,
              );
            }
          }
          return {
            docScrollWidth: docEl.scrollWidth,
            docClientWidth: cw,
            bodyScrollWidth: document.body.scrollWidth,
            bodyClientWidth: document.body.clientWidth,
            outOfBounds: outOfBounds.slice(0, 5),
          };
        });

        expect(
          audit.docScrollWidth,
          `${route} @ ${vp.name} (${vp.width}x${vp.height}) docScrollWidth`,
        ).toBeLessThanOrEqual(audit.docClientWidth + 1);
        expect(
          audit.bodyScrollWidth,
          `${route} @ ${vp.name} (${vp.width}x${vp.height}) bodyScrollWidth`,
        ).toBeLessThanOrEqual(audit.bodyClientWidth + 1);
        expect(audit.outOfBounds, `${route} @ ${vp.name} interactive bounds`).toEqual([]);
      }

      expect(pageErrors).toEqual([]);
    });
  }

  test('mobile burger menu opens without overflow, closes on Escape and restores focus (320px)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await continueOnHome(page);

    const toggle = page.getByRole('button', { name: 'Ouvrir le menu de navigation' });
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();
    await expect(
      page.getByRole('button', { name: 'Fermer le menu de navigation' }),
    ).toHaveAttribute('aria-expanded', 'true');

    const mobileNav = page.getByRole('navigation', { name: 'Navigation mobile' });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.locator('a[aria-current="page"]')).toHaveAttribute('href', '/');

    const overflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
    }));
    expect(overflow.sw).toBeLessThanOrEqual(overflow.cw + 1);

    await page.keyboard.press('Escape');
    await expect(mobileNav).toHaveCount(0);

    const closeToggle = page.getByRole('button', { name: 'Ouvrir le menu de navigation' });
    await expect(closeToggle).toBeFocused();
  });

  test('menu detail modal opens cleanly at 320px and closes on Escape', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/carte', { waitUntil: 'networkidle' });

    const thieb = page.getByRole('button', { name: /^Thiéb rouge - poulet/ });
    await expect(thieb.locator('[data-part="plateTitle"]')).toHaveText('Thiéb');
    await expect(thieb.locator('[data-part="name"]')).toHaveText('rouge poulet');
    await thieb.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('heading', { level: 2 })).toHaveText('Thiéb rouge - poulet');
    await expect(dialog).toContainText('Cuisse de poulet, riz cassé rouge');
    await expect(dialog.getByRole('link', { name: /Commander au/ })).toHaveAttribute(
      'href',
      'tel:+33380513055',
    );

    const overflow = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
    }));
    expect(overflow.sw).toBeLessThanOrEqual(overflow.cw + 1);

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
  });

  test('200% text zoom keeps zero horizontal overflow on mobile and desktop', async ({ page }) => {
    for (const vp of [
      { width: 375, height: 812 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(vp);
      for (const route of ROUTES) {
        await page.goto(route, { waitUntil: 'networkidle' });
        await page.evaluate(() => {
          document.documentElement.style.fontSize = '200%';
        });
        await page.waitForTimeout(40);
        const metrics = await page.evaluate(() => ({
          sw: document.documentElement.scrollWidth,
          cw: document.documentElement.clientWidth,
        }));
        expect(metrics.sw, `${route} @ ${vp.width}px 200% zoom`).toBeLessThanOrEqual(
          metrics.cw + 1,
        );
      }
    }
  });
});
