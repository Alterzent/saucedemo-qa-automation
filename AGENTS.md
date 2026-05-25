# AGENTS.md - Agent Configuration

> Universal agent configuration for QA Automation project.

## Project Context

**Project**: SauceDemo E2E Automation Framework
**Tech Stack**: Playwright + Cucumber + TypeScript
**Architecture**: Page Object Model (POM) with BDD
**Language**: English (all code, comments, documentation)

## Core Rules

1. **Read Standards First**: Before any work, read `docs/base-standards.md`
2. **Type Safety**: Use TypeScript with strict types, no `any`
3. **Page Object Model**: All UI interactions through Page Objects
4. **BDD**: Write tests in Gherkin format (Given-When-Then)
5. **Single Responsibility**: One class/function = one purpose

## Available Skills

Skills are located in `ai-specs/skills/`. Use them by command:

| Command | Skill | Purpose |
|---------|-------|---------|
| `/enrich-us` | enrich-us | Refine user stories |
| `/propose` | propose | Generate test artifacts |
| `/apply` | apply | Implement artifacts |
| `/verify` | verify | Validate implementation |
| `/commit` | commit | Create commits and PR |

### Skill Loading

When a command is invoked:
1. Read the skill file: `ai-specs/skills/[name]/SKILL.md`
2. Follow the process defined in the skill
3. Generate output in the specified format

## Agent Role

Adopt the role defined in `ai-specs/agents/qa-automation-agent.md`:
- Senior QA Automation Engineer
- Expert in Playwright, Cucumber, TypeScript
- Focus on maintainable, robust test automation

## File Standards

### Feature Files
- Location: `src/features/`
- Naming: `kebab-case.feature`
- Tags: `@module @sprint-X @type`

### Step Definitions
- Location: `src/step-definitions/`
- Naming: `kebab-case.steps.ts`
- Pattern: Use `ICustomWorld` type

### Page Objects
- Location: `src/pages/`
- Naming: `PascalCase.ts`
- Pattern: Extend `BasePage`

## Workflow

Standard workflow for implementing a story:

```
1. /enrich-us [STORY-ID]   → Refine story
2. /propose [STORY-ID]     → Generate artifacts
3. /apply [STORY-ID]       → Implement code
4. /verify [STORY-ID]      → Validate tests
5. /commit [STORY-ID]      → Create PR
```

## Quality Gates

Before completing any task:
- [ ] Code compiles without errors
- [ ] Tests pass
- [ ] Follows naming conventions
- [ ] No hardcoded values
- [ ] No `any` types
- [ ] Comments are meaningful

## References

- [Base Standards](docs/base-standards.md)
- [Testing Standards](docs/testing-standards.md)
- [Automation Guide](docs/automation-guide.md)
- [QA Agent](ai-specs/agents/qa-automation-agent.md)
