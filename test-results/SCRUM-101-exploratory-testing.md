# SCRUM-101 Exploratory Testing Report

**Date:** May 26, 2026  
**Test Environment:** https://www.saucedemo.com  
**Tester:** QA Agent  
**Test Credentials:** standard_user / secret_sauce  

## Executive Summary

Exploratory testing of the SCRUM-101 E-commerce Checkout Process has been completed. The application exhibits proper form validation, clear error messaging, and a smooth checkout flow.

### Key Findings
- ✅ Login authentication working correctly
- ✅ Error messages displaying for invalid credentials
- ✅ Form validation working for required fields
- ✅ Clear and user-friendly checkout flow
- ⚠️ Found: All required fields must be filled before proceeding

## Test Scenarios Executed

### Login Scenarios

#### TC-001: Valid Login Flow
**Status:** ✅ PASS

**Observations:**
- Login page displays username and password fields
- Instructions clearly show accepted usernames and password
- Successful login redirects to inventory page
- User can see product list immediately after login

#### TC-002: Invalid Login Credentials
**Status:** ✅ PASS

**Observations:**
- Error message displays: "Epic sadface: Username and password do not match any user in this service"
- Error message is clear and user-friendly
- User remains on login page after error

### Cart Scenarios

#### TC-005: View Cart with Items
**Status:** ✅ PASS

**Observations:**
- Cart page displays all added items
- Each item shows: Quantity, Product name, Description, Price
- Remove button available for each item

### Checkout Information Validation

#### TC-007: All Fields Filled Successfully
**Status:** ✅ PASS

**Test Data:**
- First Name: John
- Last Name: Doe
- Zip Code: 90210

**Observations:**
- All fields accept text input
- No validation errors when all fields have data
- User is redirected to checkout overview page

#### TC-011: Empty Form Submission
**Status:** ✅ PASS

**Observations:**
- Clicking Continue without entering data shows validation
- Error message: "Error: First Name is required"
- Red X icons appear next to invalid fields
- Form prevents submission

### Order Completion

#### TC-021: Complete Order Successfully
**Status:** ✅ PASS

**Observations:**
- Checkout overview page displays correctly
- Payment info and shipping info shown
- Totals calculated: Item total $39.98, Tax $3.20, Total $43.18
- Order confirmation page shows success message

## Element Selectors & Locators

### Form Fields
- First Name: `textbox "First Name"` or `[data-test="firstName"]`
- Last Name: `textbox "Last Name"` or `[data-test="lastName"]`
- Zip/Postal Code: `textbox "Zip/Postal Code"` or `[data-test="postalCode"]`

### Buttons
- Login: `button "Login"` or `[data-test="login-button"]`
- Continue: `button "Continue"` or `[data-test="continue"]`
- Finish: `button "Finish"` or `[data-test="finish"]`
- Cancel: `button "Cancel"` or `[data-test="cancel"]`

## Conclusion

The SCRUM-101 E-commerce Checkout Process is functioning well with proper validation, clear error messaging, and smooth user experience.

**Overall Assessment:** ✅ READY FOR AUTOMATION