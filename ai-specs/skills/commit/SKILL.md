# Skill: Commit and PR

> Create focused commits and prepare for Pull Request.

## Trigger

- Command: `/commit [STORY-ID]`
- When: Verification passed and ready to commit

## Purpose

Create clean, focused commits following conventional commit format and prepare PR description.

## Process

### Step 1: Review Changes

List all modified files:

```bash
git status
git diff --stat
```

Group changes by type:
- Feature files
- Step definitions
- Page Objects
- Support files
- Configuration

### Step 2: Create Commits

#### Commit Format
```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

#### Types
| Type | Purpose |
|------|---------|
| `feat` | New feature/test |
| `fix` | Bug fix |
| `refactor` | Code refactoring |
| `test` | Adding/modifying tests |
| `docs` | Documentation |
| `chore` | Maintenance |

#### Example Commits

```bash
# Feature file
git add src/features/login.feature
git commit -m "feat(auth): add login feature scenarios

- Add successful login scenario
- Add invalid credentials scenarios
- Add locked user scenario

SDQA-191"

# Step definitions
git add src/step-definitions/login.steps.ts
git commit -m "feat(auth): implement login step definitions

- Implement login steps using LoginPage
- Add error message assertions

SDQA-191"

# Page Object
git add src/pages/LoginPage.ts
git commit -m "feat(pages): add LoginPage methods

- Add login() method
- Add error handling methods
- Add assertion helpers

SDQA-191"
```

### Step 3: Verify Commits

```bash
# Review commit history
git log --oneline -5

# Ensure no unwanted files
git status
```

### Step 4: Prepare PR Description

```markdown
## 📝 Pull Request: [STORY-ID] - [Title]

### Summary
Brief description of what this PR adds/changes.

### Changes
- ✅ Added login feature scenarios
- ✅ Implemented step definitions
- ✅ Created/updated LoginPage

### Test Results
```
✅ X scenarios passed
✅ X steps executed
⏱️ Execution time: Xs
```

### Acceptance Criteria
- [x] AC-1: [Description]
- [x] AC-2: [Description]
- [x] AC-3: [Description]

### Screenshots/Evidence
[If applicable]

### Checklist
- [ ] Tests pass locally
- [ ] Code follows project standards
- [ ] No console.log statements
- [ ] Documentation updated

### Related
- Jira: [STORY-ID]
- Docs: [Link if applicable]
```

## Output

```markdown
## 📦 Commit Summary for [STORY-ID]

### Commits Created
1. `feat(auth): add login feature scenarios` - [hash]
2. `feat(auth): implement login step definitions` - [hash]
3. `feat(pages): add LoginPage methods` - [hash]

### Files Changed
- src/features/login.feature (new)
- src/step-definitions/login.steps.ts (new)
- src/pages/LoginPage.ts (modified)

### PR Ready
Branch: `feature/SDQA-191-login-tests`

### Next Steps
1. Push branch: `git push origin feature/SDQA-191-login-tests`
2. Create PR with prepared description
3. Request review
```

## Best Practices

- One logical change per commit
- Clear, descriptive commit messages
- Reference story ID in commits
- Keep PR focused on single story
- Include test evidence
