require('dotenv').config();
const { test, expect } = require('@playwright/test');

const SITE = 'https://projeto-questify-alunos.vercel.app';

test.fixme('exportar ranking baixa um arquivo', async ({ page }) => {
  // TODO: ligar quando o botão existir no site
  await page.goto(`${SITE}/ranking`);
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Exportar' }).click(); // XXX nome real do botão
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toContain('.csv'); // XXX tipo real do arquivo
});

test.fixme('relatório agregado mostra totais', async ({ page }) => {
  // TODO: ligar quando a tela de relatórios existir
  await page.goto(`${SITE}/relatorios`); // XXX endereço real
  await expect(page.getByText('Total')).toBeVisible(); // XXX texto real
});