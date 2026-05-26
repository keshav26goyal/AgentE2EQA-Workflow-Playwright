// spec: specs/saucedemo-checkout-test-plan.md

import { test, expect } from '@playwright/test';

test.describe('Cart Management', () => {
  // Common setup for cart tests
  async function loginToApp(page) {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    // Wait for inventory page to load
    await expect(page.locator('.inventory_list')).toBeVisible();
  }

  // TC-003: Add Single Product to Cart
  test('TC-003: Add single product to cart', async ({ page }) => {
    // 1. Login with standard_user / secret_sauce
    await loginToApp(page);

    // 2. Locate "Sauce Labs Backpack" product
    // 3. Click "Add to cart" button for Backpack
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Expected Results:
    // - "Add to cart" button changes to "Remove" button
    const removeButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    await expect(removeButton).toBeVisible();
    expect(await removeButton.textContent()).toContain('Remove');

    // - Cart badge displays "1" indicating 1 item in cart
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('1');

    // - Product remains visible on inventory page
    await expect(page.locator('text=Sauce Labs Backpack')).toBeVisible();
  });

  // TC-004: Add Multiple Products to Cart
  test('TC-004: Add multiple products to cart', async ({ page }) => {
    // 1. Login with standard_user / secret_sauce
    await loginToApp(page);

    // 2. Click "Add to cart" for "Sauce Labs Backpack" ($29.99)
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 3. Click "Add to cart" for "Sauce Labs Bike Light" ($9.99)
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // 4. Click "Add to cart" for "Sauce Labs Bolt T-Shirt" ($15.99)
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    // Expected Results:
    // - Cart badge updates to show "3" items
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('3');

    // - All three products show "Remove" button
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]')).toBeVisible();

    // - Cart badge is clickable
    await expect(page.locator('[data-test="shopping-cart-link"]')).toBeEnabled();
  });

  // TC-005: View Cart with Items
  test('TC-005: View cart with items', async ({ page }) => {
    // 1. Login
    await loginToApp(page);

    // 2. Add "Sauce Labs Backpack" to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 3. Add "Sauce Labs Bike Light" to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // 4. Click on cart badge or cart link
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Expected Results:
    // - Page title shows "Your Cart"
    await expect(page.locator('text=Your Cart')).toBeVisible();

    // - Both items are displayed with quantity, name, description, and price
    await expect(page.locator('text=Sauce Labs Backpack')).toBeVisible();
    await expect(page.locator('text=Sauce Labs Bike Light')).toBeVisible();
    
    // Verify quantities are shown
    const quantities = page.locator('[data-test^="item-quantity"]');
    await expect(quantities).toHaveCount(2);

    // - Remove button available for each item
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();

    // - "Continue Shopping" button available
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();

    // - "Checkout" button available
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  });

  // TC-006: Remove Item from Cart
  test('TC-006: Remove item from cart', async ({ page }) => {
    // 1. Login
    await loginToApp(page);

    // 2. Add items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // 3. View cart
    await page.locator('[data-test="shopping-cart-link"]').click();

    // 4. Click "Remove" button for Backpack
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

    // Expected Results:
    // - Backpack is removed from cart
    await expect(page.locator('text=Sauce Labs Backpack')).not.toBeVisible();

    // - Cart displays only "Sauce Labs Bike Light"
    await expect(page.locator('text=Sauce Labs Bike Light')).toBeVisible();

    // - Cart badge updates to "1"
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('1');
  });

  // TC-007: Continue Shopping from Cart
  test('TC-007: Continue shopping from cart', async ({ page }) => {
    // 1. Login
    await loginToApp(page);

    // 2. Add items to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // 3. View cart
    await page.locator('[data-test="shopping-cart-link"]').click();

    // 4. Click "Continue Shopping" button
    await page.locator('[data-test="continue-shopping"]').click();

    // Expected Results:
    // - User is redirected to inventory page
    expect(page).toHaveURL(/inventory/);

    // - Products are displayed
    await expect(page.locator('.inventory_list')).toBeVisible();

    // - Cart badge still shows item count
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('2');

    // - Cart is preserved (can add more items)
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
    await expect(page.locator('[data-test="remove-sauce-labs-bike-light"]')).toBeVisible();
  });
});
