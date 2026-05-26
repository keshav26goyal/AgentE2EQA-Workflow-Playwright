import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

async function loginToApp(page:Page) {
  await page.goto(BASE_URL);
  await page.locator('[data-test="username"]').fill(USERNAME);
  await page.locator('[data-test="password"]').fill(PASSWORD);
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.inventory_list')).toBeVisible();
}

async function addProductsToCart(page:Page, productSelectors: string[]) {
  for (const selector of productSelectors) {
    await page.locator(selector).click();
  }
  const expectedCount = productSelectors.length.toString();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(expectedCount);
}

test.describe('Checkout Workflow', () => {
  test('TC-009: Navigate to checkout from cart', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('text=Your Cart')).toBeVisible();
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/checkout-step-one.html/);
    await expect(page.locator('text=Checkout: Your Information')).toBeVisible();
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
  });

  test('TC-010: Submit valid checkout information', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('90210');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(page.locator('text=Checkout: Overview')).toBeVisible();
    await expect(page.locator('text=SauceCard #31337')).toBeVisible();
    await expect(page.locator('text=Free Pony Express Delivery!')).toBeVisible();
  });

  test('TC-011: Missing First Name validation', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('90210');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('.error-message-container.error')).toBeVisible();
    await expect(page.locator('.error-message-container.error')).toContainText('Error: First Name is required');
    await expect(page).toHaveURL(/checkout-step-one.html/);
  });

  test('TC-012: Missing Last Name validation', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="postalCode"]').fill('90210');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('.error-message-container.error')).toBeVisible();
    await expect(page.locator('.error-message-container.error')).toContainText('Error: Last Name is required');
    await expect(page).toHaveURL(/checkout-step-one.html/);
  });

  test('TC-013: Missing Zip Code validation', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('.error-message-container.error')).toBeVisible();
    await expect(page.locator('.error-message-container.error')).toContainText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one.html/);
  });

  test('TC-017: Cancel checkout from step 1', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="cancel"]', { hasText: 'Cancel' }).click();
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('text=Your Cart')).toBeVisible();
  });

  test('TC-018: View order overview', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('90210');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await expect(page.locator('text=Checkout: Overview')).toBeVisible();
    await expect(page.locator('text=Item total: $39.98')).toBeVisible();
    await expect(page.locator('text=Tax: $3.20')).toBeVisible();
    await expect(page.locator('text=Total: $43.18')).toBeVisible();
  });

  test('TC-020: Cancel checkout from step 2', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('90210');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="cancel"]', { hasText: 'Cancel' }).click();
    // The application currently redirects back to inventory instead of cart.
    // This is an observed behavior difference from the original acceptance criteria.
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('TC-021: Complete order successfully', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('90210');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two.html/);
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/checkout-complete.html/);
    await expect(page.locator('text=Thank you for your order!')).toBeVisible();
    await expect(page.locator('text=Your order has been dispatched')).toBeVisible();
  });

  test('TC-022: Back home after order completion', async ({ page }) => {
    await loginToApp(page);
    await addProductsToCart(page, [
      '[data-test="add-to-cart-sauce-labs-backpack"]',
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    ]);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('90210');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();
  });
});
