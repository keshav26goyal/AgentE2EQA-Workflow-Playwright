# SCRUM-101 E-commerce Checkout Test Plan

## Document Overview
**Test Plan ID:** SCRUM-101-TP-001  
**Project:** SauceDemo E-commerce Platform  
**Application URL:** https://www.saucedemo.com  
**Test Environment:** Production  
**Test Credentials:**
- Username: `standard_user`
- Password: `secret_sauce`

---

## Test Scope

### In Scope
- User login and authentication
- Product browsing and selection
- Add to cart functionality
- Cart review and management
- Checkout information form validation
- Order overview page
- Order completion and confirmation
- Navigation flow between pages
- Form field validation (required fields, invalid data)
- Error handling and messages

### Out of Scope
- Payment gateway integration
- Inventory management
- Admin functionality
- Performance testing
- Mobile responsiveness (covered in separate test plan)

---

## Test Environment Setup

### Prerequisites
1. Test user account with active status
2. Products available in catalog
3. Browser access to https://www.saucedemo.com
4. Clear browser cache before test execution

### Test Data
| Field | Value |
|-------|-------|
| Username | standard_user |
| Password | secret_sauce |
| First Name | John |
| Last Name | Doe |
| Zip Code | 90210 |

---

## Test Scenarios

### Test Suite 1: Login and Product Selection

#### TC-001: Successful Login
**Objective:** Verify user can successfully login with valid credentials  
**Priority:** P0 - Critical

**Steps:**
1. Navigate to https://www.saucedemo.com
2. Enter username: `standard_user`
3. Enter password: `secret_sauce`
4. Click Login button

**Expected Results:**
- User is redirected to inventory page (checkout-step-one.html → inventory.html)
- Page title is "Swag Labs"
- Product list is displayed
- User is logged in successfully

**Test Data:** standard_user / secret_sauce  
**Browsers:** Chrome, Firefox, Safari

---

#### TC-002: Failed Login with Invalid Credentials
**Objective:** Verify error message appears for invalid credentials  
**Priority:** P1 - High

**Steps:**
1. Navigate to https://www.saucedemo.com
2. Enter username: `invalid_user`
3. Enter password: `invalid_pass`
4. Click Login button

**Expected Results:**
- Error message appears: "Epic sadface: Username and password do not match any user in this service"
- User remains on login page
- Products page is not accessible

**Test Data:** invalid_user / invalid_pass  
**Browsers:** Chrome, Firefox, Safari

---

#### TC-003: Add Single Product to Cart
**Objective:** Verify single product can be added to cart  
**Priority:** P0 - Critical

**Steps:**
1. Login with standard_user / secret_sauce
2. Locate "Sauce Labs Backpack" product
3. Click "Add to cart" button

**Expected Results:**
- "Add to cart" button changes to "Remove" button
- Cart badge displays "1" indicating 1 item in cart
- Product remains visible on inventory page

**Test Data:** Sauce Labs Backpack ($29.99)  
**Browsers:** Chrome, Firefox, Safari

---

#### TC-004: Add Multiple Products to Cart
**Objective:** Verify multiple products can be added to cart  
**Priority:** P0 - Critical

**Steps:**
1. Login with standard_user / secret_sauce
2. Click "Add to cart" for "Sauce Labs Backpack" ($29.99)
3. Click "Add to cart" for "Sauce Labs Bike Light" ($9.99)
4. Click "Add to cart" for "Sauce Labs Bolt T-Shirt" ($15.99)

**Expected Results:**
- Cart badge updates to show "3" items
- All three products show "Remove" button
- Cart badge is clickable

**Test Data:** Multiple products  
**Browsers:** Chrome, Firefox, Safari

---

### Test Suite 2: Cart Review

#### TC-005: View Cart with Items
**Objective:** Verify cart displays all added items with correct details  
**Priority:** P0 - Critical

**Steps:**
1. Add "Sauce Labs Backpack" ($29.99) to cart
2. Add "Sauce Labs Bike Light" ($9.99) to cart
3. Click on cart badge or "Your Cart" link

**Expected Results:**
- Page title is "Your Cart"
- Both items are displayed with:
  - Quantity: 1 for each
  - Product name
  - Description
  - Price per item
- Remove button available for each item
- "Continue Shopping" button available
- "Checkout" button available

**Test Data:** Backpack, Bike Light  
**Expected Cart Total:** $39.98

---

#### TC-006: Remove Item from Cart
**Objective:** Verify item can be removed from cart  
**Priority:** P1 - High

**Steps:**
1. Add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to cart
2. View cart
3. Click "Remove" button for Backpack

**Expected Results:**
- Backpack is removed from cart
- Cart displays only "Sauce Labs Bike Light"
- Cart badge updates to "1"
- Cart total updates to $9.99

---

#### TC-007: Continue Shopping from Cart
**Objective:** Verify user can return to products from cart  
**Priority:** P2 - Medium

**Steps:**
1. Add items to cart
2. View cart
3. Click "Continue Shopping" button

**Expected Results:**
- User is redirected to inventory page
- Products are displayed
- Cart badge still shows item count
- Cart is preserved

---

#### TC-008: Empty Cart Display
**Objective:** Verify empty cart is displayed when no items added  
**Priority:** P2 - Medium

**Steps:**
1. Login with standard_user
2. Navigate to /cart.html without adding items
3. OR Remove all items from cart

**Expected Results:**
- Page shows "Your Cart"
- Message indicates empty cart (if applicable)
- Checkout button may be disabled or show error
- Continue Shopping button is available

---

### Test Suite 3: Checkout Information (Step 1)

#### TC-009: Navigate to Checkout
**Objective:** Verify user can navigate to checkout from cart  
**Priority:** P0 - Critical

**Steps:**
1. Add items to cart
2. View cart
3. Click "Checkout" button

**Expected Results:**
- User is redirected to checkout-step-one.html
- Page title: "Checkout: Your Information"
- Form fields displayed:
  - First Name (textbox)
  - Last Name (textbox)
  - Zip/Postal Code (textbox)
- Cancel button available
- Continue button available
- Cart badge still displays item count

---

#### TC-010: Submit Valid Checkout Information
**Objective:** Verify checkout information is accepted with valid data  
**Priority:** P0 - Critical

**Steps:**
1. Click Checkout from cart
2. Enter First Name: "John"
3. Enter Last Name: "Doe"
4. Enter Zip/Postal Code: "90210"
5. Click Continue button

**Expected Results:**
- Form is submitted successfully
- User is redirected to checkout-step-two.html (Checkout: Overview)
- Entered information is not displayed (security practice)
- Order summary is shown

**Test Data:**
- First Name: John
- Last Name: Doe
- Zip Code: 90210

---

#### TC-011: Missing First Name Field
**Objective:** Verify error when First Name is empty  
**Priority:** P1 - High

**Steps:**
1. Click Checkout from cart
2. Leave First Name empty
3. Enter Last Name: "Doe"
4. Enter Zip Code: "90210"
5. Click Continue button

**Expected Results:**
- Error message appears: "Error: First Name is required"
- Form does not submit
- User remains on checkout-step-one.html
- Previously entered data is preserved

---

#### TC-012: Missing Last Name Field
**Objective:** Verify error when Last Name is empty  
**Priority:** P1 - High

**Steps:**
1. Click Checkout from cart
2. Enter First Name: "John"
3. Leave Last Name empty
4. Enter Zip Code: "90210"
5. Click Continue button

**Expected Results:**
- Error message appears: "Error: Last Name is required"
- Form does not submit
- User remains on checkout-step-one.html
- Previously entered data is preserved

---

#### TC-013: Missing Zip/Postal Code Field
**Objective:** Verify error when Zip Code is empty  
**Priority:** P1 - High

**Steps:**
1. Click Checkout from cart
2. Enter First Name: "John"
3. Enter Last Name: "Doe"
4. Leave Zip Code empty
5. Click Continue button

**Expected Results:**
- Error message appears: "Error: Postal Code is required"
- Form does not submit
- User remains on checkout-step-one.html
- Previously entered data is preserved

---

#### TC-014: All Fields Empty
**Objective:** Verify error when all fields are empty  
**Priority:** P1 - High

**Steps:**
1. Click Checkout from cart
2. Leave all fields empty
3. Click Continue button

**Expected Results:**
- Error message appears indicating which fields are required
- Form does not submit
- User remains on checkout-step-one.html

---

#### TC-015: Invalid First Name (Special Characters)
**Objective:** Verify handling of special characters in First Name  
**Priority:** P2 - Medium

**Steps:**
1. Click Checkout from cart
2. Enter First Name: "John@#$%"
3. Enter Last Name: "Doe"
4. Enter Zip Code: "90210"
5. Click Continue button

**Expected Results:**
- Either accept the input OR show validation error
- Application behavior is consistent

---

#### TC-016: Invalid Zip Code (Non-numeric)
**Objective:** Verify handling of invalid zip code format  
**Priority:** P2 - Medium

**Steps:**
1. Click Checkout from cart
2. Enter First Name: "John"
3. Enter Last Name: "Doe"
4. Enter Zip Code: "ABC-123"
5. Click Continue button

**Expected Results:**
- Either accept the input OR show validation error
- Application behavior is clear

---

#### TC-017: Cancel Checkout from Step 1
**Objective:** Verify user can cancel checkout and return to cart  
**Priority:** P2 - Medium

**Steps:**
1. Click Checkout from cart
2. Enter partial information
3. Click Cancel button

**Expected Results:**
- User is redirected to cart page
- Cart items are preserved
- Checkout information is not saved

---

### Test Suite 4: Checkout Overview (Step 2)

#### TC-018: View Order Overview
**Objective:** Verify complete order overview is displayed  
**Priority:** P0 - Critical

**Steps:**
1. Add items to cart
2. Proceed to checkout
3. Enter valid information (John Doe, 90210)
4. Click Continue

**Expected Results:**
- Page title: "Checkout: Overview"
- Order items section displays:
  - Quantity column
  - Description column
  - Product names
  - Product descriptions
  - Individual prices
- Payment Information section shows: "SauceCard #31337"
- Shipping Information section shows: "Free Pony Express Delivery!"
- Price calculation section displays:
  - Item total: $39.98
  - Tax: $3.20
  - Total: $43.18
- Cancel button available
- Finish button available

**Test Data:** Backpack ($29.99) + Bike Light ($9.99)  
**Expected Totals:**
- Item total: $39.98
- Tax: $3.20
- Total: $43.18

---

#### TC-019: Order Overview with Different Products
**Objective:** Verify order overview calculates totals correctly for different items  
**Priority:** P1 - High

**Steps:**
1. Add "Sauce Labs Bolt T-Shirt" ($15.99) only to cart
2. Proceed to checkout with valid info
3. Verify totals

**Expected Results:**
- Item total: $15.99
- Tax: $1.28
- Total: $17.27
- Overview page displays correctly

---

#### TC-020: Cancel Checkout from Step 2
**Objective:** Verify user can cancel checkout from overview  
**Priority:** P2 - Medium

**Steps:**
1. Add items to cart
2. Proceed through checkout information
3. Click Cancel on overview page

**Expected Results:**
- User is redirected to cart page
- Cart items are preserved
- Checkout is cancelled

---

### Test Suite 5: Order Confirmation

#### TC-021: Complete Order Successfully
**Objective:** Verify successful order completion  
**Priority:** P0 - Critical

**Steps:**
1. Add items to cart
2. Proceed to checkout
3. Enter valid information: John Doe, 90210
4. Review order overview
5. Click Finish button

**Expected Results:**
- User is redirected to checkout-complete.html
- Page title: "Checkout: Complete!"
- Success message displays: "Thank you for your order!"
- Pony Express image is displayed
- Message: "Your order has been dispatched, and will arrive just as fast as the pony can get there!"
- "Back Home" button is displayed

---

#### TC-022: Back Home After Order Completion
**Objective:** Verify user can return to products after successful order  
**Priority:** P1 - High

**Steps:**
1. Complete an order successfully
2. Click "Back Home" button

**Expected Results:**
- User is redirected to inventory page
- Products are displayed
- Cart is cleared (if applicable)
- Cart badge no longer shows items (or shows 0)

---

#### TC-023: Cart Persistence Through Checkout
**Objective:** Verify cart items remain available throughout checkout  
**Priority:** P2 - Medium

**Steps:**
1. Add multiple items to cart
2. Navigate to each checkout step
3. Verify items appear in each step

**Expected Results:**
- Cart badge shows correct item count on each page
- Items remain consistent through all checkout steps

---

### Test Suite 6: Navigation and Flow

#### TC-024: Navigation Between Cart and Inventory
**Objective:** Verify seamless navigation between pages  
**Priority:** P2 - Medium

**Steps:**
1. Add items to cart
2. Navigate between cart and inventory multiple times
3. Verify data consistency

**Expected Results:**
- Cart items are preserved
- Cart badge updates correctly
- No data loss occurs
- Page loading is quick

---

#### TC-025: Back Button Navigation
**Objective:** Verify browser back button works correctly  
**Priority:** P2 - Medium

**Steps:**
1. Add items to cart
2. Go to cart
3. Click checkout
4. Use browser back button
5. Verify state

**Expected Results:**
- Previous page state is preserved
- Cart items are not lost
- Navigation is smooth

---

#### TC-026: Direct URL Access
**Objective:** Verify access to checkout URLs without going through cart  
**Priority:** P2 - Medium

**Steps:**
1. Navigate directly to https://www.saucedemo.com/checkout-step-one.html

**Expected Results:**
- Either redirect to cart or handle appropriately
- Error handling is graceful

---

### Test Suite 7: Error Scenarios and Edge Cases

#### TC-027: Concurrent Checkout Attempts
**Objective:** Verify handling of rapid form submissions  
**Priority:** P3 - Low

**Steps:**
1. Add items to cart
2. Go to checkout
3. Fill form
4. Rapidly click Continue button multiple times

**Expected Results:**
- Single request is processed
- No duplicate orders are created
- User is redirected to overview once

---

#### TC-028: Very Long Input Values
**Objective:** Verify handling of long text inputs  
**Priority:** P3 - Low

**Steps:**
1. Go to checkout form
2. Enter very long text in First Name (100+ characters)
3. Attempt to submit

**Expected Results:**
- Input is either accepted or truncated
- Application handles gracefully
- No errors occur

---

#### TC-029: Numeric Input in Name Fields
**Objective:** Verify handling of numeric values in name fields  
**Priority:** P3 - Low

**Steps:**
1. Go to checkout form
2. Enter "12345" in First Name
3. Enter "67890" in Last Name
4. Enter "90210" in Zip Code
5. Submit

**Expected Results:**
- Either accepted or validation error
- Behavior is consistent

---

### Test Suite 8: Session and Security

#### TC-030: Session Timeout Handling
**Objective:** Verify appropriate behavior on session expiration  
**Priority:** P2 - Medium

**Steps:**
1. Login to application
2. Wait for session timeout (if applicable)
3. Attempt to add items to cart or checkout

**Expected Results:**
- User is prompted to re-login
- Cart information is preserved (if applicable)
- Security is maintained

---

#### TC-031: Logout During Checkout
**Objective:** Verify behavior when user logs out during checkout  
**Priority:** P1 - High

**Steps:**
1. Add items to cart
2. Go to checkout
3. Open menu and click Logout

**Expected Results:**
- User is logged out
- User is redirected to login page
- Cart is cleared

---

---

## Test Execution Schedule

| Phase | Scenario | Timeline |
|-------|----------|----------|
| Phase 1 | Login & Cart (TC-001 to TC-008) | Day 1 |
| Phase 2 | Checkout Info (TC-009 to TC-017) | Day 1 |
| Phase 3 | Order Overview & Completion (TC-018 to TC-023) | Day 2 |
| Phase 4 | Navigation & Edge Cases (TC-024 to TC-031) | Day 2 |

---

## Test Coverage Matrix

| AC | Test Cases | Status |
|----|-----------|--------|
| AC1: Cart Review | TC-005, TC-006, TC-007, TC-008 | Covered |
| AC2: Checkout Info | TC-009 to TC-017 | Covered |
| AC3: Order Overview | TC-018 to TC-020 | Covered |
| AC4: Order Completion | TC-021, TC-022 | Covered |
| AC5: Error Handling | TC-011 to TC-016, TC-027 to TC-029 | Covered |

---

## Pass/Fail Criteria

- **PASS:** All assertions are met
- **FAIL:** Any assertion fails or error occurs
- **BLOCKED:** Test cannot be executed due to environment issues

---

## Sign-off

- QA Lead: _____________
- Date: _____________
- Approved: _____________
