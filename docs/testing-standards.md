# Testing Standards

> Comprehensive testing patterns and practices for QA Automation.

## 🧪 Test Pyramid

```
        /\
       /  \
      / E2E\        ← Playwright + Cucumber (This Project)
     /______\
    /        \
   / Integration\   ← API tests (future)
  /______________\
 /                \
/    Unit Tests    \ ← Component tests (future)
\__________________/
```

## 📋 Test Organization

### Feature Files

```gherkin
@module @sprint-1
Feature: Feature Name
  As a [role]
  I want to [action]
  So that [benefit]

  Background:
    Given preconditions for all scenarios

  @smoke @critical
  Scenario: Happy path scenario
    Given initial state
    When action is performed
    Then expected outcome

  @negative
  Scenario: Error scenario
    Given initial state
    When invalid action is performed
    Then error is displayed
```

### Step Definitions Pattern

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { ICustomWorld } from '../support/world';

Given('I am on the login page', async function(this: ICustomWorld) {
  await this.loginPage!.goto();
});

When('I login with {string} and {string}', 
  async function(this: ICustomWorld, username: string, password: string) {
    await this.loginPage!.login(username, password);
});

Then('I should see the inventory page', async function(this: ICustomWorld) {
  await expect(this.page!).toHaveURL(/inventory/);
});
```

### Page Object Pattern

```typescript
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ExamplePage extends BasePage {
  // Private selectors
  private readonly selectors = {
    submitButton: () => this.page.locator('[data-test="submit"]'),
    inputField: () => this.page.locator('#input-field'),
    errorMessage: () => this.page.locator('.error-message')
  };

  constructor(page: Page) {
    super(page);
  }

  // Public action methods
  async submitForm(data: string): Promise<void> {
    await this.fillInput(this.selectors.inputField(), data);
    await this.clickElement(this.selectors.submitButton());
  }

  // Public getter methods
  async getErrorText(): Promise<string> {
    return await this.getElementText(this.selectors.errorMessage());
  }

  // Assertion methods
  async assertSubmitSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/success/);
  }
}
```

## 🎯 Test Types

### Smoke Tests (`@smoke`)
- Run on every PR/deployment
- Critical user paths only
- Maximum 10-15 scenarios
- Must complete in < 5 minutes

### Regression Tests (`@regression`)
- Full test suite
- Run nightly or before releases
- All features covered
- Can take 30+ minutes

### Sprint Tests (`@sprint-X`)
- Tests for current sprint features
- Run during sprint validation
- Focus on new functionality

## ✅ Assertion Best Practices

### DO
```typescript
// Specific assertions
await expect(page).toHaveURL('/inventory.html');
await expect(element).toHaveText('Expected Text');
await expect(element).toBeVisible();
await expect(element).toHaveCount(6);

// Custom assertions in Page Objects
async assertProductCount(expected: number): Promise<void> {
  const count = await this.getProductCount();
  expect(count).toBe(expected);
}
```

### DON'T
```typescript
// Vague assertions
expect(result).toBeTruthy(); // What is truthy?
expect(items.length > 0).toBe(true); // Use toBeGreaterThan

// Assertions in wrong place
// Don't put assertions in Page Objects getters
```

## 🔄 Data-Driven Testing

### Scenario Outline
```gherkin
@data-driven
Scenario Outline: Sort products by different options
  Given I am logged in as a standard user
  When I sort products by "<option>"
  Then products should be sorted by "<criteria>"

  Examples:
    | option              | criteria     |
    | Name (A to Z)       | name-asc     |
    | Name (Z to A)       | name-desc    |
    | Price (low to high) | price-asc    |
    | Price (high to low) | price-desc   |
```

### Data Tables
```gherkin
Scenario: Add multiple products to cart
  When I add the following products:
    | product                  |
    | Sauce Labs Backpack      |
    | Sauce Labs Bike Light    |
  Then the cart should contain 2 items
```

## 📸 Screenshots and Evidence

### On Failure (Automatic)
```typescript
After(async function(this: ICustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const screenshot = await this.page!.screenshot({ fullPage: true });
    await this.attach(screenshot, 'image/png');
  }
});
```

### Manual Screenshots
```typescript
// In step definitions when needed
await this.attach(
  await this.page!.screenshot(), 
  'image/png'
);
```

## 🚦 Test Execution

### Commands
```bash
# Run all tests
npm test

# Run smoke tests only
npm run test:smoke

# Run sprint 1 tests
npm run test:sprint1

# Run specific feature
npm test -- --tags "@login"

# Run with specific browser
npm test -- --world-parameters '{"browser":"firefox"}'
```

### CI/CD Integration
```yaml
# Example GitHub Actions
- name: Run E2E Tests
  run: npm run test:smoke
  env:
    BASE_URL: ${{ secrets.BASE_URL }}
```

## 📊 Reporting

### Cucumber Reports
- HTML report generated after each run
- Located in `reports/cucumber-report.html`
- Includes screenshots on failure
- Step timing information

### Metrics to Track
- Pass/Fail rate
- Execution time
- Flaky test rate
- Coverage by module

---

**Related**: [Base Standards](./base-standards.md) | [Automation Guide](./automation-guide.md)
