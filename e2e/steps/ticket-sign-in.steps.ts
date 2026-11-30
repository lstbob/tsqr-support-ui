import { expect, type Page } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

const adminEmail = process.env.TSQR_ADMIN_EMAIL ?? 'admin@townssquare.local';
const adminPassword = process.env.TSQR_ADMIN_PASSWORD ?? 'ChangeMe!123';

const main = (page: Page) => page.getByRole('main');

async function signIn(page: Page, email: string, password: string): Promise<void> {
  await main(page).getByLabel('Email').fill(email);
  await main(page).getByLabel('Password').fill(password);
  await main(page).getByRole('button', { name: 'Sign in', exact: true }).click();
}

Given('I am not signed in', async ({ context }) => {
  await context.clearCookies();
});

When('I open the ticket page', async ({ page }) => {
  await page.goto('/tickets');
});

Given('I am on the ticket page', async ({ page }) => {
  await page.goto('/tickets');
});

Then('I see the sign-in form', async ({ page }) => {
  await expect(main(page).getByLabel('Email')).toBeVisible();
  await expect(main(page).getByLabel('Password')).toBeVisible();
  await expect(main(page).getByRole('button', { name: 'Sign in', exact: true })).toBeVisible();
});

Then('I do not see the ticket form', async ({ page }) => {
  await expect(main(page).getByLabel('Subject')).toHaveCount(0);
  await expect(main(page).getByRole('button', { name: 'Submit Ticket' })).toHaveCount(0);
});

Then('I see a link to the contact form', async ({ page }) => {
  await expect(main(page).locator('a[href="/contact"]')).toBeVisible();
});

When('I follow the link to the contact form', async ({ page }) => {
  await main(page).locator('a[href="/contact"]').click();
});

Then('I see the contact form', async ({ page }) => {
  await expect(page).toHaveURL(/\/contact$/);
  await expect(main(page).getByRole('heading', { name: 'Send us a Message' })).toBeVisible();
});

Given('I signed in as the admin', async ({ page }) => {
  await signIn(page, adminEmail, adminPassword);
  await expect(main(page).getByRole('button', { name: 'Submit Ticket' })).toBeVisible();
});

When('I sign in as the admin with a wrong password', async ({ page }) => {
  await signIn(page, adminEmail, `${adminPassword}-wrong`);
});

When('I submit a ticket with a new subject', async ({ page }) => {
  await main(page).getByLabel('Subject').fill(`E2E sign-in ticket ${Date.now()}`);
  await main(page).getByLabel('Description').fill('Created by the tsqr-support-ui e2e suite.');
  await main(page).getByRole('button', { name: 'Submit Ticket' }).click();
});

Then('I see the message {string}', async ({ page }, message: string) => {
  await expect(main(page).getByText(message)).toBeVisible();
});
