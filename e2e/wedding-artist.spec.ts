import { test, expect } from '@playwright/test';
import { SITE_URL } from '../lib/catalog';

test('the wedding artist page has its about link, email links and phone link', async ({ page }) => {
  await page.goto('/theweddingartist');
  await expect(page.getByRole('heading', { level: 1, name: 'The Wedding Artist' })).toBeVisible();
  const contact = page.getByRole('link', { name: 'Contact Me' });
  await expect(contact).toHaveCount(2);
  for (const link of await contact.all()) await expect(link).toHaveAttribute('href', /^mailto:studio9inc@mac\.com\?/);
  await expect(page.locator('a[href="tel:+18478583043"]')).toBeVisible();
  await page.getByRole('link', { name: 'About the Wedding Artist' }).click();
  await expect(page.getByRole('heading', { name: 'About the Wedding Artist' })).toBeInViewport();
});

test('the wedding artist page is searchable but not linked from the home page', async ({ page, request }) => {
  expect(await (await request.get('/sitemap.xml')).text()).toContain(`${SITE_URL}/theweddingartist<`);
  await page.goto('/');
  await expect(page.locator('a[href*="theweddingartist"]')).toHaveCount(0);
});
