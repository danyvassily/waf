import { expect, test } from '@playwright/test';
import { continueOnHome } from './welcome';

const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-393', width: 393, height: 852 },
  { name: 'mobile-landscape-667x375', width: 667, height: 375 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-2560', width: 2560, height: 1440 },
] as const;

const ROUTES = ['/', '/carte', '/a-propos'] as const;

const EXPECTED_FOUNDERS_COPY =
  "Chers amis, derrière chaque plat que vous dégustez chez WEST AFRICA, il y a l'histoire de deux jeunes passionnés de Dijon : Ibrahim et Jean-Brice. Ils ont voulu partager avec vous les saveurs authentiques et riches de l'Afrique de l'Ouest, qu'ils affectionnent tant. En créant ce lieu chaleureux, ils avaient en tête de vous offrir bien plus qu'un simple repas, mais une véritable expérience culinaire. Chaque bouchée est préparée avec soin pour vous faire voyager, et c'est un plaisir pour eux de vous accueillir jour après jour. Alors, installez-vous et laissez-vous guider par leurs passions et découvertes.";

test.describe('WAF LOT 01 infrastructure smoke, routing & zero-overflow', () => {
  test('orders by phone on every page and keeps email for other enquiries', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    for (const route of ROUTES) {
      await page.goto(route);
      const phoneLinks = page.locator('a[href^="tel:"]');
      await expect(phoneLinks.first()).toBeVisible();
      expect(await phoneLinks.count()).toBeGreaterThanOrEqual(2);
      for (const link of await phoneLinks.all()) {
        await expect(link).toHaveAttribute('href', 'tel:+33380513055');
      }
      await expect(page.getByRole('main')).toContainText(/livraison sur Dijon et alentours/i);
      await expect(page.locator('body')).not.toContainText(/livraison indépendante/i);
      const footer = page.getByRole('contentinfo');
      await expect(footer).toContainText('Livraison sur Dijon et alentours');
      await expect(footer).toContainText('Devis pour un événement');
      await expect(footer.locator('a[href^="mailto:"]')).toHaveAttribute(
        'href',
        'mailto:westafrica224@gmail.com',
      );
      if (route === '/a-propos') {
        await expect(page.locator('#contact')).toContainText('Événements et devis');
        await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute(
          'href',
          'mailto:westafrica224@gmail.com',
        );
      } else {
        await expect(page.getByRole('link', { name: 'Commander au 03 80 51 30 55' })).toBeVisible();
      }
    }
  });

  test('keeps both menu panels interactive and filterable on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/carte', { waitUntil: 'networkidle' });
    const dishes = page.getByRole('button', { name: /Voir les ingrédients/ });
    await expect(dishes).toHaveCount(46);
    await expect(dishes.first()).toHaveAccessibleName(/^Yassa-poulet/);
    const labels = await dishes.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute('aria-label')),
    );
    expect(new Set(labels).size).toBe(labels.length);
    await expect(page.locator('#carte [data-part="spread"]')).toHaveCount(2);
    const yassa = dishes.first();
    await expect(yassa.locator('[data-part="plateTitle"]')).toHaveText('Yassa');
    await expect(yassa.locator('[data-part="name"]')).toHaveText('poulet');
    expect(await yassa.locator('img').evaluate((node: HTMLImageElement) => node.naturalWidth)).toBe(
      550,
    );
    await yassa.click();
    const detail = page.getByRole('dialog');
    await expect(detail).toHaveAccessibleName('Yassa-poulet');
    await expect(detail.getByRole('heading', { level: 2 })).toHaveText('Yassa-poulet');
    await expect(detail).toContainText('Cuisse de poulet marinée');
    await expect(detail).toContainText('olives');
    await expect(detail).toContainText('riz blanc parfumé');
    await expect(detail).not.toContainText(/chou|carotte/);
    await page.keyboard.press('Escape');
    await expect(detail).toHaveCount(0);

    const mafe = page.getByRole('button', { name: /^Mafé poulet, 14,00 €/ });
    await expect(mafe.locator('[data-part="plateTitle"]')).toHaveText('Mafé');
    await expect(mafe.locator('[data-part="name"]')).toHaveText('poulet');
    await mafe.click();
    await expect(detail.getByRole('heading', { level: 2 })).toHaveText('Mafé poulet');
    await expect(detail).toContainText('Cuisse de poulet mijotée dans une sauce à l’arachide');
    await page.keyboard.press('Escape');
    await expect(detail).toHaveCount(0);

    const filter = page.getByRole('checkbox', { name: 'Végétarien' });
    await filter.click();
    await expect(filter).toBeChecked();
    await expect(page.getByRole('button', { name: /^Yassa-poulet/ })).toHaveCount(0);
    await filter.click();
    await page.getByRole('button', { name: /Toute la carte/ }).click();
    await page.getByRole('tab', { name: 'Desserts', exact: true }).click();
    await expect(dishes).toHaveCount(7);
    await expect(page.locator('[data-part="hint"]')).toContainText('un dessert');
    await page.getByRole('button', { name: /^Dégué/ }).click();
    await expect(detail).toContainText('Semoule de mil, yaourt onctueux et noix de coco râpée.');
    await expect(detail).toContainText('4,50 €');
    await expect(detail).not.toContainText(/olive/i);
  });

  test('shows the Afro Veggie flyer description on the menu, filtered view and dialog', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 973, height: 990 });
    await page.goto('/carte', { waitUntil: 'networkidle' });
    const dish = page.getByRole('button', { name: /^Assiette Afro Veggie, 12,00 €/ });
    const rows = [
      'Base au choix :', 'Riz blanc ou riz cassé rouge',
      'Accompagnements :', 'Banane plantain, légumes (carottes, chou)...',
      'Sauce au choix :', 'Sauce tomate épicée, sauce arachide, sauce oignons',
    ];
    const intro = 'Un plat complet et savoureux 100% végétarien inspiré des saveurs africaines';
    await expect(dish.getByText(intro, { exact: true })).toBeVisible();
    await expect(dish.locator('[data-part="composition"] > * > *')).toHaveText(rows);
    await page.getByRole('tab', { name: 'Veggie' }).click();
    await page.setViewportSize({ width: 320, height: 568 });
    await expect(dish.getByText(intro, { exact: true })).toBeVisible();
    await expect(dish.locator('[data-part="composition"] > * > *')).toHaveText(rows);
    await dish.click();
    const detail = page.getByRole('dialog', { name: 'Assiette Afro Veggie' });
    await expect(detail.getByText(intro, { exact: true })).toBeVisible();
    await expect(detail.locator('[data-part="composition"] > * > *')).toHaveText(rows);
    await expect(detail).toContainText('Arachides si vous choisissez la sauce arachide');
    await expect(detail.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+33380513055');
  });

  test('shows the shared pastels photo, new menu prices and seasonal fruit dialog', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/carte', { waitUntil: 'networkidle' });
    const dish = (name: RegExp) => page.getByRole('button', { name });
    const thon = dish(/^Pastels thon/).locator('img');
    const viande = dish(/^Pastels viande/).locator('img');
    await expect(thon).toHaveAttribute('src', /pastels-thon/);
    await expect(viande).toHaveAttribute('src', (await thon.getAttribute('src'))!);
    await expect(dish(/^Eau gazeuse/)).toHaveAccessibleName(/2,00 €/);
    for (const flavor of ['spéculoos', 'Nutella']) {
      await expect(dish(new RegExp('^Tiramisu ' + flavor))).toHaveAccessibleName(/4,50 €/);
    }
    const fruit = dish(/^Salade de fruits/);
    await expect(fruit).toContainText('Selon les saisons');
    await fruit.click();
    const modal = page.getByRole('dialog', { name: 'Salade de fruits' });
    await expect(modal).toContainText('Selon les saisons');
    await expect(modal).toContainText('fruits du jour');
    await modal.getByRole('button', { name: 'Fermer les détails du plat' }).click();
    await expect(modal).toHaveCount(0);
    await dish(/^Attiéké poisson/).click();
    await expect(page.getByRole('dialog')).toContainText('concombres, tomates et oignons rouges');
    await expect(page.getByRole('dialog')).not.toContainText('Selon les saisons');
  });

  test('navigates across the three commercial routes, anchors, back button, and 404 without errors', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const homeRes = await page.goto('/');
    expect(homeRes?.status()).toBe(200);
    await continueOnHome(page);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.getByText('Découvrir notre carte')).toBeVisible();

    await page.getByText('Découvrir notre carte').first().click();
    await expect(page).toHaveURL(/\/carte$/);
    await expect(page.getByText('NOTRE CARTE', { exact: true })).toBeVisible();
    await expect(
      page.getByRole('button', { name: /^Thiéb rouge - poulet/ }),
    ).toBeVisible();

    await page.getByRole('tab', { name: 'Bubble Tea' }).click();
    await expect(page.getByText('Bubble Tea Bissap')).toBeVisible();
    await expect(page.getByRole('button', { name: /^Thiéb rouge - poulet/ })).toHaveCount(
      0,
    );

    await page.getByText('Bubble Tea Bissap').click();
    await expect(page.getByText('Fermer les détails du plat')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Fermer les détails du plat' })).toBeVisible();
    await page.getByRole('button', { name: 'Fermer les détails du plat' }).click();
    await page.getByRole('tab', { name: 'Toute la carte' }).click();

    await page.goBack();
    await expect(page).toHaveURL(/\/$/);

    await page.getByText('Notre histoire').first().click();
    await expect(page).toHaveURL(/\/a-propos#histoire$/);
    await expect(page.getByText(EXPECTED_FOUNDERS_COPY)).toBeVisible();
    await expect(page.locator('#histoire')).toBeInViewport();
    await expect(page.locator('#horaires')).toBeVisible();
    await expect(page.locator('#contact')).toBeVisible();
    await expect(page.locator('#mentions-legales')).toBeVisible();
    await expect(page.locator('#confidentialite')).toBeVisible();
    await expect(page.getByText('PAS DE RÉSERVATION').first()).toBeVisible();
    await expect(page.getByText("64 rue d'Auxonne").first()).toBeVisible();

    const videosRes = await page.goto('/#videos');
    expect(videosRes?.status()).toBe(200);
    await expect(page.locator('#videos')).toBeInViewport();

    const contactRes = await page.goto('/a-propos#contact');
    expect(contactRes?.status()).toBe(200);
    await expect(page.locator('#contact')).toBeInViewport();

    const newsRes = await page.goto('/#actualites');
    expect(newsRes?.status()).toBe(200);
    await expect(page.locator('#actualites')).toBeInViewport();

    const instagramLink = page.locator('a[href="https://www.instagram.com/westafriica/"]').first();
    await expect(instagramLink).toBeVisible();

    const missingRes = await page.goto('/page-inexistante');
    expect(missingRes?.status()).toBe(404);
    await expect(page.getByText('Page introuvable (404)')).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      test(`zero horizontal overflow on ${route} at ${vp.name} (${vp.width}x${vp.height})`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        const response = await page.goto(route);
        expect(response?.status()).toBe(200);

        const metrics = await page.evaluate(() => ({
          docScrollWidth: document.documentElement.scrollWidth,
          docClientWidth: document.documentElement.clientWidth,
          bodyScrollWidth: document.body.scrollWidth,
          bodyClientWidth: document.body.clientWidth,
        }));

        expect(metrics.docScrollWidth).toBeLessThanOrEqual(metrics.docClientWidth + 1);
        expect(metrics.bodyScrollWidth).toBeLessThanOrEqual(metrics.bodyClientWidth + 1);
      });
    }
  }
});
