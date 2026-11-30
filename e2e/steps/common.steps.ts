import { expect, type Page } from '@playwright/test';
import { Given, When, Then } from './fixtures';

const paths: Record<string, string> = {
  Home: '/',
  Apps: '/apps',
  Uptime: '/uptime',
  Tickets: '/tickets',
  'About Us': '/about-us',
  Contact: '/contact',
};

async function openPage(page: Page, name: string): Promise<void> {
  const path = paths[name];
  if (path === undefined) {
    throw new Error(`Unknown page: ${name}`);
  }
  await page.goto(path);
}

Given('the visitor is on the {string} page', async ({ page }, name: string) => {
  await openPage(page, name);
});

When('the visitor opens the {string} page', async ({ page }, name: string) => {
  await openPage(page, name);
});

Given('the API rejects submissions to {string}', async ({ page }, path: string) => {
  await page.route(`**${path}`, async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({ status: 500, contentType: 'application/json', body: '{}' });
    } else {
      await route.continue();
    }
  });
});

When('the visitor enters {string} in the field {string}', async ({ page }, value: string, field: string) => {
  await page.getByLabel(field, { exact: true }).fill(value);
});

When('the visitor selects {string} in the field {string}', async ({ page }, value: string, field: string) => {
  await page.getByLabel(field).selectOption({ label: value });
});

When('the visitor presses the button {string}', async ({ page }, name: string) => {
  await page.getByRole('button', { name, exact: true }).click();
});

Then('the page heading is {string}', async ({ page }, name: string) => {
  await expect(page.getByRole('heading', { level: 1, name, exact: true })).toBeVisible();
});

Then('the page shows the section {string}', async ({ page }, name: string) => {
  await expect(page.getByRole('heading', { level: 2, name, exact: true })).toBeVisible();
});

Then('the page shows the text {string}', async ({ page }, text: string) => {
  await expect(page.getByText(text)).toBeVisible();
});

Then('the page shows the message {string}', async ({ page }, message: string) => {
  await expect(page.getByText(message)).toBeVisible();
});

Then('the page shows no form message', async ({ page }) => {
  await expect(page.locator('.submit-message')).toHaveCount(0);
});

Then('the field {string} is empty', async ({ page }, field: string) => {
  await expect(page.getByLabel(field, { exact: true })).toHaveValue('');
});
