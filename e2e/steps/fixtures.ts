import { expect, type APIResponse, type Page } from '@playwright/test';
import { test as base, createBdd } from 'playwright-bdd';

export const ADMIN_EMAIL = process.env['TSQR_ADMIN_EMAIL'] ?? 'admin@townssquare.local';
export const ADMIN_PASSWORD = process.env['TSQR_ADMIN_PASSWORD'] ?? 'ChangeMe!123';

const LOGIN_URL = '**/api/auth/login';

export class Reply {
  current: APIResponse | null = null;

  valuesOf(name: string): string[] {
    return (this.current?.headersArray() ?? [])
      .filter((header) => header.name.toLowerCase() === name.toLowerCase())
      .map((header) => header.value);
  }
}

export const test = base.extend<{ ticket: { subject: string }; reply: Reply }>({
  ticket: async ({}, use) => {
    await use({ subject: '' });
  },
  reply: async ({}, use) => {
    await use(new Reply());
  },
});

export const { Given, When, Then } = createBdd(test);

export async function signIn(page: Page, email: string, password: string): Promise<void> {
  const main = page.getByRole('main');
  await main.getByLabel('Email').fill(email);
  await main.getByLabel('Password').fill(password);
  await main.getByRole('button', { name: 'Sign in', exact: true }).click();
}

// Autheo allows 5 logins per minute for each client IP.
let adminSession: string | null = null;

export async function signInAsAdmin(page: Page): Promise<void> {
  const session = adminSession;
  if (session !== null) {
    await page.route(LOGIN_URL, (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: session }),
    );
    await signIn(page, ADMIN_EMAIL, ADMIN_PASSWORD);
  } else {
    const login = page.waitForResponse(LOGIN_URL);
    await signIn(page, ADMIN_EMAIL, ADMIN_PASSWORD);
    const response = await login;
    expect(response.status()).toBe(200);
    adminSession = await response.text();
  }
  await expect(page.getByRole('main').getByRole('button', { name: 'Submit Ticket' })).toBeVisible();
}
