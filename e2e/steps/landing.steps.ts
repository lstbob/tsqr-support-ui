import { expect } from '@playwright/test';
import { When, Then } from './fixtures';

When('the visitor selects {string} in the navigation bar', async ({ page }, name: string) => {
  await page.getByRole('navigation').getByRole('link', { name, exact: true }).click();
});

Then('the address ends with {string}', async ({ page }, path: string) => {
  const escaped = path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  await expect(page).toHaveURL(new RegExp(`${escaped}$`));
});

Then('the page shows the card {string}', async ({ page }, name: string) => {
  const card = page
    .getByRole('main')
    .getByRole('link')
    .filter({ has: page.getByRole('heading', { name, exact: true }) });
  await expect(card).toBeVisible();
});
