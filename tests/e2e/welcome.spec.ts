import { expect, test } from '@playwright/test';

test('welcome • accessible menu shortcut, responsive layout and return home', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const dialog = page.getByRole('dialog', { name: 'Bienvenue chez West Africa' });
  const menu = dialog.getByRole('link', { name: 'Voir la carte' });
  await expect(menu).toHaveAttribute('href', '/carte');
  await expect(menu).toBeFocused();
  for (const [width, height] of [[320, 568], [667, 375], [393, 852], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    await expect(menu).toBeInViewport({ ratio: 1 });
    await expect(dialog.getByRole('button', { name: 'Continuer sur l’accueil' })).toBeInViewport({
      ratio: 1,
    });
    await expect(dialog.getByRole('button', { name: /Fermer/ })).toBeInViewport({ ratio: 1 });
  }
  await menu.press('Enter');
  await expect(page).toHaveURL(/\/carte$/);
  await expect(page.getByRole('button', { name: /^Mafé poulet/ })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('#incontournables')).toBeVisible();
  await expect(dialog).toHaveCount(0);
  await page.reload({ waitUntil: 'networkidle' });
  await expect(dialog).toHaveCount(0);
});

for (const method of ['Escape', 'close', 'backdrop']) {
  test(`welcome • dismiss with ${method} and stay on home`, async ({ page }) => {
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    if (method === 'Escape') await page.keyboard.press('Escape');
    if (method === 'close') await dialog.getByRole('button', { name: /Fermer/ }).click();
    if (method === 'backdrop') await page.mouse.click(10, 10);
    await expect(dialog).toHaveCount(0);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}
