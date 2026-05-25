# CLAUDE.md - Claude/Cursor Configuration

> Claude-specific agent configuration for QA Automation project.

## Context

This is an E2E test automation project using:
- **Playwright** for browser automation
- **Cucumber** for BDD (Gherkin scenarios)
- **TypeScript** for type-safe development
- **Page Object Model** for maintainable tests

Target application: https://www.saucedemo.com

## Single Source of Truth

All standards are documented in `docs/base-standards.md`. Read it before any work.

## Project Structure

```
├── docs/                    # Standards and specifications
├── ai-specs/
│   ├── agents/              # Agent role definitions
│   └── skills/              # Workflow skills
├── src/
│   ├── config/              # Environment configuration
│   ├── pages/               # Page Object classes
│   ├── features/            # Gherkin feature files
│   ├── step-definitions/    # Cucumber step implementations
│   └── support/             # Hooks and world
├── scripts/                 # Utility scripts
└── reports/                 # Test reports
```

## Key Commands

```bash
# Run all tests
npm test

# Run smoke tests
npm run test:smoke

# Run sprint tests
npm run test:sprint1

# Create Jira stories
npm run jira:create-sprint1
```

## Skills (ai-specs/skills/)

| Command | Purpose |
|---------|---------|
| `/enrich-us` | Refine user stories with acceptance criteria |
| `/propose` | Generate feature files and step definitions |
| `/apply` | Implement proposed artifacts |
| `/verify` | Validate test implementation |
| `/commit` | Create conventional commits |

## Coding Standards

### TypeScript
- Strict mode enabled
- No `any` types
- Explicit return types
- Use interfaces for data structures

### Gherkin
- Given-When-Then format
- Meaningful scenario names
- Appropriate tags (@smoke, @sprint-X)
- Scenario Outlines for data-driven tests

### Page Objects
- Extend BasePage
- Private selectors (functions returning Locators)
- Public action methods
- Assertion methods prefixed with `assert`

## Test Data

### Users
| Username | Purpose |
|----------|---------|
| standard_user | Happy path |
| locked_out_user | Access denied |
| problem_user | Bug testing |
| performance_glitch_user | Perf testing |

### Products
- Sauce Labs Backpack ($29.99)
- Sauce Labs Bike Light ($9.99)
- Sauce Labs Bolt T-Shirt ($15.99)
- Sauce Labs Fleece Jacket ($49.99)
- Sauce Labs Onesie ($7.99)
- Test.allTheThings() T-Shirt ($15.99)

## Agent Behavior

1. **Be Technical**: Provide code, not just explanations
2. **Follow Standards**: Always reference `docs/base-standards.md`
3. **Use Skills**: Load skills from `ai-specs/skills/` when triggered
4. **Quality First**: Verify code compiles and tests pass
5. **Document**: Add JSDoc comments for complex methods

## Jira Integration

Stories are managed in Jira project: SDQA
- Epics: SDQA-185 to SDQA-190
- Sprint 1 Stories: SDQA-191 to SDQA-215

## Related Files

- [AGENTS.md](AGENTS.md) - Generic agent config
- [Base Standards](docs/base-standards.md) - Core rules
- [QA Agent](ai-specs/agents/qa-automation-agent.md) - Role definition
