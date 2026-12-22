import { expect } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import { Then, When } from './fixtures';

When('a client requests {string}', async ({ request, reply }, path: string) => {
  reply.current = await request.get(path);
});

Then('the response status is {int}', async ({ reply }, status: number) => {
  expect(reply.current?.status()).toBe(status);
});

Then('the response has these headers one time each', async ({ reply }, table: DataTable) => {
  for (const [name, value] of table.raw()) {
    expect(reply.valuesOf(name), name).toEqual([value]);
  }
});

Then('the report-only content policy allows only resources of the portal', async ({ reply }) => {
  const policies = reply.valuesOf('Content-Security-Policy-Report-Only');
  expect(policies).toHaveLength(1);
  expect(policies[0]).toContain("default-src 'self'");
  expect(policies[0]).toContain("object-src 'none'");
});

Then('the response has no header {string}', async ({ reply }, name: string) => {
  expect(reply.valuesOf(name)).toEqual([]);
});
