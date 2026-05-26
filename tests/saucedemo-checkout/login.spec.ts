// spec: specs/saucedemo-checkout-test-plan.md

import { test, expect } from '@playwright/test';

test.describe('Login and Authentication', () => {
  // TC-001: Successful Login with Valid Credentials
  test('TC-001: Successful login with valid credentials', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // 2. Enter username: standard_user
    await page.locator('[data-test="username"]').fill('standard_user');

    // 3. Enter password: secret_sauce
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click Login button
    await page.locator('[data-test="login-button"]').click();

    // Expected Results:
    // - User is redirected to inventory page
    expect(page).toHaveURL(/inventory/);
    
    // - Page title is "Swag Labs"
    expect(page).toHaveTitle('Swag Labs');
    
    // - Product list is displayed
    await expect(page.locator('.inventory_list')).toBeVisible();
    
    // - User is logged in successfully (verified by page content)
    await expect(page.locator('text=Products')).toBeVisible();
  });

  // TC-002: Failed Login with Invalid Credentials
  test('TC-002: Failed login with invalid credentials', async ({ page }) => {
    // 1. Navigate to https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');

    // 2. Enter username: invalid_user
    await page.locator('[data-test="username"]').fill('invalid_user');

    // 3. Enter password: invalid_pass
    await page.locator('[data-test="password"]').fill('invalid_pass');

    // 4. Click Login button
    await page.locator('[data-test="login-button"]').click();

    // Expected Results:
    // - Error message appears with specific text
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    expect(await page.locator('[data-test="error"]').textContent()).toContain(
      'Epic sadface: Username and password do not match any user in this service'
    );

    // - User remains on login page
    expect(page).toHaveURL('https://www.saucedemo.com/');
    
    // - Products page is not accessible (still on login page)
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();
  });
});
