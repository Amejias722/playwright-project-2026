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

test('A failing test', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL('https://automationteststore.com/non-existent-page');
});

test('adds an item and completes guest checkout', async ({ page }) => {
  await page.goto('/index.php', {
    waitUntil: 'domcontentloaded',
  });

  const searchInput = page.locator('#filter_keyword');
  await searchInput.fill('Makeup');
  await searchInput.press('Enter');

  await page.locator('a.productcart[data-id="50"]').first().click();
  await expect(page.locator('.topcart .label')).toContainText('1');

  await page.goto('/index.php?rt=checkout/shipping', {
    waitUntil: 'domcontentloaded',
  });

  await page.locator('#accountFrm_accountguest').check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page).toHaveURL(/checkout\/guest_step_1/);

  await page.locator('#guestFrm_firstname').fill('Test');
  await page.locator('#guestFrm_lastname').fill('User');
  await page.locator('#guestFrm_email').fill('test@example.com');
  await page.locator('#guestFrm_telephone').fill('5551234567');
  await page.locator('#guestFrm_address_1').fill('123 Test Street');
  await page.locator('#guestFrm_city').fill('Los Angeles');
  await page.locator('#guestFrm_country_id').selectOption({ label: 'United States' });
  await page.locator('#guestFrm_zone_id').selectOption({ label: 'California' });
  await page.locator('#guestFrm_postcode').fill('90001');

  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page).toHaveURL(/checkout\/guest_step_3/);
  await expect(page.locator('.checkout_heading').filter({ hasText: 'Skinsheen Bronzer Stick' })).toBeVisible();
  await expect(page.getByText('$34.01', { exact: true }).first()).toBeVisible();

  await page.locator('#checkout_btn').click();

  await expect(page).toHaveURL(/checkout\/success/);
  await expect(page.getByText('YOUR ORDER HAS BEEN PROCESSED!')).toBeVisible();
});
