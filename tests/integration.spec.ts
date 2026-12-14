import { test, expect } from '@playwright/test';

test('React package mounts, sends callbacks to Angular, and resets after navigation', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Two frameworks. One workspace.' })).toBeVisible();
  await page.screenshot({ path: 'test-results/overview.png', fullPage: true });
  await page.getByRole('link', { name: 'Explore the React feature' }).click();
  await page.getByRole('button', { name: 'Add one' }).click();
  await page.getByRole('button', { name: 'Add one' }).click();
  await expect(page.getByTestId('host-count')).toHaveText('2');
  await page.screenshot({ path: 'test-results/react-feature.png', fullPage: true });
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await expect(page.getByTestId('host-count')).toHaveText('0');
  await page.getByRole('button', { name: 'Add one' }).click();
  await page.getByRole('link', { name: 'Overview' }).click();
  await expect(page.getByRole('button', { name: 'Add one' })).toHaveCount(0);
  await page.getByRole('navigation').getByRole('link', { name: 'React feature' }).click();
  await expect(page.getByTestId('host-count')).toHaveText('0');
  await expect(page.getByLabel('Counter', { exact: true })).toHaveText('0');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Add one' })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: 'test-results/mobile.png', fullPage: true });
  expect(errors).toEqual([]);
});
