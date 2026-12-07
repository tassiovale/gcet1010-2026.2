require('dotenv').config();
const { test, expect } = require('@playwright/test');

const SITE = 'https://projeto-questify-alunos.vercel.app';

test.beforeEach(async ({ page }) => {
  await page.goto(`${SITE}/login`);
  await page.getByRole('textbox', { name: 'E-mail' }).fill(process.env.TEST_EMAIL);
  await page.getByRole('textbox', { name: 'Senha' }).fill(process.env.TEST_SENHA);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();
});

test('Meu Progresso mostra o filtro de período', async ({ page }) => {
  await page.getByRole('link', { name: 'Meu Progresso' }).click();
  await expect(page.getByLabel('Período')).toBeVisible();
});

test('Meu Progresso troca entre diário, semanal e mensal', async ({ page }) => {
  await page.getByRole('link', { name: 'Meu Progresso' }).click();
  for (const periodo of ['diario', 'semanal', 'mensal']) {
    await page.getByLabel('Período').selectOption(periodo);
    await expect(page.getByLabel('Período')).toHaveValue(periodo);
  }
});

test('ranking lista alunos e abre o progresso de um deles', async ({ page }) => {
  await page.getByRole('link', { name: 'Ranking' }).click();
  const link = page.getByRole('link', { name: /Ver progresso de/ }).first();
  await expect(link).toBeVisible();
  await link.click();
  await expect(page.getByLabel('Período')).toBeVisible();
});
