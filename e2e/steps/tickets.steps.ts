import { expect } from '@playwright/test';
import { Given, When, Then, signInAsAdmin } from './fixtures';

Given('the visitor signs in as the admin', async ({ page }) => {
  await signInAsAdmin(page);
});

Then('the recent tickets list shows at least one ticket', async ({ page }) => {
  await expect(page.locator('.ticket-item').first()).toBeVisible();
});

Then('the category list offers {string}', async ({ page }, name: string) => {
  await expect(page.getByLabel('Category').getByRole('option', { name, exact: true })).toHaveCount(1);
});

When('the visitor enters a unique ticket subject in the field {string}', async ({ page, ticket }, field: string) => {
  ticket.subject = `e2e-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  await page.getByLabel(field, { exact: true }).fill(ticket.subject);
});

Then('the recent tickets list shows the unique ticket subject', async ({ page, ticket }) => {
  await expect(page.locator('.ticket-item').getByText(ticket.subject, { exact: true })).toBeVisible();
});
