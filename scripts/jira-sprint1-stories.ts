/**
 * Jira Sprint 1 - Professional QA Manager Stories Creation Script
 * 
 * SauceDemo E2E Automation Framework
 * Playwright + Cucumber + TypeScript
 * 
 * @author QA Automation Team
 * @version 1.0.0
 * @description Creates professional Epics and User Stories for Sprint 1
 */

import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const JIRA_BASE_URL = process.env.JIRA_BASE_URL;
const JIRA_EMAIL = process.env.JIRA_EMAIL;
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN;
const JIRA_PROJECT_KEY = process.env.JIRA_PROJECT_KEY || 'SDQA';

// Issue Type IDs from Jira
const ISSUE_TYPES = {
  EPIC: '10000',
  STORY: '10006',
  TASK: '10034',
  BUG: '10036',
  SUBTASK: '10035'
};

// =============================================================================
// EPIC DEFINITIONS - QA Manager Perspective
// =============================================================================

interface Epic {
  key?: string;
  summary: string;
  description: string;
  priority: 'Highest' | 'High' | 'Medium' | 'Low' | 'Lowest';
}

const EPICS: Epic[] = [
  {
    summary: 'EPIC-01: Authentication & Access Control Testing',
    description: `
## 🔐 Epic Overview

**Business Context:**
The authentication module is the gateway to the SauceDemo e-commerce platform. As QA Manager, ensuring robust security testing is critical to protect user data and prevent unauthorized access.

**Scope:**
- Login functionality with multiple user types
- Session management and security
- Input validation and error handling
- Logout functionality
- Access control for protected routes

**Risk Assessment:**
| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Unauthorized access | Critical | Medium | Comprehensive negative testing |
| Session hijacking | High | Low | Session validation tests |
| Credential exposure | Critical | Low | Security testing |

**Success Criteria:**
- 100% coverage of authentication flows
- All 6 user types tested
- Zero security vulnerabilities in login process
- Performance benchmarks met (<2s login time)

**Technical Stack:**
- Playwright for E2E automation
- Cucumber for BDD scenarios
- TypeScript for type safety

**Dependencies:**
- Test environment availability
- Test user credentials
- Network stability

**Sprint Allocation:** Sprint 1 (Foundation)
    `,
    priority: 'Highest'
  },
  {
    summary: 'EPIC-02: Product Catalog & Inventory Management Testing',
    description: `
## 📦 Epic Overview

**Business Context:**
The product catalog is the core of the e-commerce experience. Customers must be able to browse, search, and filter products efficiently. Quality assurance of this module directly impacts conversion rates and user satisfaction.

**Scope:**
- Product listing display and validation
- Sorting functionality (A-Z, Z-A, Price Low-High, Price High-Low)
- Product details accuracy
- Image loading and display
- Product count verification

**Test Data Matrix:**
| Product | Price | Category |
|---------|-------|----------|
| Sauce Labs Backpack | $29.99 | Accessories |
| Sauce Labs Bike Light | $9.99 | Accessories |
| Sauce Labs Bolt T-Shirt | $15.99 | Apparel |
| Sauce Labs Fleece Jacket | $49.99 | Apparel |
| Sauce Labs Onesie | $7.99 | Apparel |
| Test.allTheThings() T-Shirt | $15.99 | Apparel |

**Success Criteria:**
- All 6 products displayed correctly
- Sorting algorithms verified
- Product data integrity validated
- Images load within 3 seconds
- Responsive design verified

**Performance Benchmarks:**
- Page load: < 3 seconds
- Sort operation: < 500ms
- Image load: < 2 seconds

**Sprint Allocation:** Sprint 1 (Core Features)
    `,
    priority: 'High'
  },
  {
    summary: 'EPIC-03: Shopping Cart Functionality Testing',
    description: `
## 🛒 Epic Overview

**Business Context:**
The shopping cart is a critical conversion point. Any friction or bugs in cart management directly impact revenue. As QA Manager, ensuring seamless cart operations is essential for business success.

**Scope:**
- Add to cart functionality
- Remove from cart functionality
- Cart badge counter accuracy
- Cart persistence during session
- Multi-product cart management
- Cart total calculations

**Test Scenarios Coverage:**
1. Single product operations
2. Multiple product operations
3. Cart limits and edge cases
4. Cart state persistence
5. Product removal scenarios
6. Empty cart handling

**Business Rules:**
- Cart badge must reflect accurate count
- Products can only be added once (no quantity selector)
- Prices must match catalog prices
- Cart state persists until checkout or logout

**Success Criteria:**
- Add/Remove operations 100% reliable
- Cart count always accurate
- No orphaned cart items
- State management verified
- Cross-page cart consistency

**Sprint Allocation:** Sprint 1 (Core Features)
    `,
    priority: 'High'
  },
  {
    summary: 'EPIC-04: Checkout Process & Order Completion Testing',
    description: `
## 💳 Epic Overview

**Business Context:**
The checkout process is the final and most critical step in the purchase journey. Any failure here results in direct revenue loss and customer frustration. This epic covers the complete checkout flow from cart to order confirmation.

**Scope:**
- Checkout Step 1: Customer Information
- Checkout Step 2: Order Review/Overview
- Checkout Step 3: Order Confirmation
- Input validation
- Tax calculation verification
- Order total accuracy
- Navigation between checkout steps

**Checkout Flow:**
\`\`\`
Cart → Step 1 (Info) → Step 2 (Overview) → Complete → Inventory
\`\`\`

**Validation Rules:**
| Field | Required | Validation |
|-------|----------|------------|
| First Name | Yes | Non-empty string |
| Last Name | Yes | Non-empty string |
| Postal Code | Yes | Non-empty string |

**Tax Calculation:**
- Tax Rate: 8%
- Formula: Item Total × 0.08
- Rounding: 2 decimal places

**Success Criteria:**
- All required fields validated
- Tax calculated accurately (8%)
- Order total = Items + Tax
- Confirmation message displayed
- Order flow completes without errors

**Sprint Allocation:** Sprint 1-2 (Critical Path)
    `,
    priority: 'Highest'
  },
  {
    summary: 'EPIC-05: Navigation & User Experience Testing',
    description: `
## 🧭 Epic Overview

**Business Context:**
Seamless navigation enhances user experience and reduces bounce rates. Testing all navigation paths ensures users can efficiently move through the application without confusion or dead ends.

**Scope:**
- Header navigation
- Hamburger menu functionality
- Product detail navigation
- Breadcrumb/back navigation
- Footer links
- Cart icon navigation
- Continue shopping flows
- Cancel operation flows

**Navigation Matrix:**
| From | To | Method |
|------|-----|--------|
| Login | Inventory | Successful login |
| Inventory | Product Detail | Product click |
| Inventory | Cart | Cart icon |
| Cart | Inventory | Continue Shopping |
| Cart | Checkout | Checkout button |
| Checkout | Cart | Cancel |
| Complete | Inventory | Back Home |

**Menu Items:**
- All Items
- About
- Logout
- Reset App State

**Success Criteria:**
- All navigation paths functional
- Menu opens/closes correctly
- No broken links
- Consistent back navigation
- State preserved across navigation

**Sprint Allocation:** Sprint 1 (Foundation)
    `,
    priority: 'Medium'
  },
  {
    summary: 'EPIC-06: Error Handling & Edge Case Testing',
    description: `
## ⚠️ Epic Overview

**Business Context:**
Robust error handling improves user trust and reduces support tickets. Testing edge cases ensures the application gracefully handles unexpected inputs and scenarios.

**Scope:**
- Form validation error messages
- Empty field handling
- Invalid input handling
- Session timeout scenarios
- Problem user behavior
- Visual user anomalies
- Performance glitch user scenarios
- Error user behavior

**User Type Test Matrix:**
| User Type | Expected Behavior |
|-----------|-------------------|
| standard_user | Normal operation |
| locked_out_user | Access denied |
| problem_user | Image/functionality issues |
| performance_glitch_user | Slow responses |
| error_user | Random errors |
| visual_user | Visual inconsistencies |

**Error Messages Catalog:**
- "Username is required"
- "Password is required"
- "Epic sadface: Username and password do not match any user in this service"
- "Epic sadface: Sorry, this user has been locked out"
- "First Name is required"
- "Last Name is required"
- "Postal Code is required"

**Success Criteria:**
- All error messages verified
- Graceful error handling
- User-friendly error display
- No application crashes
- Edge cases documented

**Sprint Allocation:** Sprint 1-2 (Quality Assurance)
    `,
    priority: 'Medium'
  }
];

// =============================================================================
// SPRINT 1 STORIES - Detailed User Stories
// =============================================================================

interface Story {
  epicIndex: number; // Reference to EPICS array
  summary: string;
  description: string;
  acceptanceCriteria: string[];
  storyPoints: number;
  priority: 'Highest' | 'High' | 'Medium' | 'Low' | 'Lowest';
  labels: string[];
}

const SPRINT1_STORIES: Story[] = [
  // =========================================================================
  // AUTHENTICATION STORIES (Epic 0)
  // =========================================================================
  {
    epicIndex: 0,
    summary: 'AUTH-001: Implement successful login test with standard user',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the successful login flow with standard_user credentials
**So that** we can verify the core authentication functionality works correctly

## 🎯 Business Value
- Validates primary user access path
- Ensures revenue-generating users can access the platform
- Foundation for all authenticated test scenarios

## 🔧 Technical Implementation
- Page Object: LoginPage
- Test Data: standard_user / secret_sauce
- Assertions: URL redirect, inventory page visibility

## 📊 Test Scenarios
| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-001 | Enter valid username | Field accepts input |
| TC-002 | Enter valid password | Field masks input |
| TC-003 | Click login button | Redirects to inventory |
| TC-004 | Verify inventory page | Products displayed |
    `,
    acceptanceCriteria: [
      'Given I am on the login page',
      'When I enter username "standard_user" and password "secret_sauce"',
      'And I click the login button',
      'Then I should be redirected to the inventory page',
      'And I should see the Products title',
      'And I should see 6 products displayed'
    ],
    storyPoints: 3,
    priority: 'Highest',
    labels: ['sprint-1', 'smoke', 'authentication', 'critical-path']
  },
  {
    epicIndex: 0,
    summary: 'AUTH-002: Implement locked out user login test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the locked out user scenario
**So that** we verify the system correctly prevents locked users from accessing the platform

## 🎯 Business Value
- Validates security measure for locked accounts
- Ensures proper error messaging for affected users
- Supports fraud prevention mechanisms

## 🔧 Technical Implementation
- Page Object: LoginPage
- Test Data: locked_out_user / secret_sauce
- Assertions: Error message visibility, error text validation

## 📊 Test Scenarios
| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-005 | Login with locked user | Error displayed |
| TC-006 | Verify error message | Contains "locked out" |
| TC-007 | Verify URL unchanged | Remains on login page |
    `,
    acceptanceCriteria: [
      'Given I am on the login page',
      'When I enter username "locked_out_user" and password "secret_sauce"',
      'And I click the login button',
      'Then I should see an error message',
      'And the error should contain "locked out"',
      'And I should remain on the login page'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'authentication', 'negative-testing', 'security']
  },
  {
    epicIndex: 0,
    summary: 'AUTH-003: Implement invalid credentials login test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the invalid credentials scenario
**So that** we verify the system rejects unauthorized access attempts

## 🎯 Business Value
- Validates security against brute force attempts
- Ensures proper error messaging for typos/mistakes
- Supports security compliance requirements

## 🔧 Technical Implementation
- Page Object: LoginPage
- Test Data: invalid_user / wrong_password
- Assertions: Error message validation, no access granted

## 📊 Test Scenarios
| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-008 | Login with invalid user | Error displayed |
| TC-009 | Verify error message | Username/password mismatch |
| TC-010 | No sensitive info leaked | Generic error message |
    `,
    acceptanceCriteria: [
      'Given I am on the login page',
      'When I enter username "invalid_user" and password "wrong_password"',
      'And I click the login button',
      'Then I should see an error message',
      'And the error should indicate credentials mismatch',
      'And I should remain on the login page',
      'And no sensitive information should be exposed'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'authentication', 'negative-testing', 'security']
  },
  {
    epicIndex: 0,
    summary: 'AUTH-004: Implement empty username validation test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the empty username validation
**So that** we verify proper form validation messaging

## 🎯 Business Value
- Validates client-side validation
- Improves user experience with clear error messages
- Prevents unnecessary server requests

## 📊 Test Scenarios
| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-011 | Submit empty username | "Username is required" error |
| TC-012 | Error icon displayed | Visual feedback present |
    `,
    acceptanceCriteria: [
      'Given I am on the login page',
      'When I leave the username field empty',
      'And I enter a password',
      'And I click the login button',
      'Then I should see "Username is required" error message'
    ],
    storyPoints: 1,
    priority: 'Medium',
    labels: ['sprint-1', 'authentication', 'validation']
  },
  {
    epicIndex: 0,
    summary: 'AUTH-005: Implement empty password validation test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the empty password validation
**So that** we verify proper form validation messaging

## 🎯 Business Value
- Validates client-side validation
- Improves user experience with clear error messages
- Prevents unnecessary server requests

## 📊 Test Scenarios
| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-013 | Submit empty password | "Password is required" error |
| TC-014 | Error icon displayed | Visual feedback present |
    `,
    acceptanceCriteria: [
      'Given I am on the login page',
      'When I enter a username',
      'And I leave the password field empty',
      'And I click the login button',
      'Then I should see "Password is required" error message'
    ],
    storyPoints: 1,
    priority: 'Medium',
    labels: ['sprint-1', 'authentication', 'validation']
  },
  {
    epicIndex: 0,
    summary: 'AUTH-006: Implement logout functionality test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the logout functionality
**So that** we verify users can securely end their session

## 🎯 Business Value
- Ensures session security
- Validates proper session cleanup
- Supports shared device usage scenarios

## 📊 Test Scenarios
| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-015 | Open hamburger menu | Menu slides in |
| TC-016 | Click logout | Redirects to login |
| TC-017 | Verify session ended | Cannot access inventory directly |
    `,
    acceptanceCriteria: [
      'Given I am logged in as a standard user',
      'When I open the hamburger menu',
      'And I click on Logout',
      'Then I should be redirected to the login page',
      'And my session should be terminated'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'authentication', 'security', 'smoke']
  },

  // =========================================================================
  // INVENTORY STORIES (Epic 1)
  // =========================================================================
  {
    epicIndex: 1,
    summary: 'INV-001: Implement product catalog display verification test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the product catalog verification
**So that** we ensure all products are displayed correctly with accurate information

## 🎯 Business Value
- Validates core e-commerce functionality
- Ensures product data integrity
- Supports revenue by displaying all products

## 🔧 Technical Implementation
- Page Object: InventoryPage
- Assertions: Product count, names, prices, descriptions, images

## 📊 Product Verification Matrix
| Product | Price | Image | Description |
|---------|-------|-------|-------------|
| Sauce Labs Backpack | $29.99 | ✓ | ✓ |
| Sauce Labs Bike Light | $9.99 | ✓ | ✓ |
| Sauce Labs Bolt T-Shirt | $15.99 | ✓ | ✓ |
| Sauce Labs Fleece Jacket | $49.99 | ✓ | ✓ |
| Sauce Labs Onesie | $7.99 | ✓ | ✓ |
| Test.allTheThings() T-Shirt | $15.99 | ✓ | ✓ |
    `,
    acceptanceCriteria: [
      'Given I am logged in as a standard user',
      'When I view the inventory page',
      'Then I should see exactly 6 products',
      'And each product should have a name',
      'And each product should have a price',
      'And each product should have a description',
      'And each product should have an image'
    ],
    storyPoints: 3,
    priority: 'Highest',
    labels: ['sprint-1', 'smoke', 'inventory', 'critical-path']
  },
  {
    epicIndex: 1,
    summary: 'INV-002: Implement sort by name A-Z test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the A-Z sorting verification
**So that** we ensure products sort alphabetically in ascending order

## 🎯 Business Value
- Validates sorting algorithm
- Improves user browsing experience
- Ensures consistent product ordering

## 📊 Expected Sort Order (A-Z)
1. Sauce Labs Backpack
2. Sauce Labs Bike Light
3. Sauce Labs Bolt T-Shirt
4. Sauce Labs Fleece Jacket
5. Sauce Labs Onesie
6. Test.allTheThings() T-Shirt (Red)
    `,
    acceptanceCriteria: [
      'Given I am logged in and on the inventory page',
      'When I select "Name (A to Z)" from the sort dropdown',
      'Then products should be sorted alphabetically A to Z',
      'And the first product should be "Sauce Labs Backpack"',
      'And the last product should be "Test.allTheThings() T-Shirt"'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'inventory', 'sorting']
  },
  {
    epicIndex: 1,
    summary: 'INV-003: Implement sort by name Z-A test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the Z-A sorting verification
**So that** we ensure products sort alphabetically in descending order

## 🎯 Business Value
- Validates reverse sorting algorithm
- Provides user with alternative browsing option

## 📊 Expected Sort Order (Z-A)
1. Test.allTheThings() T-Shirt (Red)
2. Sauce Labs Onesie
3. Sauce Labs Fleece Jacket
4. Sauce Labs Bolt T-Shirt
5. Sauce Labs Bike Light
6. Sauce Labs Backpack
    `,
    acceptanceCriteria: [
      'Given I am logged in and on the inventory page',
      'When I select "Name (Z to A)" from the sort dropdown',
      'Then products should be sorted alphabetically Z to A',
      'And the first product should be "Test.allTheThings() T-Shirt"',
      'And the last product should be "Sauce Labs Backpack"'
    ],
    storyPoints: 2,
    priority: 'Medium',
    labels: ['sprint-1', 'inventory', 'sorting']
  },
  {
    epicIndex: 1,
    summary: 'INV-004: Implement sort by price low to high test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the price ascending sort verification
**So that** we ensure products sort by price from lowest to highest

## 🎯 Business Value
- Critical for budget-conscious shoppers
- Validates numeric sorting algorithm
- Supports price comparison functionality

## 📊 Expected Sort Order (Low to High)
1. Sauce Labs Onesie - $7.99
2. Sauce Labs Bike Light - $9.99
3. Sauce Labs Bolt T-Shirt - $15.99
4. Test.allTheThings() T-Shirt - $15.99
5. Sauce Labs Backpack - $29.99
6. Sauce Labs Fleece Jacket - $49.99
    `,
    acceptanceCriteria: [
      'Given I am logged in and on the inventory page',
      'When I select "Price (low to high)" from the sort dropdown',
      'Then products should be sorted by price ascending',
      'And the first product should be "$7.99"',
      'And the last product should be "$49.99"'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'inventory', 'sorting', 'price']
  },
  {
    epicIndex: 1,
    summary: 'INV-005: Implement sort by price high to low test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the price descending sort verification
**So that** we ensure products sort by price from highest to lowest

## 🎯 Business Value
- Supports premium product discovery
- Validates reverse numeric sorting
- Alternative browsing experience

## 📊 Expected Sort Order (High to Low)
1. Sauce Labs Fleece Jacket - $49.99
2. Sauce Labs Backpack - $29.99
3. Sauce Labs Bolt T-Shirt - $15.99
4. Test.allTheThings() T-Shirt - $15.99
5. Sauce Labs Bike Light - $9.99
6. Sauce Labs Onesie - $7.99
    `,
    acceptanceCriteria: [
      'Given I am logged in and on the inventory page',
      'When I select "Price (high to low)" from the sort dropdown',
      'Then products should be sorted by price descending',
      'And the first product should be "$49.99"',
      'And the last product should be "$7.99"'
    ],
    storyPoints: 2,
    priority: 'Medium',
    labels: ['sprint-1', 'inventory', 'sorting', 'price']
  },

  // =========================================================================
  // CART STORIES (Epic 2)
  // =========================================================================
  {
    epicIndex: 2,
    summary: 'CART-001: Implement add single product to cart test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate adding a single product to cart
**So that** we verify the basic cart add functionality

## 🎯 Business Value
- Core purchase flow validation
- Validates cart state management
- Foundation for checkout testing

## 🔧 Technical Implementation
- Page Objects: InventoryPage, CartPage
- Test Data: Sauce Labs Backpack
- Assertions: Cart badge, button state change, cart contents

## 📊 Test Scenarios
| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-018 | Click Add to Cart | Button changes to Remove |
| TC-019 | Verify cart badge | Shows "1" |
| TC-020 | Navigate to cart | Product visible in cart |
    `,
    acceptanceCriteria: [
      'Given I am logged in and on the inventory page',
      'When I click "Add to cart" on Sauce Labs Backpack',
      'Then the button should change to "Remove"',
      'And the cart badge should display "1"',
      'When I navigate to the cart',
      'Then I should see Sauce Labs Backpack in my cart'
    ],
    storyPoints: 3,
    priority: 'Highest',
    labels: ['sprint-1', 'smoke', 'cart', 'critical-path']
  },
  {
    epicIndex: 2,
    summary: 'CART-002: Implement add multiple products to cart test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate adding multiple products to cart
**So that** we verify cart handles multiple items correctly

## 🎯 Business Value
- Validates multi-item cart functionality
- Ensures cart counter accuracy
- Supports typical purchase behavior

## 📊 Test Scenario
Add 3 products:
1. Sauce Labs Backpack - $29.99
2. Sauce Labs Bike Light - $9.99
3. Sauce Labs Bolt T-Shirt - $15.99
**Expected Cart Total: $55.97**
    `,
    acceptanceCriteria: [
      'Given I am logged in and on the inventory page',
      'When I add "Sauce Labs Backpack" to cart',
      'And I add "Sauce Labs Bike Light" to cart',
      'And I add "Sauce Labs Bolt T-Shirt" to cart',
      'Then the cart badge should display "3"',
      'When I navigate to the cart',
      'Then I should see all 3 products',
      'And the cart total should be $55.97'
    ],
    storyPoints: 3,
    priority: 'High',
    labels: ['sprint-1', 'cart', 'multiple-items']
  },
  {
    epicIndex: 2,
    summary: 'CART-003: Implement remove product from cart test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate removing products from cart
**So that** we verify users can modify their cart contents

## 🎯 Business Value
- Validates cart modification capability
- Ensures accurate cart state after removal
- Supports user decision changes

## 📊 Test Scenarios
| ID | Scenario | Expected Result |
|----|----------|-----------------|
| TC-021 | Remove from inventory | Button reverts to Add |
| TC-022 | Remove from cart page | Item disappears |
| TC-023 | Badge updates | Count decrements |
    `,
    acceptanceCriteria: [
      'Given I have items in my cart',
      'When I click "Remove" on a product',
      'Then the product should be removed from cart',
      'And the cart badge should update accordingly',
      'And the button should change back to "Add to cart"'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'cart', 'remove']
  },
  {
    epicIndex: 2,
    summary: 'CART-004: Implement cart page display verification test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate cart page content verification
**So that** we ensure cart displays complete product information

## 🎯 Business Value
- Validates cart UI completeness
- Ensures pricing transparency
- Supports purchase decision making

## 📊 Cart Item Verification
For each item verify:
- Product name
- Product description
- Unit price
- Quantity (always 1)
    `,
    acceptanceCriteria: [
      'Given I have products in my cart',
      'When I navigate to the cart page',
      'Then I should see the page title "Your Cart"',
      'And each cart item should display product name',
      'And each cart item should display product price',
      'And each cart item should display quantity',
      'And each cart item should have a Remove button'
    ],
    storyPoints: 2,
    priority: 'Medium',
    labels: ['sprint-1', 'cart', 'ui-verification']
  },
  {
    epicIndex: 2,
    summary: 'CART-005: Implement continue shopping navigation test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the continue shopping functionality
**So that** we verify users can return to browsing from cart

## 🎯 Business Value
- Supports additional purchases
- Validates navigation flow
- Improves user experience

## 📊 Expected Behavior
Cart Page → Click "Continue Shopping" → Inventory Page
- Cart contents preserved
- URL changes to /inventory.html
    `,
    acceptanceCriteria: [
      'Given I am on the cart page with items',
      'When I click "Continue Shopping"',
      'Then I should be redirected to the inventory page',
      'And my cart contents should be preserved',
      'And the cart badge should still show my items'
    ],
    storyPoints: 1,
    priority: 'Medium',
    labels: ['sprint-1', 'cart', 'navigation']
  },

  // =========================================================================
  // CHECKOUT STORIES (Epic 3)
  // =========================================================================
  {
    epicIndex: 3,
    summary: 'CHK-001: Implement complete checkout flow test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the complete checkout happy path
**So that** we verify the end-to-end purchase flow works correctly

## 🎯 Business Value
- Validates revenue-generating flow
- Critical path for business success
- Foundation for checkout regression

## 🔧 Checkout Flow
\`\`\`
Cart → Step 1 (Info) → Step 2 (Overview) → Complete
\`\`\`

## 📊 Test Data
| Field | Value |
|-------|-------|
| First Name | John |
| Last Name | Doe |
| Postal Code | 12345 |

## Expected Results
- Order confirmation displayed
- "Thank you for your order!" message
- Pony Express image visible
    `,
    acceptanceCriteria: [
      'Given I have products in my cart',
      'And I proceed to checkout',
      'When I enter First Name "John"',
      'And I enter Last Name "Doe"',
      'And I enter Postal Code "12345"',
      'And I click Continue',
      'Then I should see the checkout overview page',
      'When I click Finish',
      'Then I should see "Thank you for your order!"',
      'And I should see the confirmation message'
    ],
    storyPoints: 5,
    priority: 'Highest',
    labels: ['sprint-1', 'smoke', 'checkout', 'critical-path', 'e2e']
  },
  {
    epicIndex: 3,
    summary: 'CHK-002: Implement checkout validation - missing first name test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the first name validation
**So that** we verify proper form validation on checkout

## 🎯 Business Value
- Ensures data quality for orders
- Validates user feedback mechanism
- Prevents incomplete orders

## 📊 Expected Error
"Error: First Name is required"
    `,
    acceptanceCriteria: [
      'Given I am on the checkout information page',
      'When I leave First Name empty',
      'And I enter Last Name and Postal Code',
      'And I click Continue',
      'Then I should see "First Name is required" error',
      'And I should remain on the checkout step one page'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'checkout', 'validation']
  },
  {
    epicIndex: 3,
    summary: 'CHK-003: Implement checkout validation - missing last name test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the last name validation
**So that** we verify proper form validation on checkout

## 🎯 Business Value
- Ensures data quality for orders
- Validates user feedback mechanism
- Prevents incomplete orders

## 📊 Expected Error
"Error: Last Name is required"
    `,
    acceptanceCriteria: [
      'Given I am on the checkout information page',
      'When I enter First Name',
      'And I leave Last Name empty',
      'And I enter Postal Code',
      'And I click Continue',
      'Then I should see "Last Name is required" error',
      'And I should remain on the checkout step one page'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'checkout', 'validation']
  },
  {
    epicIndex: 3,
    summary: 'CHK-004: Implement checkout validation - missing postal code test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the postal code validation
**So that** we verify proper form validation on checkout

## 🎯 Business Value
- Ensures data quality for shipping
- Validates user feedback mechanism
- Prevents incomplete orders

## 📊 Expected Error
"Error: Postal Code is required"
    `,
    acceptanceCriteria: [
      'Given I am on the checkout information page',
      'When I enter First Name and Last Name',
      'And I leave Postal Code empty',
      'And I click Continue',
      'Then I should see "Postal Code is required" error',
      'And I should remain on the checkout step one page'
    ],
    storyPoints: 2,
    priority: 'High',
    labels: ['sprint-1', 'checkout', 'validation']
  },
  {
    epicIndex: 3,
    summary: 'CHK-005: Implement checkout overview - order summary verification test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the order summary verification
**So that** we ensure customers see accurate order details before purchase

## 🎯 Business Value
- Validates pricing transparency
- Ensures tax calculation accuracy
- Supports legal compliance

## 📊 Verification Points
| Element | Validation |
|---------|------------|
| Item Total | Sum of product prices |
| Tax | Item Total × 8% |
| Total | Item Total + Tax |
| Products | All cart items listed |

## Example Calculation
Item Total: $29.99 (Backpack)
Tax: $2.40 (8%)
Total: $32.39
    `,
    acceptanceCriteria: [
      'Given I completed checkout step one',
      'When I view the checkout overview page',
      'Then I should see all my cart items listed',
      'And I should see the correct item total',
      'And I should see the tax calculated at 8%',
      'And I should see the total = item total + tax',
      'And I should see payment information',
      'And I should see shipping information'
    ],
    storyPoints: 3,
    priority: 'High',
    labels: ['sprint-1', 'checkout', 'verification', 'calculations']
  },
  {
    epicIndex: 3,
    summary: 'CHK-006: Implement cancel checkout navigation test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the cancel checkout functionality
**So that** we verify users can abort the checkout process

## 🎯 Business Value
- Supports user decision changes
- Validates navigation flow
- Ensures cart preservation

## 📊 Cancel Points
1. Step 1 → Cancel → Returns to Cart
2. Step 2 → Cancel → Returns to Inventory
    `,
    acceptanceCriteria: [
      'Given I am on checkout step one',
      'When I click Cancel',
      'Then I should be returned to the cart page',
      'And my cart contents should be preserved'
    ],
    storyPoints: 2,
    priority: 'Medium',
    labels: ['sprint-1', 'checkout', 'navigation']
  },

  // =========================================================================
  // NAVIGATION STORIES (Epic 4)
  // =========================================================================
  {
    epicIndex: 4,
    summary: 'NAV-001: Implement hamburger menu navigation test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the hamburger menu functionality
**So that** we verify all menu navigation options work correctly

## 🎯 Business Value
- Validates primary navigation component
- Ensures all app sections accessible
- Supports mobile-first design

## 📊 Menu Items to Test
| Menu Item | Expected Action |
|-----------|-----------------|
| All Items | Navigate to inventory |
| About | Navigate to saucelabs.com |
| Logout | End session, go to login |
| Reset App State | Clear cart/state |
    `,
    acceptanceCriteria: [
      'Given I am logged in',
      'When I click the hamburger menu icon',
      'Then the menu should slide in from the left',
      'And I should see "All Items" option',
      'And I should see "About" option',
      'And I should see "Logout" option',
      'And I should see "Reset App State" option',
      'When I click the X button',
      'Then the menu should close'
    ],
    storyPoints: 3,
    priority: 'Medium',
    labels: ['sprint-1', 'navigation', 'menu']
  },
  {
    epicIndex: 4,
    summary: 'NAV-002: Implement reset app state functionality test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate the reset app state functionality
**So that** we verify the application can be reset to initial state

## 🎯 Business Value
- Supports test isolation
- Validates state management
- Useful for testing recovery scenarios

## 📊 Expected Reset Behavior
- Cart emptied
- All products show "Add to cart"
- Session remains active
    `,
    acceptanceCriteria: [
      'Given I have items in my cart',
      'When I open the hamburger menu',
      'And I click "Reset App State"',
      'Then my cart should be empty',
      'And the cart badge should disappear',
      'And all products should show "Add to cart" button'
    ],
    storyPoints: 2,
    priority: 'Medium',
    labels: ['sprint-1', 'navigation', 'reset', 'state-management']
  },
  {
    epicIndex: 4,
    summary: 'NAV-003: Implement cart icon navigation test',
    description: `
## 📋 User Story

**As a** QA Engineer
**I want to** automate cart icon navigation
**So that** we verify users can access cart from any page

## 🎯 Business Value
- Critical for purchase flow
- Validates persistent UI element
- Supports quick cart access

## 📊 Cart Icon Verification
- Always visible in header
- Shows badge with item count
- Clickable from any authenticated page
    `,
    acceptanceCriteria: [
      'Given I am on any authenticated page',
      'When I click the cart icon',
      'Then I should be navigated to the cart page',
      'And the URL should be /cart.html'
    ],
    storyPoints: 1,
    priority: 'High',
    labels: ['sprint-1', 'navigation', 'cart']
  }
];

// =============================================================================
// JIRA API FUNCTIONS
// =============================================================================

async function createJiraIssue(issueData: any): Promise<any> {
  const response = await fetch(`${JIRA_BASE_URL}/rest/api/3/issue`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64')}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(issueData)
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to create issue: ${response.status} - ${error}`);
  }

  return await response.json();
}

async function createEpic(epic: Epic): Promise<string> {
  const issueData = {
    fields: {
      project: { key: JIRA_PROJECT_KEY },
      summary: epic.summary,
      description: {
        type: 'doc',
        version: 1,
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: epic.description
              }
            ]
          }
        ]
      },
      issuetype: { id: ISSUE_TYPES.EPIC },
      priority: { name: epic.priority },
      labels: ['saucedemo', 'automation', 'sprint-1']
    }
  };

  const result = await createJiraIssue(issueData);
  console.log(`✅ Created Epic: ${result.key} - ${epic.summary}`);
  return result.key;
}

async function createStory(story: Story, epicKey: string): Promise<string> {
  // Format acceptance criteria as a list
  const acFormatted = story.acceptanceCriteria
    .map((ac, i) => `${i + 1}. ${ac}`)
    .join('\n');

  const fullDescription = `${story.description}\n\n## ✅ Acceptance Criteria\n\`\`\`gherkin\n${acFormatted}\n\`\`\``;

  const issueData = {
    fields: {
      project: { key: JIRA_PROJECT_KEY },
      summary: story.summary,
      description: {
        type: 'doc',
        version: 1,
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: fullDescription
              }
            ]
          }
        ]
      },
      issuetype: { id: ISSUE_TYPES.STORY },
      priority: { name: story.priority },
      labels: story.labels,
      parent: { key: epicKey },
      // Story points custom field (if available)
      // customfield_10016: story.storyPoints
    }
  };

  const result = await createJiraIssue(issueData);
  console.log(`  📝 Created Story: ${result.key} - ${story.summary}`);
  return result.key;
}

// =============================================================================
// MAIN EXECUTION
// =============================================================================

async function main() {
  console.log('═══════════════════════════════════════════════════════════════');
  console.log('  🚀 SauceDemo QA Automation - Sprint 1 Jira Setup');
  console.log('  📊 Creating Professional Epics & User Stories');
  console.log('═══════════════════════════════════════════════════════════════\n');

  const epicKeys: string[] = [];

  // Create all Epics first
  console.log('📦 Creating Epics...\n');
  for (const epic of EPICS) {
    try {
      const key = await createEpic(epic);
      epicKeys.push(key);
    } catch (error) {
      console.error(`❌ Failed to create Epic: ${epic.summary}`, error);
      epicKeys.push(''); // Placeholder for failed epic
    }
  }

  console.log('\n📝 Creating Sprint 1 Stories...\n');
  
  // Create stories under their respective epics
  for (const story of SPRINT1_STORIES) {
    const epicKey = epicKeys[story.epicIndex];
    if (!epicKey) {
      console.warn(`⚠️ Skipping story (no epic): ${story.summary}`);
      continue;
    }

    try {
      await createStory(story, epicKey);
    } catch (error) {
      console.error(`❌ Failed to create Story: ${story.summary}`, error);
    }
  }

  console.log('\n═══════════════════════════════════════════════════════════════');
  console.log('  ✅ Sprint 1 Setup Complete!');
  console.log(`  📊 Epics Created: ${epicKeys.filter(k => k).length}`);
  console.log(`  📝 Stories Created: ${SPRINT1_STORIES.length}`);
  console.log('═══════════════════════════════════════════════════════════════\n');

  // Summary
  console.log('📋 Epic Summary:');
  EPICS.forEach((epic, i) => {
    console.log(`  ${epicKeys[i] || 'FAILED'} - ${epic.summary}`);
  });
}

main().catch(console.error);
