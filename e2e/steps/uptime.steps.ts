import { expect } from '@playwright/test';
import { Then } from './fixtures';

Then('the page shows the service {string}', async ({ page }, name: string) => {
  await expect(page.locator('.status-grid').getByText(name, { exact: true })).toBeVisible();
});

Then('the incident table has the column {string}', async ({ page }, name: string) => {
  await expect(page.getByRole('columnheader', { name, exact: true })).toBeVisible();
});

Then('the incident table has a row for {string} that lasted {string}', async ({ page }, service: string, duration: string) => {
  const row = page.getByRole('table').getByRole('row').filter({ hasText: service }).filter({ hasText: duration });
  await expect(row.first()).toBeVisible();
});
