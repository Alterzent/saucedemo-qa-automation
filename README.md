# SauceDemo QA Automation Framework

[![Playwright](https://img.shields.io/badge/Playwright-1.40.0-45ba4b?logo=playwright&logoColor=white)](https://playwright.dev/)
[![Cucumber](https://img.shields.io/badge/Cucumber-10.0.0-23D96C?logo=cucumber&logoColor=white)](https://cucumber.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **Enterprise-grade E2E Test Automation Framework** built with Playwright + Cucumber BDD + TypeScript + Specboot Methodology

<p align="center">
  <img src="https://drive.google.com/uc?export=view&id=1Bu8hysVBlpBZgH3SVgRh3knHS7W4X5ud" alt="Specboot Workflow" width="600"/>
</p>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Specboot Workflow](#-specboot-workflow)
- [Test Coverage](#-test-coverage)
- [Configuration](#-configuration)
- [Writing Tests](#-writing-tests)
- [Documentation](#-documentation)
- [Jira Integration](#-jira-integration)
- [Contributing](#-contributing)

---

## 🎯 Overview

This repository contains a **comprehensive E2E test automation framework** for [SauceDemo](https://www.saucedemo.com), an e-commerce demo application used for testing purposes.

### Key Highlights

| Aspect | Implementation |
|--------|---------------|
| **Framework** | Playwright + Cucumber BDD |
| **Language** | TypeScript with strict typing |
| **Pattern** | Page Object Model (POM) |
| **Methodology** | Specboot AI-assisted development |
| **Integration** | Jira for test management |
| **Reporting** | HTML + JSON reports |

### Target Application

**SauceDemo** ([www.saucedemo.com](https://www.saucedemo.com)) is a web application that includes:
- User authentication with multiple user types
- Product catalog with sorting capabilities
- Shopping cart functionality
- Complete checkout flow

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎭 **Playwright** | Fast, reliable cross-browser testing with auto-wait |
| 🥒 **Cucumber BDD** | Human-readable Gherkin scenarios for stakeholder collaboration |
| 📘 **TypeScript** | Full type safety with strict mode, no `any` types allowed |
| 📄 **Page Objects** | Clean separation of concerns, easy maintenance |
| 🤖 **AI Skills** | Specboot workflow automation with 5 specialized skills |
| 📊 **Rich Reports** | HTML reports with screenshots on failure |
| 🔗 **Jira Integration** | Automated story creation and sprint management |
| 🏷️ **Smart Tagging** | Organized test execution with @smoke, @sprint-X, @module tags |

## 🏗️ Project Structure

```
saucedemo-qa-automation/
│
├── 📚 docs/                           # Standards (Single Source of Truth)
│   ├── base-standards.md              # Core development rules
│   ├── testing-standards.md           # Testing guidelines
│   └── automation-guide.md            # Step-by-step guide
│
├── 🤖 ai-specs/                       # AI Agent Configurations
│   ├── agents/                        # Agent role definitions
│   │   └── qa-automation-agent.md     # QA Engineer persona
│   └── skills/                        # Workflow skills
│       ├── enrich-us/                 # User story enrichment
│       ├── propose/                   # Artifact generation
│       ├── apply/                     # Code implementation
│       ├── verify/                    # Test validation
│       └── commit/                    # Git workflow
│
├── 🧪 src/
│   ├── config/                        # Environment configuration
│   │   └── environment.ts
│   ├── pages/                         # Page Object Classes
│   │   ├── BasePage.ts                # Common methods
│   │   ├── LoginPage.ts               # Authentication
│   │   ├── InventoryPage.ts           # Product catalog
│   │   ├── CartPage.ts                # Shopping cart
│   │   └── CheckoutPage.ts            # Checkout flow
│   ├── features/                      # Gherkin Feature Files
│   │   ├── login.feature
│   │   ├── inventory.feature
│   │   ├── cart.feature
│   │   └── checkout.feature
│   ├── step-definitions/              # Step Implementations
│   └── support/                       # Hooks and World
│
├── 📜 scripts/                        # Jira & Utility Scripts
├── 📊 reports/                        # Test Reports
│
├── AGENTS.md                          # Generic agent config
├── CLAUDE.md                          # Claude config
└── codex.md                           # Copilot config
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher

### Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Create environment file
cp .env.example .env
# Edit .env with your credentials
```

### Running Tests

```bash
# Run all tests
npm test

# Run smoke tests
npm run test:smoke

# Run Sprint 1 tests
npm run test:sprint1

# Run with visible browser
npm run test:headed

# Run in parallel
npm run test:parallel
```

## 📊 Test Coverage

### Sprint 1 - Foundation

| Epic | Key | Stories | Status |
|------|-----|---------|--------|
| Authentication | SDQA-185 | 6 | ✅ Ready |
| Product Catalog | SDQA-186 | 5 | ✅ Ready |
| Shopping Cart | SDQA-187 | 5 | ✅ Ready |
| Checkout Process | SDQA-188 | 6 | ✅ Ready |
| Navigation | SDQA-189 | 3 | ✅ Ready |

**Total: 25 Stories | 6 Epics**

### Test Users

| Username | Purpose | Behavior |
|----------|---------|----------|
| `standard_user` | Happy path | Normal user flow |
| `locked_out_user` | Access denied | Cannot login |
| `problem_user` | Bug testing | UI glitches |
| `performance_glitch_user` | Performance | Slow responses |
| `error_user` | Error handling | Random errors |
| `visual_user` | Visual regression | Visual bugs |

> **Password for all users:** `secret_sauce`

### Test Products

| Product | Price | ID |
|---------|-------|-----|
| Sauce Labs Backpack | $29.99 | backpack |
| Sauce Labs Bike Light | $9.99 | bike-light |
| Sauce Labs Bolt T-Shirt | $15.99 | bolt-t-shirt |
| Sauce Labs Fleece Jacket | $49.99 | fleece-jacket |
| Sauce Labs Onesie | $7.99 | onesie |
| Test.allTheThings() T-Shirt | $15.99 | t-shirt-red |

---

## 🔄 Specboot Workflow

This project follows the Specboot spec-driven development methodology:

```
User Story → /enrich-us → Refined Story → /propose → Artifacts
                                                      ↓
Feature Ready ← /verify ← Implementation ← /apply ←──┘
     ↓
  /commit → PR → Feature Published
```

### Available Skills

| Command | Purpose |
|---------|---------|
| `/enrich-us [STORY]` | Refine user story with acceptance criteria |
| `/propose [STORY]` | Generate test artifacts |
| `/apply [STORY]` | Implement proposed code |
| `/verify [STORY]` | Validate implementation |
| `/commit [STORY]` | Create conventional commits |

## 🔧 Configuration

### Environment Variables

```env
# Jira Integration
JIRA_BASE_URL=https://your-instance.atlassian.net
JIRA_EMAIL=your-email@example.com
JIRA_API_TOKEN=your-api-token
JIRA_PROJECT_KEY=SDQA

# Test Configuration
BASE_URL=https://www.saucedemo.com
TEST_USERNAME=standard_user
TEST_PASSWORD=secret_sauce
```

### Cucumber Configuration

Edit `cucumber.js` to customize:
- Test paths
- Report formats
- Tag expressions
- Parallel execution

## 📝 Writing Tests

### Feature File

```gherkin
@sprint-1 @authentication
Feature: User Login
  As a user
  I want to log into the application
  So that I can access the product catalog

  @smoke @critical
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I login with "standard_user" and "secret_sauce"
    Then I should see the inventory page
```

### Step Definition

```typescript
Given('I am on the login page', async function(this: ICustomWorld) {
  await this.loginPage!.goto();
});

When('I login with {string} and {string}', 
  async function(this: ICustomWorld, username: string, password: string) {
    await this.loginPage!.login(username, password);
});
```

### Page Object

```typescript
export class LoginPage extends BasePage {
  private readonly selectors = {
    usernameInput: () => this.page.locator('[data-test="username"]'),
    passwordInput: () => this.page.locator('[data-test="password"]'),
    loginButton: () => this.page.locator('[data-test="login-button"]')
  };

  async login(username: string, password: string): Promise<void> {
    await this.fillInput(this.selectors.usernameInput(), username);
    await this.fillInput(this.selectors.passwordInput(), password);
    await this.clickElement(this.selectors.loginButton());
  }
}
```

## 📚 Documentation

- [Base Standards](docs/base-standards.md) - Core development rules
- [Testing Standards](docs/testing-standards.md) - Testing patterns
- [Automation Guide](docs/automation-guide.md) - Step-by-step guide

---

## 🔗 Jira Integration

This project includes scripts for Jira automation:

### Available Scripts

```bash
# Create Sprint 1 stories in Jira
npx ts-node scripts/jira-sprint1-stories.ts

# Assign stories to current sprint and user
npx ts-node scripts/jira-assign-sprint.ts

# List all project issues
npx ts-node scripts/jira-list-all.ts
```

### Jira Project Structure

```
SDQA Project
├── SDQA-185: EPIC-01 - Authentication & Access Control
│   ├── SDQA-191: AUTH-001 - Successful login test
│   ├── SDQA-192: AUTH-002 - Locked out user test
│   └── ... (6 stories)
├── SDQA-186: EPIC-02 - Product Catalog Management
│   └── ... (5 stories)
├── SDQA-187: EPIC-03 - Shopping Cart Functionality
│   └── ... (5 stories)
├── SDQA-188: EPIC-04 - Checkout Process
│   └── ... (6 stories)
└── SDQA-189: EPIC-05 - Navigation & UX
    └── ... (3 stories)
```

---

## 🤝 Contributing

### Before You Start

1. Read `docs/base-standards.md` - Single Source of Truth
2. Understand the Specboot workflow
3. Check existing Jira stories for work items

### Development Workflow

```bash
# 1. Create feature branch
git checkout -b feature/SDQA-XXX-description

# 2. Use Specboot skills for development
/enrich-us SDQA-XXX    # Refine story
/propose SDQA-XXX      # Generate artifacts
/apply SDQA-XXX        # Implement
/verify SDQA-XXX       # Validate

# 3. Commit with conventional commits
git commit -m "feat(auth): add login validation tests SDQA-XXX"

# 4. Push and create PR
git push origin feature/SDQA-XXX
```

### Commit Convention

| Type | Description |
|------|-------------|
| `feat` | New feature or test |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `refactor` | Code refactoring |
| `test` | Adding or modifying tests |
| `chore` | Maintenance tasks |

### Quality Checklist

- [ ] Code compiles without errors (`npm run build`)
- [ ] All tests pass (`npm test`)
- [ ] No `any` types in TypeScript
- [ ] Page Objects used for all UI interactions
- [ ] Gherkin scenarios are clear and concise
- [ ] Documentation updated if needed

---

## 📄 License

MIT License - See [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgements

- [Specboot](https://github.com/LIDR-academy/lidr-specboot) - AI-assisted development methodology
- [Playwright](https://playwright.dev/) - Browser automation framework
- [Cucumber](https://cucumber.io/) - BDD framework
- [SauceDemo](https://www.saucedemo.com/) - Test application

---

<p align="center">
  <strong>Made with ❤️ and 🤖 using Specboot methodology</strong><br>
  <sub>Built by <a href="https://github.com/AlterZent">AlterZent</a></sub>
</p>
