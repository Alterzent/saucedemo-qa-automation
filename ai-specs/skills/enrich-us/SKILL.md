# Skill: Enrich User Story

> Transform vague user stories into implementation-ready test specifications.

## Trigger

- Command: `/enrich-us [STORY-ID or description]`
- When: User needs help refining a test story or requirement

## Purpose

Analyze and enhance a user story or requirement into a clear, actionable test specification with:
- Detailed acceptance criteria
- Test scenarios coverage
- Edge cases identification
- Technical requirements

## Process

### Step 1: Analyze Input

Read the provided story (from Jira or description) and identify:
- User role
- Desired action
- Expected benefit
- Current acceptance criteria (if any)

### Step 2: Identify Test Scenarios

For each acceptance criterion, determine:
- **Happy Path**: Normal successful flow
- **Negative Cases**: Error handling, validation failures
- **Edge Cases**: Boundary conditions, limits
- **Cross-functional**: Related impacts

### Step 3: Generate Refined Story

Output a structured story with:

```markdown
## 📋 User Story: [STORY-ID]

**As a** [specific user type]
**I want to** [clear action]
**So that** [measurable benefit]

## ✅ Acceptance Criteria

### AC-1: [Criterion Title]
- Given [precondition]
- When [action]
- Then [expected result]

### AC-2: [Criterion Title]
...

## 🧪 Test Scenarios

### Positive Scenarios
1. [Scenario description]
2. [Scenario description]

### Negative Scenarios
1. [Error case]
2. [Validation failure]

### Edge Cases
1. [Boundary condition]
2. [Limit testing]

## 📊 Test Data Requirements

| Data | Values | Purpose |
|------|--------|---------|
| [field] | [values] | [usage] |

## 🔧 Technical Notes

- Page Objects needed: [list]
- Special selectors: [list]
- Dependencies: [list]

## 🏷️ Suggested Tags

@[module] @[sprint] @[type]
```

## Example

### Input
> "Test the login page"

### Output
```markdown
## 📋 User Story: AUTH-001

**As a** registered user
**I want to** log into the SauceDemo application
**So that** I can access the product catalog

## ✅ Acceptance Criteria

### AC-1: Successful Login
- Given I am on the login page
- When I enter valid credentials (standard_user / secret_sauce)
- Then I should be redirected to the inventory page
- And I should see the Products heading

### AC-2: Invalid Credentials
- Given I am on the login page
- When I enter invalid credentials
- Then I should see an error message
- And I should remain on the login page

### AC-3: Empty Fields Validation
- Given I am on the login page
- When I click login with empty username
- Then I should see "Username is required" error
- When I click login with empty password
- Then I should see "Password is required" error

### AC-4: Locked User
- Given I am on the login page
- When I login as locked_out_user
- Then I should see "locked out" error message

## 🧪 Test Scenarios

### Positive Scenarios
1. Login with standard_user - verify access granted
2. Login and verify user session persists

### Negative Scenarios
1. Login with wrong password - verify error
2. Login with non-existent user - verify error
3. Login with locked_out_user - verify blocked

### Edge Cases
1. Login after previous failed attempts
2. Login with special characters in password
3. Multiple rapid login attempts

## 📊 Test Data Requirements

| User Type | Username | Password | Expected |
|-----------|----------|----------|----------|
| Standard | standard_user | secret_sauce | Success |
| Locked | locked_out_user | secret_sauce | Blocked |
| Invalid | invalid_user | wrong_pass | Error |

## 🔧 Technical Notes

- Page Objects: LoginPage, InventoryPage
- Key selectors: [data-test="username"], [data-test="password"], [data-test="login-button"]
- Error container: [data-test="error"]

## 🏷️ Suggested Tags

@authentication @sprint-1 @smoke @critical
```

## Validation

The refined story should:
- [ ] Have clear, testable acceptance criteria
- [ ] Cover positive and negative scenarios
- [ ] Identify edge cases
- [ ] Specify test data requirements
- [ ] Include technical implementation notes
- [ ] Have appropriate tags
