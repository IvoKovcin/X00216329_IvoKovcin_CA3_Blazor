import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://127.0.0.1:5173/');
  await expect(page.getByRole('link', { name: 'Fishing Forecast' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Dublin Fishing Forecast' })).toBeVisible();
  await expect(page.getByText('A good day to fish --> wind')).toBeVisible();
  await expect(page.getByText('Fishing spot')).toBeVisible();
  await expect(page.getByLabel('Fishing spot')).toBeVisible();
  await expect(page.getByText('Number of days (1–15)')).toBeVisible();
  await expect(page.getByRole('spinbutton', { name: 'Number of days (1–15)' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Check the forecast' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Howth Harbour – next 7 days' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Day' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Max wind (km/h)' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Rain (mm)' })).toBeVisible();
  await expect(page.getByRole('columnheader', { name: 'Fishing?' })).toBeVisible();
  await expect(page.getByRole('paragraph').filter({ hasText: 'Weather data by Open-Meteo.com' })).toBeVisible();
});