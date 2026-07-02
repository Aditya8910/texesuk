# Coding Standards

## TypeScript

### Strict Mode

TypeScript strict mode is enabled across all packages:

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

### Type Definitions

- Use `interface` for object shapes
- Use `type` for unions, intersections, and aliases
- Export types that are used across packages
- Avoid `any` type — use `unknown` if type is truly unknown

### Naming Conventions

- **Variables**: `camelCase` — `userName`, `isValid`
- **Functions**: `camelCase` — `getUserById`, `formatDate`
- **Types/Interfaces**: `PascalCase` — `UserProfile`, `ApiResponse`
- **Constants**: `UPPER_SNAKE_CASE` — `MAX_RETRIES`, `API_TIMEOUT`
- **Files**: `kebab-case.ts` — `user-profile.ts`
- **Components**: `PascalCase.tsx` — `UserProfile.tsx`

## Code Style

### Formatting (Prettier)

- 2 spaces indentation
- Double quotes for strings
- Semicolons at line ends
- 100 character line width
- Trailing commas in ES5

### Linting (ESLint)

- TypeScript ESLint recommended rules
- Unused variables warning (prefix with `_` to ignore)
- No explicit `any` warning

## Components

### React Components

- Use functional components only
- Use TypeScript for props interface
- Destructure props in function signature
- Keep components small and focused

```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

export function Button({ label, onClick, variant = "primary" }: ButtonProps) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}
```

## Imports

### Order

1. External packages (`react`, `next`, `express`)
2. Shared packages (`@texesuk/*`)
3. Internal modules (`./`, `../`)
4. Types (`import type`)

### Style

- Use `import type` for type-only imports
- Avoid barrel imports for large modules
- Use path aliases (`@/*`)

## Error Handling

### Backend

```typescript
// Global error handler middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: "Internal server error" });
});
```

### Frontend

- Use error boundaries for component errors
- Handle loading states
- Provide user-friendly error messages

## Testing

### Unit Tests

- Test one thing per test case
- Use descriptive test names
- Follow AAA pattern: Arrange, Act, Assert
- Mock external dependencies

### Test File Location

- Co-locate test files with source files
- Use `.test.ts` or `.spec.ts` suffix
- Use `.test.tsx` or `.spec.tsx` for component tests

## Documentation

### Code Comments

- Explain WHY, not WHAT
- Document complex algorithms
- Add JSDoc for public APIs
- Keep comments up to date

### README Updates

- Update README when adding features
- Include usage examples
- Document configuration options
