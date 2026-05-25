# Skill: Propose Test Artifacts

> Generate complete test artifacts from a refined user story.

## Trigger

- Command: `/propose [STORY-ID]`
- When: User has a refined story ready for implementation

## Purpose

Create all necessary test artifacts:
- Feature file (Gherkin)
- Step definitions outline
- Page Object requirements
- Test data specification

## Process

### Step 1: Read Context

1. Load the refined user story
2. Read `docs/base-standards.md` for conventions
3. Review existing Page Objects in `src/pages/`
4. Check existing step definitions for reuse

### Step 2: Generate Feature File

```gherkin
@[module] @[sprint]
Feature: [Feature Name]
  As a [user type]
  I want to [action]
  So that [benefit]

  Background:
    Given [common setup]

  @smoke @critical
  Scenario: [Happy path scenario]
    Given [precondition]
    When [action]
    Then [expected result]

  @negative
  Scenario: [Error scenario]
    Given [precondition]
    When [error-causing action]
    Then [error handling]
```

### Step 3: Generate Step Definitions Outline

```typescript
// src/step-definitions/[module].steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { ICustomWorld } from '../support/world';
import { expect } from '@playwright/test';

// === Given Steps ===

Given('[precondition description]', async function(this: ICustomWorld) {
  // TODO: Implement using Page Object
});

// === When Steps ===

When('[action description]', async function(this: ICustomWorld) {
  // TODO: Implement using Page Object
});

// === Then Steps ===

Then('[expected result description]', async function(this: ICustomWorld) {
  // TODO: Implement assertion
});
```

### Step 4: Identify Page Object Requirements

List required Page Objects:
- Existing: [PageName] - methods needed: [list]
- New: [PageName] - selectors and methods needed

### Step 5: Define Test Data

```typescript
// Test data requirements
const testData = {
  users: {
    valid: { username: 'standard_user', password: 'secret_sauce' },
    invalid: { username: 'invalid_user', password: 'wrong_pass' }
  },
  products: [
    { name: 'Sauce Labs Backpack', price: '$29.99' }
  ]
};
```

## Output Structure

```markdown
## 📦 Proposal Artifacts for [STORY-ID]

### 1. Feature File
\`\`\`gherkin
[Generated feature file content]
\`\`\`

**Save to**: `src/features/[module].feature`

### 2. Step Definitions
\`\`\`typescript
[Generated step definitions outline]
\`\`\`

**Save to**: `src/step-definitions/[module].steps.ts`

### 3. Page Object Updates

#### Existing Page: [PageName]
New methods needed:
- `methodName(): Promise<void>` - [description]

#### New Page: [PageName]
\`\`\`typescript
[Page Object structure]
\`\`\`

**Save to**: `src/pages/[PageName].ts`

### 4. Test Data
\`\`\`typescript
[Test data specification]
\`\`\`

### 5. Implementation Tasks

- [ ] Create/update feature file
- [ ] Implement step definitions
- [ ] Create/update Page Objects
- [ ] Update world.ts if new pages
- [ ] Run and verify tests

### 6. Estimated Effort

| Task | Estimate |
|------|----------|
| Feature file | [time] |
| Step definitions | [time] |
| Page Objects | [time] |
| Testing/debugging | [time] |
| **Total** | **[time]** |
```

## Validation

Before presenting proposal:
- [ ] Feature file follows Gherkin standards
- [ ] All scenarios have appropriate tags
- [ ] Step definitions are reusable
- [ ] Page Objects follow POM pattern
- [ ] Test data is parameterized
- [ ] No duplication with existing code
