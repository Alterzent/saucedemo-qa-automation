# Automation Guide

> Step-by-step guide for implementing test automation in this project.

## 🚀 Quick Start

### Prerequisites
- Node.js 20.x or higher
- npm 10.x or higher
- Git

### Installation
```bash
# Clone repository
git clone <repository-url>
cd <project-folder>

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Copy environment file
cp .env.example .env
# Edit .env with your credentials
```

### First Test Run
```bash
# Run smoke tests
npm run test:smoke

# Run all tests
npm test
```

## 📝 Workflow: Creating New Tests

### Step 1: Create/Update Jira Story
1. Story must have clear acceptance criteria
2. Use the `/enrich-us` skill to refine if needed
3. Story should be tagged with sprint label

### Step 2: Create Feature File
```gherkin
# src/features/new-feature.feature
@sprint-1 @new-module
Feature: New Feature Name
  As a user
  I want to perform action
  So that I achieve goal

  Background:
    Given common preconditions

  @smoke
  Scenario: Happy path
    Given initial state
    When action performed
    Then expected result
```

### Step 3: Create Step Definitions
```typescript
// src/step-definitions/new-feature.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { ICustomWorld } from '../support/world';

Given('initial state', async function(this: ICustomWorld) {
  // Implementation
});

When('action performed', async function(this: ICustomWorld) {
  // Implementation
});

Then('expected result', async function(this: ICustomWorld) {
  // Implementation
});
```

### Step 4: Create/Update Page Object (if needed)
```typescript
// src/pages/NewPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class NewPage extends BasePage {
  private readonly selectors = {
    element: () => this.page.locator('[data-test="element"]')
  };

  constructor(page: Page) {
    super(page);
  }

  async performAction(): Promise<void> {
    await this.clickElement(this.selectors.element());
  }
}
```

### Step 5: Update World (if new page)
```typescript
// In src/support/world.ts
import { NewPage } from '../pages';

export interface ICustomWorld extends World {
  // ... existing
  newPage?: NewPage;
}

// In initPageObjects()
this.newPage = new NewPage(this.page);
```

### Step 6: Run and Verify
```bash
# Run specific feature
npm test -- --tags "@new-module"

# Debug mode
npm test -- --tags "@new-module" --world-parameters '{"headless":false}'
```

## 🔧 Common Patterns

### Wait for Elements
```typescript
// Wait for element to be visible
await this.page.waitForSelector('.element', { state: 'visible' });

// Wait for navigation
await this.page.waitForURL(/expected-url/);

// Wait for network idle
await this.page.waitForLoadState('networkidle');
```

### Handle Dynamic Content
```typescript
// Wait for element count
await expect(this.page.locator('.item')).toHaveCount(6);

// Wait for text content
await expect(element).toHaveText(/expected/);

// Retry with timeout
await expect(async () => {
  const count = await this.getItemCount();
  expect(count).toBeGreaterThan(0);
}).toPass({ timeout: 5000 });
```

### Data Extraction
```typescript
// Get all text from elements
async getAllProductNames(): Promise<string[]> {
  return await this.selectors.productName().allTextContents();
}

// Get attribute
const href = await element.getAttribute('href');

// Get input value
const value = await element.inputValue();
```

## 🐛 Debugging

### Visual Debugging
```bash
# Run with browser visible
npm test -- --world-parameters '{"headless":false}'

# Slow motion
npm test -- --world-parameters '{"slowMo":1000}'
```

### Playwright Inspector
```bash
# Enable debug mode
PWDEBUG=1 npm test
```

### Console Logging
```typescript
// In step definitions
console.log('Current URL:', await this.page!.url());
console.log('Element text:', await element.textContent());
```

### Screenshots
```typescript
// Take screenshot at any point
await this.page!.screenshot({ path: 'debug-screenshot.png' });
```

## 🔄 Specboot Workflow Integration

### 1. Enrich User Story (`/enrich-us`)
Refine a Jira story with clear acceptance criteria before implementation.

### 2. Propose (`/propose`)
Generate proposal artifacts including:
- Test scenarios (Gherkin)
- Step definition outlines
- Page Object requirements

### 3. Apply (`/apply`)
Implement the proposed changes:
- Create feature files
- Implement step definitions
- Create/update Page Objects

### 4. Verify (`/verify`)
Run tests and validate implementation:
```bash
npm test -- --tags "@new-feature"
```

### 5. Code Review (`/adversarial-review`)
Independent review of:
- Code quality
- Test coverage
- Best practices compliance

### 6. Archive & Commit (`/archive` + `/commit`)
Archive completed work and create PR.

## 📊 Jira Integration

### Create Stories Programmatically
```bash
# Run Jira story creation script
npm run jira:create-sprint1
```

### Story Format
```markdown
## User Story
As a [role]
I want [action]
So that [benefit]

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## Technical Notes
- Page Objects needed
- Special considerations
```

## ⚠️ Common Issues

### Issue: Element Not Found
**Solution**: Check selector, wait for element, verify page loaded

### Issue: Flaky Tests
**Solution**: Add explicit waits, avoid timing-based assertions

### Issue: Test Data Pollution
**Solution**: Use hooks to reset state, isolate test data

### Issue: Slow Tests
**Solution**: Parallelize, mock APIs where possible, optimize selectors

---

**Related**: [Base Standards](./base-standards.md) | [Testing Standards](./testing-standards.md)
