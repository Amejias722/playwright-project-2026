import { test, expect } from '@playwright/test';

test('opens the Automation Test Store homepage', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  await expect(page).toHaveURL('https://automationteststore.com/');
  await expect(page).toHaveTitle('A place to practice your automation skills!');
});
