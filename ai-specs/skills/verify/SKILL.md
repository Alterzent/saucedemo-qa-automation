# Skill: Verify Implementation

> Validate implemented tests against acceptance criteria.

## Trigger

- Command: `/verify [STORY-ID]`
- When: Implementation is complete and ready for validation

## Purpose

Comprehensive verification of:
- Test execution results
- Code quality compliance
- Acceptance criteria coverage
- Best practices adherence

## Process

### Step 1: Run Tests

Execute all tests for the story:

```bash
# Run story-specific tests
npm test -- --tags "@[story-tag]"

# Generate report
npm test -- --tags "@[story-tag]" --format json:reports/verify-report.json
```

### Step 2: Verify Acceptance Criteria

For each acceptance criterion:
- [ ] Has corresponding test scenario
- [ ] Test scenario passes
- [ ] Assertions are meaningful

### Step 3: Code Quality Review

#### Feature Files
- [ ] Follows Gherkin best practices
- [ ] Scenarios are independent
- [ ] Background is minimal
- [ ] Tags are appropriate

#### Step Definitions
- [ ] Uses Page Objects (no direct page access)
- [ ] Proper TypeScript types
- [ ] Reusable steps where possible
- [ ] Clear error messages

#### Page Objects
- [ ] Single Responsibility
- [ ] Private selectors
- [ ] Descriptive method names
- [ ] No test logic

### Step 4: Coverage Analysis

```markdown
## Coverage Report

| Criterion | Scenario | Status |
|-----------|----------|--------|
| AC-1 | [scenario name] | ✅ Pass |
| AC-2 | [scenario name] | ✅ Pass |
| AC-3 | [scenario name] | ⚠️ Partial |

### Gaps Identified
- [Any missing coverage]
```

### Step 5: Performance Check

- Test execution time reasonable
- No excessive waits
- Efficient selectors

## Output

```markdown
## 🔍 Verification Report for [STORY-ID]

### Test Execution
| Metric | Value |
|--------|-------|
| Total Scenarios | X |
| Passed | X |
| Failed | X |
| Execution Time | Xs |

### Acceptance Criteria Coverage
| Criterion | Status | Notes |
|-----------|--------|-------|
| AC-1 | ✅ Covered | - |
| AC-2 | ✅ Covered | - |
| AC-3 | ⚠️ Partial | [reason] |

### Code Quality
| Check | Status |
|-------|--------|
| Gherkin standards | ✅ |
| TypeScript types | ✅ |
| Page Object usage | ✅ |
| No hardcoded data | ✅ |

### Issues Found
1. [Issue description and fix suggestion]
2. [Issue description and fix suggestion]

### Recommendations
- [Improvement suggestion]
- [Improvement suggestion]

### Verdict
**[PASS/NEEDS WORK]**

[Summary of verification results]
```

## Decision Criteria

### PASS if:
- All acceptance criteria covered
- All tests passing
- Code follows standards
- No critical issues

### NEEDS WORK if:
- Missing coverage
- Failing tests
- Code quality issues
- Performance concerns
