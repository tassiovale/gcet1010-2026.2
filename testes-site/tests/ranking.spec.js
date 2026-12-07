require('dotenv').config();
const { test, expect } = require('@playwright/test');

const SITE = 'https://projeto-questify-alunos.vercel.app';

test.beforeEach(async ({ page }) => {
  await page.goto(`${SITE}/login`);
  await page.getByRole('textbox', { name: 'E-mail' }).fill(process.env.TEST_EMAIL);
  await page.getByRole('textbox', { name: 'Senha' }).fill(process.env.TEST_SENHA);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
});

test('ranking abre depois do login', async ({ page }) => {
  await page.getByRole('link', { name: 'Ranking' }).click();
  await expect(page).toHaveURL(/ranking/);
});

test('ranking troca o período', async ({ page }) => {
  await page.getByRole('link', { name: 'Ranking' }).click();
  for (const periodo of ['diario', 'semanal', 'mensal']) {
    await page.getByLabel('Período').selectOption(periodo);
    await expect(page.getByLabel('Período')).toHaveValue(periodo);
  }
});

test('Meu Progresso abre', async ({ page }) => {
  await page.getByRole('link', { name: 'Meu Progresso' }).click();
  await expect(page.getByLabel('Período')).toBeVisible();
});