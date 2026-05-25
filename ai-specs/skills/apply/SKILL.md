# Skill: Apply Implementation

> Implement proposed test artifacts into the codebase.

## Trigger

- Command: `/apply [STORY-ID]`
- When: Proposal artifacts are ready for implementation

## Purpose

Implement all proposed artifacts:
- Create/update feature files
- Implement step definitions
- Create/update Page Objects
- Update support files as needed

## Process

### Step 1: Review Proposal

1. Load the proposal artifacts for the story
2. Identify files to create/modify
3. Check for conflicts with existing code

### Step 2: Create Feature File

```bash
# Location: src/features/[module].feature
```

Implementation rules:
- Follow Gherkin syntax exactly
- Include all required tags
- Add Background for common setup
- Order scenarios: smoke → positive → negative → edge cases

### Step 3: Implement Step Definitions

```bash
# Location: src/step-definitions/[module].steps.ts
```

Implementation rules:
- Import from `@cucumber/cucumber`
- Use `ICustomWorld` type for `this`
- Use Page Objects for all interactions
- No direct `page` manipulation in steps
- Add descriptive comments

### Step 4: Create/Update Page Objects

```bash
# Location: src/pages/[PageName].ts
```

Implementation rules:
- Extend `BasePage`
- Private selectors using functions
- Public methods for actions
- Return types on all methods
- JSDoc comments for complex methods

### Step 5: Update Support Files

If new Page Object created:
1. Export from `src/pages/index.ts`
2. Add to `ICustomWorld` interface
3. Initialize in `world.ts`

### Step 6: Verify Implementation

```bash
# Run specific tests
npm test -- --tags "@[module]"

# Run in non-headless for debugging
npm test -- --tags "@[module]" --world-parameters '{"headless":false}'
```

## Output

For each file created/modified:

```markdown
## ✅ Applied Changes

### Created Files
1. `src/features/[module].feature` - [X] scenarios
2. `src/step-definitions/[module].steps.ts` - [X] step definitions

### Modified Files
1. `src/pages/index.ts` - Added export
2. `src/support/world.ts` - Added page object

### Test Verification
\`\`\`
✓ [X] scenarios passed
✓ [X] steps executed
\`\`\`

### Next Steps
- [ ] Run full regression
- [ ] Review code quality
- [ ] Update documentation
```

## Quality Checks

Before completing:
- [ ] All files follow naming conventions
- [ ] TypeScript compiles without errors
- [ ] Tests run successfully
- [ ] No console.log left in code
- [ ] Imports are clean and organized
