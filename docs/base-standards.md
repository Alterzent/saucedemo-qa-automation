# QA Automation Base Standards

> **Single Source of Truth** for all QA Automation development in this project.

## 🎯 Project Overview

**Project**: SauceDemo E2E Automation Framework
**Tech Stack**: Playwright + Cucumber + TypeScript
**Architecture**: Page Object Model (POM) with BDD
**Target Application**: https://www.saucedemo.com

## 📋 Core Principles

### 1. Test-Driven Development (TDD)

1. Write failing test scenarios first (Gherkin)
2. Implement step definitions
3. Create/update Page Objects as needed
4. Run and verify tests pass
5. Refactor for clarity and maintainability

### 2. Page Object Model (POM)

- **One page = One class**
- All selectors private, exposed through methods
- No test logic in Page Objects
- Page Objects return data or other Page Objects
- Use TypeScript interfaces for data structures

### 3. Behavior-Driven Development (BDD)

- Write scenarios in Gherkin (Given-When-Then)
- Scenarios must be readable by non-technical stakeholders
- One feature file per application module
- Use scenario outlines for data-driven tests
- Tag scenarios appropriately (@smoke, @regression, @sprint-X)

### 4. Type Safety

- 100% TypeScript - no `any` types allowed
- Use interfaces for all data structures
- Explicit return types on all methods
- Strict null checks enabled

### 5. Code Quality

- **DRY**: Don't Repeat Yourself
- **KISS**: Keep It Simple, Stupid
- **Single Responsibility**: One class/function = one purpose
- Clear, descriptive naming (English only)
- Maximum 20 lines per method
- Maximum 200 lines per file

## 🏗️ Project Structure

```
.
├── docs/                    # Standards and specifications
│   ├── base-standards.md    # This file (single source of truth)
│   ├── testing-standards.md # Testing patterns and practices
│   └── automation-guide.md  # Step-by-step automation guide
├── ai-specs/
│   ├── agents/              # AI agent definitions
│   └── skills/              # Reusable workflow skills
├── src/
│   ├── config/              # Environment and test configuration
│   │   └── environment.ts
│   ├── pages/               # Page Object Model classes
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutPage.ts
│   │   └── index.ts
│   ├── features/            # Gherkin feature files
│   │   ├── login.feature
│   │   ├── inventory.feature
│   │   ├── cart.feature
│   │   └── checkout.feature
│   ├── step-definitions/    # Cucumber step implementations
│   │   ├── login.steps.ts
│   │   ├── inventory.steps.ts
│   │   ├── cart.steps.ts
│   │   └── checkout.steps.ts
│   └── support/             # Cucumber hooks and world
│       ├── world.ts
│       └── hooks.ts
├── scripts/                 # Utility scripts
│   └── jira-sprint1-stories.ts
├── reports/                 # Test execution reports
├── AGENTS.md               # Generic agent configuration
├── CLAUDE.md               # Claude-specific configuration
├── cucumber.js             # Cucumber configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## 🏷️ Tagging Strategy

| Tag | Purpose | When to Use |
|-----|---------|-------------|
| `@smoke` | Critical path tests | Must pass before any release |
| `@regression` | Full test suite | Complete validation |
| `@sprint-X` | Sprint-specific tests | Sprint scope filtering |
| `@wip` | Work in progress | Skip during CI runs |
| `@skip` | Temporarily disabled | Known issues |
| `@critical` | Business-critical | High priority tests |
| `@positive` | Happy path | Expected success scenarios |
| `@negative` | Error handling | Expected failure scenarios |

## 📝 Naming Conventions

### Files
- Feature files: `kebab-case.feature`
- Page Objects: `PascalCase.ts`
- Step definitions: `kebab-case.steps.ts`
- Support files: `kebab-case.ts`

### Code
- Classes: `PascalCase`
- Methods: `camelCase`
- Variables: `camelCase`
- Constants: `SCREAMING_SNAKE_CASE`
- Interfaces: `IPascalCase` or `PascalCase`

### Test Artifacts
- Scenario names: Descriptive sentence case
- Step definitions: Match Gherkin exactly
- Data-test attributes: `data-test="kebab-case"`

## 🔧 Environment Configuration

```typescript
// Required environment variables (.env)
JIRA_BASE_URL=https://your-jira-instance.atlassian.net
JIRA_EMAIL=your-email@example.com
JIRA_API_TOKEN=your-api-token
JIRA_PROJECT_KEY=SDQA
BASE_URL=https://www.saucedemo.com
TEST_USERNAME=standard_user
TEST_PASSWORD=secret_sauce
```

## 📊 Test Data Management

### Test Users (SauceDemo)
| Username | Description | Use Case |
|----------|-------------|----------|
| standard_user | Normal user | Happy path tests |
| locked_out_user | Blocked user | Access denied tests |
| problem_user | Buggy behavior | Error handling tests |
| performance_glitch_user | Slow responses | Performance tests |
| error_user | Random errors | Resilience tests |
| visual_user | Visual bugs | Visual regression |

### Products
| Product | Price | 
|---------|-------|
| Sauce Labs Backpack | $29.99 |
| Sauce Labs Bike Light | $9.99 |
| Sauce Labs Bolt T-Shirt | $15.99 |
| Sauce Labs Fleece Jacket | $49.99 |
| Sauce Labs Onesie | $7.99 |
| Test.allTheThings() T-Shirt | $15.99 |

## 🔗 Related Standards

- [Testing Standards](./testing-standards.md)
- [Automation Guide](./automation-guide.md)
- [QA Agent](../ai-specs/agents/qa-automation-agent.md)

---

**Version**: 1.0.0
**Last Updated**: 2026-05-25
**Maintainer**: QA Automation Team
