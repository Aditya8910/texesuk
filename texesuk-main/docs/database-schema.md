# Database Schema Reference

## Enums

### UserRole
```
ADMIN | ORGANIZER | CLIENT | DEVELOPER | PARTICIPANT
```

### AccountStatus
```
ACTIVE | INACTIVE | SUSPENDED | PENDING
```

### HackathonStatus
```
DRAFT | PUBLISHED | ACTIVE | COMPLETED | CANCELLED
```

### RegistrationStatus
```
PENDING | CONFIRMED | CANCELLED | WAITLISTED
```

### AssessmentType
```
QUIZ | ASSIGNMENT | PROJECT | INTERVIEW
```

### QuestionType
```
MULTIPLE_CHOICE | TRUE_FALSE | SHORT_ANSWER | CODE | FILE_UPLOAD
```

### SubmissionStatus
```
DRAFT | SUBMITTED | GRADED | RETURNED
```

### ProjectStatus
```
PROPOSAL | APPROVED | IN_PROGRESS | REVIEW | COMPLETED | CANCELLED
```

### MilestoneStatus
```
PENDING | IN_PROGRESS | COMPLETED | OVERDUE
```

### PaymentStatus
```
PENDING | COMPLETED | FAILED | REFUNDED | CANCELLED
```

### PaymentMethod
```
CREDIT_CARD | DEBIT_CARD | BANK_TRANSFER | PAYPAL | STRIPE | CRYPTO
```

### InvoiceStatus
```
DRAFT | SENT | PAID | OVERDUE | CANCELLED
```

### NotificationType
```
SYSTEM | HACKATHON | PROJECT | PAYMENT | ASSESSMENT | CERTIFICATE
```

### FileCategory
```
AVATAR | DOCUMENT | SUBMISSION | CERTIFICATE | HACKATHON_ASSET | PROJECT_FILE
```

### ActivityAction
```
CREATED | UPDATED | DELETED | LOGIN | LOGOUT | SUBMITTED | GRADED | APPROVED | REJECTED
```

## Models

### User
| Field | Type | Attributes |
|-------|------|------------|
| id | UUID | PK, default(uuid()) |
| email | String | unique,VarChar(255) |
| passwordHash | String | map("password_hash"),VarChar(255) |
| firstName | String | map("first_name"),VarChar(100) |
| lastName | String | map("last_name"),VarChar(100) |
| phone | String? | VarChar(20) |
| avatar | String? | VarChar(500) |
| role | UserRole | default(PARTICIPANT) |
| status | AccountStatus | default(ACTIVE) |
| emailVerified | Boolean | default(false),map("email_verified") |
| lastLoginAt | DateTime? | map("last_login_at") |
| createdAt | DateTime | default(now()),map("created_at") |
| updatedAt | DateTime | updatedAt,map("updated_at") |
| deletedAt | DateTime? | map("deleted_at") |

**Indexes**: email, role, status, createdAt

### Organization
| Field | Type | Attributes |
|-------|------|------------|
| id | UUID | PK |
| name | String | VarChar(200) |
| slug | String | unique,VarChar(200) |
| description | String? | Text |
| logo | String? | VarChar(500) |
| website | String? | VarChar(500) |
| createdAt | DateTime | default(now()) |
| updatedAt | DateTime | updatedAt |
| deletedAt | DateTime? | map("deleted_at") |

**Indexes**: slug, createdAt

### Hackathon
| Field | Type | Attributes |
|-------|------|------------|
| id | UUID | PK |
| title | String | VarChar(300) |
| slug | String | unique,VarChar(300) |
| description | String | Text |
| rules | String? | Text |
| prizePool | Decimal? | Decimal(12,2) |
| currency | String | default("USD"),VarChar(3) |
| status | HackathonStatus | default(DRAFT) |
| startDate | DateTime | map("start_date") |
| endDate | DateTime | map("end_date") |
| registrationDeadline | DateTime? | map("registration_deadline") |
| maxParticipants | Int? | map("max_participants") |
| organizerId | UUID | FK → OrganizerProfile |
| organizationId | UUID? | FK → Organization |
| createdAt | DateTime | default(now()) |
| updatedAt | DateTime | updatedAt |
| deletedAt | DateTime? | map("deleted_at") |

**Indexes**: slug, status, organizerId, organizationId, startDate, endDate

### Project
| Field | Type | Attributes |
|-------|------|------------|
| id | UUID | PK |
| title | String | VarChar(300) |
| slug | String | unique,VarChar(300) |
| description | String | Text |
| status | ProjectStatus | default(PROPOSAL) |
| budget | Decimal? | Decimal(12,2) |
| currency | String | default("USD"),VarChar(3) |
| startDate | DateTime? | map("start_date") |
| endDate | DateTime? | map("end_date") |
| ownerId | UUID | FK → User |
| clientId | UUID? | FK → ClientProfile |
| organizationId | UUID? | FK → Organization |
| createdAt | DateTime | default(now()) |
| updatedAt | DateTime | updatedAt |
| deletedAt | DateTime? | map("deleted_at") |

**Indexes**: slug, status, ownerId, clientId, organizationId, createdAt

## Migration Commands

```bash
# Format schema
pnpm --filter @texesuk/backend exec prisma format

# Validate schema
pnpm --filter @texesuk/backend exec prisma validate

# Generate client
pnpm --filter @texesuk/backend exec prisma generate

# Create migration
pnpm --filter @texesuk/backend exec prisma migrate dev --name <name>

# Apply migrations
pnpm --filter @texesuk/backend exec prisma migrate deploy

# Reset database
pnpm --filter @texesuk/backend exec prisma migrate reset

# Open Prisma Studio
pnpm --filter @texesuk/backend exec prisma studio
```
