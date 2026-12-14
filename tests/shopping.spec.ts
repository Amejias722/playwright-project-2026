import { test, expect } from '@playwright/test';

test('opens the Automation Test Store homepage', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  await expect(page).toHaveURL('https://automationteststore.com/');
  await expect(page).toHaveTitle('A place to practice your automation skills!');
});

test('searches for a product', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const searchInput = page.locator('#filter_keyword');
  await searchInput.fill('Makeup');
  await searchInput.press('Enter');

  await expect(page).toHaveURL('https://automationteststore.com/index.php?rt=product/search&keyword=Makeup&category_id=0');
});

test.skip('A failing test', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL('https://automationteststore.com/non-existent-page');
});
