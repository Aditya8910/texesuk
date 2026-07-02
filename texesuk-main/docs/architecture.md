# Architecture

## Overview

Texesuk follows a monorepo architecture using pnpm workspaces, with a clear separation between applications and shared packages.

## Principles

1. **Separation of Concerns** — Each package has a single responsibility
2. **Shared Code** — Common logic lives in shared packages
3. **Type Safety** — TypeScript strict mode enforced everywhere
4. **Independence** — Apps can be developed and deployed independently
5. **Consistency** — Shared tooling and configuration

## Application Architecture

### Frontend (Next.js)

- App Router for file-based routing
- React 19 for UI components
- Tailwind CSS v4 for styling
- Server Components by default

### Backend (Express)

- RESTful API design
- TypeScript for type safety
- Modular route structure
- Global error handling

## Package Architecture

### Dependency Flow

```
frontend → shared-types, shared-utils, shared-config
backend → shared-types, shared-utils, shared-config
shared-config → (no dependencies)
shared-types → (no dependencies)
shared-utils → (no dependencies)
```

### Package Guidelines

- Shared packages must not depend on apps
- Apps may depend on shared packages
- Shared packages should be framework-agnostic
- Keep shared packages small and focused

## Code Organization

### Application Structure

```
apps/
├── src/
│   ├── app/           # Routes and pages (Next.js)
│   ├── components/    # UI components
│   ├── lib/           # Utilities and helpers
│   ├── hooks/         # Custom React hooks
│   └── types/         # App-specific types
└── public/            # Static assets
```

### Backend Structure

```
apps/backend/
├── src/
│   ├── routes/        # API routes
│   ├── middleware/     # Express middleware
│   ├── controllers/   # Request handlers
│   ├── services/      # Business logic
│   └── types/         # App-specific types
```

## Data Flow

1. Client sends request to frontend
2. Frontend makes API calls to backend
3. Backend processes request
4. Backend returns JSON response
5. Frontend updates UI

## Error Handling

- Global error handler in backend
- Structured error responses
- Client-side error boundaries
- Logging for debugging

## Security Considerations

- Input validation with Zod
- CORS configuration
- Rate limiting
- Authentication (future phase)
- Authorization (future phase)
