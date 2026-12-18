import { expect, test } from '@playwright/test';
import { continueOnHome } from './welcome';

const MOBILE_VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 393, height: 852 },
] as const;
const LOT10_ROUTES = ['/', '/carte', '/a-propos'] as const;
const LOT10_VIEWPORTS = [
  { width: 320, height: 568 },
  { width: 375, height: 812 },
  { width: 393, height: 852 },
  { width: 768, height: 1024 },
] as const;

test.describe('Accueil mobile — image du hero visible et bas de page sans chevauchement', () => {
  test('actualités • photos proportionnées et liens vers la carte et les horaires', async ({
    page,
  }) => {
    await page.goto('/#actualites', { waitUntil: 'networkidle' });
    await expect(page.getByRole('dialog')).toHaveCount(0);
    const news = page.locator('#actualites');
    await expect(news).toContainText(
      'Un plat complet et savoureux 100% végétarien inspiré des saveurs africaines',
    );
    const photos = news.locator('#actualite-bissap, #actualite-veggie');
    await expect(news).toBeInViewport();
    await expect(photos).toHaveCount(2);

    for (const width of [320, 393, 639, 640, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect.poll(() =>
        photos.evaluateAll((images) =>
          images.every((photo) => {
            const frame = photo.getBoundingClientRect();
            const image = photo.querySelector('img');
            if (!image?.naturalWidth) return false;
            const rect = image.getBoundingClientRect();
            return frame.width > 100 && frame.width <= innerWidth &&
              frame.height >= frame.width * 0.8 && frame.height <= frame.width * 1.2 &&
              rect.width >= frame.width - 16 && rect.height >= frame.height - 16 &&
              rect.width <= frame.width * 1.2 && rect.height <= frame.height * 1.2;
          }),
        ),
      ).toBe(true);
    }

    await news.getByRole('link', { name: 'Découvrir la carte' }).click();
    await expect(page).toHaveURL(/\/carte$/);
    await page.goBack();
    await page.setViewportSize({ width: 393, height: 852 });
    await news.getByRole('link', { name: 'Horaires et accès' }).click();
    await expect(page.locator('#horaires')).toBeInViewport();
  });

  for (const vp of MOBILE_VIEWPORTS) {
    test(`image du plat visible et non assombrie à ${vp.width}px`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto('/', { waitUntil: 'networkidle' });
      await continueOnHome(page);

      const band = page.getByTestId('hero-dish-image');
      await expect(band).toBeVisible();
      const box = await band.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.width).toBeGreaterThanOrEqual(vp.width - 1);
      expect(box!.height).toBeGreaterThanOrEqual(200);

      const orderLink = page.getByRole('link', { name: 'Commander au 03 80 51 30 55' });
      await expect(orderLink).toBeInViewport({ ratio: 1 });

      // L'image est réellement chargée et utilise la photo du hero desktop.
      const img = band.locator('img').first();
      await expect(img).toBeVisible();
      expect(await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);

      // Luminance moyenne de la zone haute (hors fondu final) : le plat doit se voir,
      // contrairement à l'ancien scrim 0.45→0.95 qui rendait le fond quasi noir.
      const png = await page.screenshot({
        clip: { x: box!.x, y: box!.y, width: box!.width, height: Math.floor(box!.height * 0.65) },
      });
      const luminance = await page.evaluate(async (b64) => {
        const image = new window.Image();
        image.src = `data:image/png;base64,${b64}`;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(image, 0, 0);
        const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) {
          sum += 0.2126 * (data[i] ?? 0) + 0.7152 * (data[i + 1] ?? 0) + 0.0722 * (data[i + 2] ?? 0);
        }
        return sum / (data.length / 4);
      }, png.toString('base64'));
      expect(luminance).toBeGreaterThan(55);

      // Titre h1 toujours lisible : fond opaque sous le texte (hors image).
      const h1 = page.getByRole('heading', { level: 1 });
      const h1Box = await h1.boundingBox();
      expect(h1Box?.y ?? 0).toBeGreaterThanOrEqual(box!.y + box!.height - 1);
    });

    test(`aucun chevauchement de textes/liens en bas d'accueil à ${vp.width}px`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto('/', { waitUntil: 'networkidle' });

      const overlaps = await page.evaluate(() => {
        const footer = document.querySelector('[role="contentinfo"]');
        const main = document.querySelector('[role="main"]');
        const out: string[] = [];
        if (!footer) out.push('MISSING footer [role="contentinfo"]');
        if (!main) out.push('MISSING main [role="main"]');
        if (!footer || !main) return out;
        const leavesOf = (root: Element) =>
          Array.from(root.querySelectorAll('*')).filter(
            (el) => el.children.length === 0 && (el.textContent ?? '').trim().length > 0,
          );
        // Comparaisons internes (footer, main) puis croisées (main vs footer).
        const groups: Element[][] = [leavesOf(footer), leavesOf(main), [...leavesOf(main), ...leavesOf(footer)]];
        for (const leaves of groups) {
          const rects = leaves.map((el) => ({
            text: (el.textContent ?? '').trim().slice(0, 30),
            r: el.getBoundingClientRect(),
          }));
          for (let i = 0; i < rects.length; i++) {
            for (let j = i + 1; j < rects.length; j++) {
              const ra = rects[i];
              const rb = rects[j];
              if (!ra || !rb) continue;
              const a = ra.r;
              const b = rb.r;
              if (a.width === 0 || b.width === 0 || a.height === 0 || b.height === 0) continue;
              const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
              const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
              if (w > 2 && h > 2) out.push(`${ra.text} <> ${rb.text}`);
            }
          }
        }
        return [...new Set(out)];
      });
      expect(overlaps).toEqual([]);

      const noHScroll = await page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
      );
      expect(noHScroll).toBe(true);
    });
  }

  for (const route of LOT10_ROUTES) {
    for (const vp of LOT10_VIEWPORTS) {
      test(`aucun chevauchement texte/lien sur ${route} à ${vp.width}px`, async ({ page }) => {
        await page.setViewportSize(vp);
        await page.goto(route, { waitUntil: 'networkidle' });

        const overlaps = await page.evaluate(() => {
          const footer = document.querySelector('[role="contentinfo"]');
          const main = document.querySelector('[role="main"]');
          const out: string[] = [];
          if (!footer) out.push('MISSING footer [role="contentinfo"]');
          if (!main) out.push('MISSING main [role="main"]');
          if (!footer || !main) return out;

          const leavesOf = (root: Element) =>
            Array.from(root.querySelectorAll('*')).filter(
              (el) => el.children.length === 0 && (el.textContent ?? '').trim().length > 0,
            );
          const mainLeaves = leavesOf(main);
          const footerLeaves = leavesOf(footer);
          const groups: Element[][] = [footerLeaves, mainLeaves, [...mainLeaves, ...footerLeaves]];

          for (const leaves of groups) {
            const rects = leaves.map((el) => ({
              text: (el.textContent ?? '').trim().slice(0, 30),
              r: el.getBoundingClientRect(),
            }));
            for (let i = 0; i < rects.length; i++) {
              for (let j = i + 1; j < rects.length; j++) {
                const first = rects[i];
                const second = rects[j];
                if (!first || !second) continue;
                const width = Math.min(first.r.right, second.r.right) - Math.max(first.r.left, second.r.left);
                const height = Math.min(first.r.bottom, second.r.bottom) - Math.max(first.r.top, second.r.top);
                if (width > 2 && height > 2) out.push(`${first.text} <> ${second.text}`);
              }
            }
          }
          return [...new Set(out)];
        });

        expect(overlaps, `${route} @ ${vp.width}px`).toEqual([]);

        const noHScroll = await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1 &&
            document.body.scrollWidth <= document.body.clientWidth + 1,
        );
        expect(noHScroll, `${route} @ ${vp.width}px horizontal overflow`).toBe(true);
      });
    }
  }

  test('l\'image du hero mobile est la même source que celle du desktop', async ({ page }) => {
    // Le rendu adaptatif remplace le bandeau statique une fois la page hydratée.
    const hero = page.getByRole('main').locator('img[src*="hero-west-africa"]');
    const source = () => hero.evaluate((image: HTMLImageElement) => image.currentSrc || image.src);

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.getByTestId('hero-dish-image')).toHaveCount(0);
    await expect(hero).toBeVisible();
    await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1440);
    const desktopSrc = await source();
    expect(desktopSrc).not.toBe('');

    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.getByTestId('hero-dish-image')).toBeVisible();
    const mobileImage = page.getByTestId('hero-dish-image').locator('img');
    await expect(mobileImage).toBeVisible();
    await expect.poll(() => mobileImage.evaluate((el: HTMLImageElement) => el.currentSrc || el.src)).toBe(desktopSrc);
  });

  test('desktop 1440px : hero conserve le scrim latéral sans bandeau mobile', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.getByTestId('hero-dish-image')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
