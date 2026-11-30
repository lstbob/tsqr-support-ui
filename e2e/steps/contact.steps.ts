import { expect } from '@playwright/test';
import { Then } from './fixtures';

Then('the page shows the contact card {string}', async ({ page }, name: string) => {
  await expect(page.getByRole('heading', { level: 3, name, exact: true })).toBeVisible();
});

Then('the page shows the e-mail link {string}', async ({ page }, address: string) => {
  const link = page.getByRole('link', { name: address });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute('href', `mailto:${address}`);
});
