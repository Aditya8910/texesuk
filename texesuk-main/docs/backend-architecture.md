# Backend Architecture

## Overview

The Texesuk backend follows a modular, layered architecture designed for scalability and maintainability. Each module encapsulates its own controller, service, repository, and types.

## Folder Structure

```
apps/backend/src/
├── app.ts                    # Express application setup
├── index.ts                  # Server entry point
├── common/
│   ├── constants/            # HTTP status codes, app constants
│   ├── errors/               # Custom error classes
│   ├── responses/            # Response builder utility
│   └── types/                # Shared TypeScript types
├── config/
│   └── app.config.ts         # Centralized configuration
├── core/
│   ├── base/                 # Base classes (Controller, Service, Repository)
│   └── middlewares/          # Reusable middleware
├── lib/
│   ├── logger/               # Pino logger configuration
│   ├── env.ts                # Environment validation
│   └── prisma.ts             # Prisma client singleton
└── modules/
    └── health/               # Health check module (blueprint)
        ├── health.controller.ts
        ├── health.service.ts
        ├── health.repository.ts
        ├── health.routes.ts
        ├── health.schema.ts
        ├── health.types.ts
        ├── health.constants.ts
        └── index.ts
```

## Request Lifecycle

```
Client Request
    ↓
Express Middleware Stack
    ↓
├── Helmet (security headers)
├── CORS
├── Compression
├── JSON Parser
├── Request ID
├── Request Logger
    ↓
API Router (/api/v1)
    ↓
Module Router
    ↓
├── Validation Middleware (Zod)
├── Controller
    ↓
Service
    ↓
Repository
    ↓
Prisma Client
    ↓
PostgreSQL
    ↓
Response Builder
    ↓
Client Response
```

## Response Lifecycle

All API responses follow a consistent format:

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {},
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/v1/resource"
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "code": "ERROR_CODE",
    "details": {}
  },
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/v1/resource"
}
```

## Error Lifecycle

```
Error Thrown
    ↓
├── ApplicationError (operational)
│   └── ResponseBuilder.error()
├── Unknown Error
    └── errorHandlerMiddleware()
        └── ResponseBuilder.internalError()
```

## Configuration Flow

```
.env file
    ↓
Zod Validation (lib/env.ts)
    ↓
Typed Environment (Env)
    ↓
App Config (config/app.config.ts)
    ↓
Used by: Express, Logger, Services
```

## Validation Flow

```
Request arrives
    ↓
validateMiddleware({ body, query, params })
    ↓
Zod Schema.parse()
    ↓
├── Valid → Continue to controller
└── Invalid → ValidationError → ResponseBuilder.badRequest()
```

## Module Development Guide

### Creating a New Module

1. Create folder: `src/modules/<module-name>/`
2. Create files following the health module pattern:
   - `<module>.types.ts` - TypeScript interfaces
   - `<module>.constants.ts` - Module constants
   - `<module>.schema.ts` - Zod validation schemas
   - `<module>.repository.ts` - Database operations
   - `<module>.service.ts` - Business logic
   - `<module>.controller.ts` - Request handlers
   - `<module>.routes.ts` - Express routes
   - `index.ts` - Public exports

3. Register routes in `src/modules/index.ts`

### Base Classes

- **BaseController**: Handles request/response lifecycle with error catching
- **BaseService**: Business logic layer with CRUD operations
- **BaseRepository**: Database operations using Prisma

### Example Module Structure

```typescript
// health.controller.ts
import { BaseController } from "../../core/base/base.controller.js";
import { HealthService } from "./health.service.js";
import { ResponseBuilder } from "../../common/responses/index.js";

export class HealthController extends BaseController {
  private readonly service: HealthService;

  constructor() {
    super();
    this.service = new HealthService();
  }

  protected async handleRequest(req, res, next): Promise<void> {
    const result = await this.service.check();
    ResponseBuilder.success(res, result);
  }
}
```

## Coding Standards

### TypeScript
- Strict mode enabled
- Use `type` for imports
- Explicit return types for public methods
- No `any` except for dynamic Prisma model access

### Error Handling
- Use custom error classes from `common/errors/`
- Never throw raw `Error` objects
- Always use `ResponseBuilder` for responses

### Validation
- Use Zod schemas for all inputs
- Validate body, query, and params separately
- Return structured validation errors

### Naming Conventions
- Files: `kebab-case.ts`
- Classes: `PascalCase`
- Functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`

### Imports
- Use `.js` extensions for ESM
- Group: external → internal → relative
- Use barrel exports from `index.ts`
