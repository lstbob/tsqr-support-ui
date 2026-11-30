import { expect } from '@playwright/test';
import { Then } from './fixtures';

Then('the page lists the team member {string} with the role {string}', async ({ page }, name: string, role: string) => {
  const member = page.locator('.member').filter({ has: page.getByText(name, { exact: true }) });
  await expect(member).toBeVisible();
  await expect(member.getByText(role, { exact: true })).toBeVisible();
});
