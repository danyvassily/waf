import { expect, type Page } from '@playwright/test';

export async function continueOnHome(page: Page) {
  const welcome = page.getByRole('dialog', { name: 'Bienvenue chez West Africa' });
  await welcome.getByRole('button', { name: 'Continuer sur l’accueil' }).click();
  await expect(welcome).toHaveCount(0);
}
