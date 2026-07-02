# Contributing to Texesuk

Thank you for your interest in contributing to Texesuk! This document provides guidelines and information for contributors.

## Branch Naming

Use the following conventions:

- `feature/<ticket-id>-<short-description>` — New features
- `fix/<ticket-id>-<short-description>` — Bug fixes
- `chore/<description>` — Maintenance tasks
- `docs/<description>` — Documentation updates

Examples:
- `feature/123-add-user-profile`
- `fix/456-fix-login-error`
- `chore/update-dependencies`
- `docs/add-api-documentation`

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types

- `feat` — New feature
- `fix` — Bug fix
- `docs` — Documentation changes
- `style` — Code style changes (formatting, no logic change)
- `refactor` — Code refactoring
- `test` — Adding or updating tests
- `chore` — Maintenance tasks
- `perf` — Performance improvements

### Scopes

- `frontend` — Frontend application
- `backend` — Backend application
- `shared` — Shared packages
- `repo` — Repository-level changes

### Examples

```
feat(frontend): add user profile page
fix(backend): resolve authentication timeout
docs: update README with setup instructions
chore(repo): update dependencies
```

## Pull Request Workflow

1. Create a feature branch from `develop`
2. Make your changes
3. Ensure all checks pass:
   ```bash
   pnpm verify
   ```
4. Push your branch and create a PR
5. Fill out the PR template completely
6. Request review from at least one team member
7. Address review feedback
8. Merge after approval

## Review Process

- All PRs require at least 1 approval
- Reviewers should check:
  - Code quality and readability
  - TypeScript types correctness
  - No security vulnerabilities
  - Tests included for new features
  - Documentation updated if needed
- Use conventional comments for feedback

## Merge Requirements

- All CI checks must pass
- At least 1 approval from a maintainer
- No unresolved conversations
- Branch must be up to date with `develop`
- Squash merge for feature branches

## Development Standards

### Code Style

- Use TypeScript strict mode
- Follow the existing code patterns
- Write self-documenting code
- Keep functions small and focused
- Add types for all public APIs

### Testing

- Write tests for new features
- Maintain test coverage
- Use descriptive test names
- Test edge cases and error paths

### Documentation

- Update README for new features
- Add JSDoc for public APIs
- Include examples in documentation
- Keep documentation current

## Communication

- Use GitHub Issues for bug reports and feature requests
- Use Pull Requests for code review
- Tag relevant team members in discussions
- Provide clear context in all communications

## Getting Help

- Check existing documentation
- Search GitHub Issues
- Ask in the team channel
- Reach out to maintainers
