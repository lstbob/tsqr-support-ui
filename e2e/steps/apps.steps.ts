import { expect } from '@playwright/test';
import { Then } from './fixtures';

Then('the page lists the app {string} with the description {string}', async ({ page }, name: string, description: string) => {
  const card = page.locator('.app-card').filter({ has: page.getByRole('heading', { name, exact: true }) });
  await expect(card).toBeVisible();
  await expect(card.getByText(description, { exact: true })).toBeVisible();
});

Then('the app {string} shows the badge {string}', async ({ page }, name: string, badge: string) => {
  const card = page.locator('.app-card').filter({ has: page.getByRole('heading', { name, exact: true }) });
  await expect(card.getByText(badge, { exact: true })).toBeVisible();
});
