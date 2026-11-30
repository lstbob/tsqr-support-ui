import { test as base, createBdd } from 'playwright-bdd';

export const test = base.extend<{ ticket: { subject: string } }>({
  ticket: async ({}, use) => {
    await use({ subject: '' });
  },
});

export const { Given, When, Then } = createBdd(test);
