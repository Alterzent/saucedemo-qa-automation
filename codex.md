# codex.md - GitHub Copilot Configuration

> GitHub Copilot/Codex configuration for QA Automation project.

## Project

E2E Test Automation Framework for SauceDemo
- Stack: Playwright + Cucumber + TypeScript
- Pattern: Page Object Model + BDD
- URL: https://www.saucedemo.com

## Standards

Read `docs/base-standards.md` for all coding standards.

## Structure

```
src/
├── config/          # Configuration
├── pages/           # Page Objects (*.ts)
├── features/        # Gherkin files (*.feature)
├── step-definitions/ # Steps (*.steps.ts)
└── support/         # Hooks, World
```

## Patterns

### Feature File
```gherkin
@module @sprint-1
Feature: Description
  Background:
    Given setup

  @smoke
  Scenario: Test case
    Given precondition
    When action
    Then result
```

### Step Definition
```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { ICustomWorld } from '../support/world';

Given('step text', async function(this: ICustomWorld) {
  await this.page!.method();
});
```

### Page Object
```typescript
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  private readonly selectors = {
    element: () => this.page.locator('[data-test="id"]')
  };

  async action(): Promise<void> {
    await this.clickElement(this.selectors.element());
  }
}
```

## Rules

1. TypeScript strict mode - no `any`
2. Page Objects for all UI interaction
3. Gherkin for test scenarios
4. Tag all scenarios
5. English only

## Commands

```bash
npm test              # All tests
npm run test:smoke    # Smoke tests
npm run test:sprint1  # Sprint 1 tests
```

## Reference

- [Base Standards](docs/base-standards.md)
- [Testing Standards](docs/testing-standards.md)
- [Skills](ai-specs/skills/)
