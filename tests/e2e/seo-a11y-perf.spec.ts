import { expect, test } from '@playwright/test';

const COMMERCIAL_ROUTES = ['/', '/carte', '/a-propos'] as const;

test.describe('WAF LOT 07 — SEO, WCAG 2.2 AA accessibility & lab performance', () => {
  test('exposes unique titles, descriptions, Open Graph, valid JSON-LD, robots.txt and 404 noindex', async ({
    page,
  }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();

    for (const route of COMMERCIAL_ROUTES) {
      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status()).toBe(200);

      const seo = await page.evaluate(() => {
        const title = document.title.trim();
        const desc =
          document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim() ?? '';
        const ogTitle =
          document.querySelector('meta[property="og:title"]')?.getAttribute('content')?.trim() ??
          '';
        const ogDesc =
          document
            .querySelector('meta[property="og:description"]')
            ?.getAttribute('content')
            ?.trim() ?? '';
        const ogImage =
          document.querySelector('meta[property="og:image"]')?.getAttribute('content')?.trim() ??
          '';
        const jsonLdScripts = Array.from(
          document.querySelectorAll('script[type="application/ld+json"]'),
        ).map((s) => s.textContent ?? '');
        return {
          lang: document.documentElement.getAttribute('lang'),
          title,
          desc,
          ogTitle,
          ogDesc,
          ogImage,
          jsonLdScripts,
        };
      });

      expect(seo.lang).toBe('fr');
      expect(seo.title.length, `title on ${route}`).toBeGreaterThan(10);
      expect(seo.desc.length, `description on ${route}`).toBeGreaterThan(40);
      expect(seo.ogTitle.length, `og:title on ${route}`).toBeGreaterThan(10);
      expect(seo.ogDesc.length, `og:description on ${route}`).toBeGreaterThan(20);
      expect(seo.ogImage).toBe('/og-image.jpg');
      expect(seo.jsonLdScripts.length, `JSON-LD count on ${route}`).toBeGreaterThanOrEqual(1);

      for (const raw of seo.jsonLdScripts) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        expect(parsed['@context']).toBe('https://schema.org');
        expect(typeof parsed['@type']).toBe('string');
      }

      titles.add(seo.title);
      descriptions.add(seo.desc);
    }

    expect(titles.size).toBe(3);
    expect(descriptions.size).toBe(3);

    const robotsRes = await page.request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain('User-agent: *');
    expect(robotsBody).toContain('Allow: /');

    const notFoundRes = await page.goto('/route-introuvable-lot07', { waitUntil: 'networkidle' });
    expect(notFoundRes?.status()).toBe(404);
    const robotsMeta = await page
      .locator('meta[name="robots"]')
      .getAttribute('content');
    expect(robotsMeta).toContain('noindex');
  });

  test('enforces landmarks, single H1, loaded images with alt text and accessible control names', async ({
    page,
  }) => {
    for (const route of COMMERCIAL_ROUTES) {
      const failedRequests: string[] = [];
      const onResponse = (res: { status: () => number; url: () => string }) => {
        if (res.status() >= 400 && !res.url().includes('fonts.googleapis.com')) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      };
      page.on('response', onResponse);

      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(route, { waitUntil: 'networkidle' });
      page.off('response', onResponse);

      expect(failedRequests, `failed assets on ${route}`).toEqual([]);

      const a11y = await page.evaluate(() => {
        const banner = document.querySelectorAll('[role="banner"], header').length;
        const nav = document.querySelectorAll('[role="navigation"], nav').length;
        const main = document.querySelectorAll('[role="main"], main').length;
        const contentinfo = document.querySelectorAll('[role="contentinfo"], footer').length;

        const h1Count = document.querySelectorAll('h1, [role="heading"][aria-level="1"]').length;
        const imgs = Array.from(document.querySelectorAll('img'));
        const brokenImgs = imgs
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.src);
        const missingAltImgs = imgs
          .filter((img) => {
            const hidden = img.getAttribute('aria-hidden') === 'true';
            const alt = (img.getAttribute('alt') ?? '').trim();
            const ariaLabel = (img.getAttribute('aria-label') ?? '').trim();
            return !hidden && !alt && !ariaLabel;
          })
          .map((img) => img.src);

        const controls = Array.from(
          document.querySelectorAll('a, button, [role="button"], [role="link"], [role="tab"]'),
        );
        const unnamedControls = controls
          .filter((el) => {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) return false;
            const text = (el.textContent ?? '').trim();
            const label = (el.getAttribute('aria-label') ?? '').trim();
            return !text && !label;
          })
          .map((el) => el.outerHTML.slice(0, 80));

        return {
          banner,
          nav,
          main,
          contentinfo,
          h1Count,
          imgCount: imgs.length,
          brokenImgs,
          missingAltImgs,
          unnamedControls,
        };
      });

      expect(a11y.banner, `banner on ${route}`).toBeGreaterThanOrEqual(1);
      expect(a11y.nav, `navigation on ${route}`).toBeGreaterThanOrEqual(1);
      expect(a11y.main, `main on ${route}`).toBeGreaterThanOrEqual(1);
      expect(a11y.contentinfo, `contentinfo on ${route}`).toBeGreaterThanOrEqual(1);
      expect(a11y.h1Count, `exact H1 count on ${route}`).toBe(1);
      expect(a11y.imgCount, `images present on ${route}`).toBeGreaterThan(0);
      expect(a11y.brokenImgs, `broken images on ${route}`).toEqual([]);
      expect(a11y.missingAltImgs, `missing alt on ${route}`).toEqual([]);
      expect(a11y.unnamedControls, `unnamed controls on ${route}`).toEqual([]);

      await page.keyboard.press('Tab');
      const activeTag = await page.evaluate(() => document.activeElement?.tagName ?? '');
      expect(activeTag).not.toBe('BODY');
    }
  });

  test('keeps lab CLS <= 0.1 and responsive local load on all three routes', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'PerformanceObserver CLS/LCP lab check runs on Chromium');

    for (const route of COMMERCIAL_ROUTES) {
      await page.addInitScript(() => {
        (window as unknown as { __wafCls: number }).__wafCls = 0;
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              const shift = entry as PerformanceEntry & {
                hadRecentInput?: boolean;
                value?: number;
              };
              if (!shift.hadRecentInput && typeof shift.value === 'number') {
                (window as unknown as { __wafCls: number }).__wafCls += shift.value;
              }
            }
          }).observe({ type: 'layout-shift', buffered: true });
        } catch {
          // Unsupported in some environments
        }
      });

      await page.setViewportSize({ width: 393, height: 852 });
      const t0 = Date.now();
      await page.goto(route, { waitUntil: 'networkidle' });
      const loadMs = Date.now() - t0;
      await page.waitForTimeout(150);

      const cls = await page.evaluate(
        () => (window as unknown as { __wafCls?: number }).__wafCls ?? 0,
      );
      expect(cls, `CLS on ${route}`).toBeLessThanOrEqual(0.1);
      expect(loadMs, `local load ms on ${route}`).toBeLessThan(5000);
    }
  });
});
