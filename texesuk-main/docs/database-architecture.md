# Database Architecture

## Overview

The Texesuk database uses PostgreSQL with Prisma ORM. The schema serves as the single source of truth for all database operations.

## Design Principles

- **Normalization**: 3NF unless denormalization has clear performance benefit
- **UUID Primary Keys**: All entities use UUID v4
- **Soft Delete**: `deletedAt` field for entities that need recovery
- **Audit Trail**: `createdAt` and `updatedAt` on all entities
- **Snake Case**: Database columns use snake_case via `@map`
- **Camel Case**: Prisma models use camelCase

## Model Categories

### Core Models
- **User** - Central authentication and profile entity
- **RefreshToken** - JWT token rotation
- **Session** - Active user sessions

### Profile Models
- **Organization** - Companies and teams
- **OrganizerProfile** - Hackathon organizers
- **ClientProfile** - Project clients
- **DeveloperProfile** - Software developers
- **ParticipantProfile** - Hackathon participants

### Hackathon Models
- **Hackathon** - Event definitions
- **HackathonRegistration** - User registrations
- **Assessment** - Evaluations
- **QuestionBank** - Question templates
- **AssessmentQuestion** - Individual questions

### Submission Models
- **Submission** - User submissions
- **SubmissionAnswer** - Individual answers

### Project Models
- **Project** - Client projects
- **ProjectProposal** - Developer proposals
- **ProjectMilestone** - Project phases
- **DeveloperAssignment** - Developer assignments

### Financial Models
- **Payment** - Transaction records
- **Invoice** - Billing documents

### Content Models
- **Certificate** - Issued certificates
- **Tag** - Categorization tags
- **ProjectTag** - Project-tag relationships
- **Skill** - Developer skills
- **DeveloperSkill** - Developer-skill relationships

### System Models
- **Notification** - User notifications
- **NotificationPreference** - Notification settings
- **File** - Uploaded files
- **ActivityLog** - User activity tracking
- **AuditLog** - Compliance audit trail

## Relationships

### One-to-One
- User ↔ OrganizerProfile
- User ↔ ClientProfile
- User ↔ DeveloperProfile
- User ↔ ParticipantProfile
- User ↔ NotificationPreference

### One-to-Many
- User → RefreshToken
- User → Session
- User → Project (owner)
- User → Payment
- User → Certificate
- User → Notification
- User → ActivityLog
- User → AuditLog
- Organization → Hackathon
- Organization → Project
- Hackathon → HackathonRegistration
- Hackathon → Assessment
- Assessment → AssessmentQuestion
- Assessment → Submission
- Submission → SubmissionAnswer
- Project → ProjectProposal
- Project → ProjectMilestone
- Project → DeveloperAssignment
- Project → Payment
- Project → Invoice
- Project → ProjectTag

### Many-to-Many
- DeveloperProfile ↔ Skill (via DeveloperSkill)
- Project ↔ Tag (via ProjectTag)

## Indexes

### Primary Lookups
- `users.email` - Authentication
- `users.role` - Role-based queries
- `users.status` - Account status filtering
- `hackathons.slug` - URL lookups
- `projects.slug` - URL lookups
- `invoices.invoiceNumber` - Invoice lookups

### Foreign Key Indexes
- All foreign key fields are indexed
- Composite indexes for common query patterns

### Query Pattern Indexes
- `hackathons.startDate` - Date range queries
- `hackathons.endDate` - Date range queries
- `payments.status` - Status filtering
- `notifications.read` - Unread notifications
- `submissions.status` - Status filtering

## Migration Workflow

### Creating Migrations
```bash
# Create new migration
pnpm --filter @texesuk/backend exec prisma migrate dev --name <migration_name>

# Apply pending migrations
pnpm --filter @texesuk/backend exec prisma migrate deploy

# Reset database (development only)
pnpm --filter @texesuk/backend exec prisma migrate reset
```

### Schema Changes
1. Edit `prisma/schema.prisma`
2. Run `prisma format`
3. Run `prisma validate`
4. Run `prisma migrate dev --name <description>`
5. Run `prisma generate`

## Naming Conventions

### Models
- PascalCase: `User`, `Hackathon`, `ProjectProposal`

### Fields
- camelCase in Prisma: `firstName`, `createdAt`
- snake_case in DB: `first_name`, `created_at` (via `@map`)

### Enums
- PascalCase: `UserRole`, `HackathonStatus`
- DB: snake_case (via `@@map`)

### Indexes
- `idx_<table>_<columns>` for custom indexes
- Primary keys: `id`
- Foreign keys: `<relation>Id`

## Best Practices

### Do
- Use UUIDs for primary keys
- Add `createdAt` and `updatedAt` to all models
- Use soft delete for important data
- Add indexes for frequently queried fields
- Use enums for fixed sets of values
- Document models with comments

### Don't
- Store sensitive data without encryption
- Use auto-increment IDs
- Skip index creation for foreign keys
- Mix naming conventions
- Create circular dependencies
- Store computed values without justification
