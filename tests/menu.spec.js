import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/');
  await expect(page.getByRole('button', { name: 'Navigation menu' })).toBeVisible();
  await page.getByRole('button', { name: 'Navigation menu' }).click();
  await expect(page.getByRole('link', { name: 'GitHub' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open-Meteo', exact: true })).toBeVisible();
  await expect(page.getByRole('navigation')).toContainText('GitHub');
  await expect(page.getByRole('navigation')).toContainText('Open-Meteo');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'GitHub' }).click();
  const page1 = await page1Promise;
  const page2Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Open-Meteo', exact: true }).click();
  const page2 = await page2Promise;
  await page.getByRole('button', { name: 'Navigation menu' }).click();
});