import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/');
  await page.getByRole('spinbutton', { name: 'Number of days (1–15)' }).click();
  await page.getByRole('spinbutton', { name: 'Number of days (1–15)' }).fill('0');
  await page.getByRole('button', { name: 'Check the forecast' }).click();
  await expect(page.getByText('Number of days must be')).toBeVisible();
  await expect(page.getByRole('article')).toContainText('Number of days must be between 1 and 15');
  await page.getByRole('spinbutton', { name: 'Number of days (1–15)' }).click();
  await page.getByRole('spinbutton', { name: 'Number of days (1–15)' }).fill('16');
  await page.getByRole('spinbutton', { name: 'Number of days (1–15)' }).press('Enter');
  await page.getByRole('button', { name: 'Check the forecast' }).click();
  await expect(page.getByText('Number of days must be')).toBeVisible();
  await expect(page.getByRole('article')).toContainText('Number of days must be between 1 and 15');
  await page.getByRole('spinbutton', { name: 'Number of days (1–15)' }).click();
});