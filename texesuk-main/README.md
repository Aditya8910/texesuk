# Texesuk

A unified SaaS platform serving multiple user roles through a single repository.

## Overview

Texesuk is a comprehensive SaaS platform that provides dedicated dashboards for different user roles: public visitors, administrators, organizers, clients, developers, and participants. Built as a monorepo, it ensures consistency and shared code across all modules.

## Architecture

```
texesuk/
├── apps/
│   ├── frontend/          # Next.js application
│   └── backend/           # Express API server
├── packages/
│   ├── shared-config/     # Shared configuration
│   ├── shared-types/      # Shared TypeScript types
│   └── shared-utils/      # Shared utilities
├── docs/                  # Documentation
├── scripts/               # Utility scripts
├── prisma/                # Database schema (in backend)
└── .github/               # GitHub templates and workflows
```

## Technology Stack

| Layer       | Technology           |
|-------------|----------------------|
| Runtime     | Node.js LTS          |
| Frontend    | Next.js, React, TypeScript, Tailwind CSS |
| Backend     | Express, TypeScript  |
| Database    | PostgreSQL, Prisma   |
| Cache       | Redis                |
| Validation  | Zod                  |
| Formatter   | Prettier             |
| Linting     | ESLint (Flat Config) |
| Testing     | Vitest               |
| Package Mgr | pnpm Workspaces      |
| Container   | Docker, Docker Compose |

## Infrastructure Overview

### Docker Services

| Service       | Port  | Description                    |
|---------------|-------|--------------------------------|
| PostgreSQL    | 5432  | Primary database               |
| Redis         | 6379  | Cache and session store        |
| pgAdmin       | 5050  | Database administration UI     |
| RedisInsight  | 5540  | Redis visualization tool       |

### Database Access

- **Host**: localhost
- **Port**: 5432
- **Database**: texesuk_dev
- **User**: texesuk
- **Password**: texesuk_dev

### pgAdmin Login

- **URL**: http://localhost:5050
- **Email**: admin@texesuk.dev
- **Password**: admin

### RedisInsight

- **URL**: http://localhost:5540

## Development Setup

### Prerequisites

- Node.js >= 20.0.0
- pnpm >= 9.0.0
- Docker and Docker Compose

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd texesuk

# Install dependencies
pnpm install

# Copy environment files
cp .env.example .env
cp apps/frontend/.env.example apps/frontend/.env
cp apps/backend/.env.example apps/backend/.env

# Start Docker services
pnpm docker:up

# Generate Prisma client
pnpm db:generate

# Push database schema
pnpm db:push

# Start all applications
pnpm dev
```

### Running the Applications

```bash
# Start all applications in parallel
pnpm dev

# Start only the frontend
pnpm dev:frontend

# Start only the backend
pnpm dev:backend
```

### Available Scripts

| Script         | Description                              |
|----------------|------------------------------------------|
| `pnpm dev`     | Start all apps in development mode       |
| `pnpm build`   | Build all applications and packages      |
| `pnpm lint`    | Run ESLint across all workspaces         |
| `pnpm format`  | Format code with Prettier                |
| `pnpm typecheck` | Run TypeScript type checking           |
| `pnpm clean`   | Remove all build outputs and node_modules |
| `pnpm verify`  | Run lint, typecheck, and build           |

### Docker Commands

| Script           | Description                        |
|------------------|------------------------------------|
| `pnpm docker:up`     | Start all Docker services     |
| `pnpm docker:down`   | Stop all Docker services     |
| `pnpm docker:restart`| Restart all Docker services  |
| `pnpm docker:logs`   | View Docker service logs     |
| `pnpm docker:ps`     | List running containers      |
| `pnpm docker:clean`  | Stop and remove all volumes  |

### Database Commands

| Script           | Description                        |
|------------------|------------------------------------|
| `pnpm db:generate` | Generate Prisma client          |
| `pnpm db:push`     | Push schema to database         |
| `pnpm db:studio`   | Open Prisma Studio              |
| `pnpm db:reset`    | Reset database                   |

## Database Architecture

The database uses PostgreSQL with Prisma ORM. See [Database Architecture](docs/database-architecture.md) for details.

### Models Overview

| Category | Models |
|----------|--------|
| Core | User, RefreshToken, Session |
| Profiles | Organization, OrganizerProfile, ClientProfile, DeveloperProfile, ParticipantProfile |
| Hackathon | Hackathon, HackathonRegistration, Assessment, QuestionBank, AssessmentQuestion |
| Submission | Submission, SubmissionAnswer |
| Project | Project, ProjectProposal, ProjectMilestone, DeveloperAssignment |
| Financial | Payment, Invoice |
| Content | Certificate, Tag, ProjectTag, Skill, DeveloperSkill |
| System | Notification, NotificationPreference, File, ActivityLog, AuditLog |

### Schema Commands

```bash
# Format schema
pnpm --filter @texesuk/backend exec prisma format

# Validate schema
pnpm --filter @texesuk/backend exec prisma validate

# Generate migration
pnpm --filter @texesuk/backend exec prisma migrate dev --name <name>
```

## Health Check

The backend exposes a health check endpoint at `GET /health`:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 3600,
  "environment": "development",
  "version": "0.1.0",
  "services": {
    "database": { "status": "connected", "latency": 5 },
    "redis": { "status": "not_configured", "latency": 0 }
  }
}
```

## Branch Strategy

- `main` — Production-ready code
- `develop` — Integration branch for features
- `feature/*` — New features
- `fix/*` — Bug fixes
- `chore/*` — Maintenance tasks

## Contribution Process

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## Coding Conventions

- TypeScript strict mode enabled
- Prettier for formatting (2 spaces, double quotes, semicolons)
- ESLint flat config with TypeScript rules
- Conventional Commits for commit messages

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
