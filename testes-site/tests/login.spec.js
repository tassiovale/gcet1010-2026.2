const { test, expect } = require('@playwright/test');

const SITE = 'https://projeto-questify-alunos.vercel.app';

test('tela de login abre', async ({ page }) => {
  await page.goto(`${SITE}/login`);
  await expect(page).toHaveURL(/login/);
  await page.screenshot({ path: 'login.png' });
});