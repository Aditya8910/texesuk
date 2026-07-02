# Development Environment

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Developer Machine                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────────────┐  │
│  │   Frontend   │    │   Backend    │    │    Docker Services   │  │
│  │  (Next.js)   │    │  (Express)   │    │                      │  │
│  │  Port: 3000  │◄──►│  Port: 4000  │◄──►│  ┌────────────────┐  │  │
│  └──────────────┘    └──────────────┘    │  │   PostgreSQL   │  │  │
│                                          │  │   Port: 5432   │  │  │
│                                          │  └────────────────┘  │  │
│                                          │  ┌────────────────┐  │  │
│                                          │  │     Redis      │  │  │
│                                          │  │   Port: 6379   │  │  │
│                                          │  └────────────────┘  │  │
│                                          │  ┌────────────────┐  │  │
│                                          │  │    pgAdmin     │  │  │
│                                          │  │   Port: 5050   │  │  │
│                                          │  └────────────────┘  │  │
│                                          │  ┌────────────────┐  │  │
│                                          │  │  RedisInsight  │  │  │
│                                          │  │   Port: 5540   │  │  │
│                                          │  └────────────────┘  │  │
│                                          └──────────────────────┘  │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

## Service Dependencies

```
Frontend ──► Backend ──► PostgreSQL
                      ──► Redis
pgAdmin ──────────► PostgreSQL
RedisInsight ─────► Redis
```

## Startup Sequence

1. **Docker Services** (`pnpm docker:up`)
   - PostgreSQL starts and becomes healthy
   - Redis starts and becomes healthy
   - pgAdmin starts (depends on PostgreSQL)
   - RedisInsight starts (depends on Redis)

2. **Database Setup** (one-time)
   - `pnpm db:generate` — Generate Prisma client
   - `pnpm db:push` — Push schema to database

3. **Applications** (`pnpm dev`)
   - Backend starts on port 4000
   - Frontend starts on port 3000

## Development Workflow

### Daily Startup

```bash
# 1. Start infrastructure
pnpm docker:up

# 2. Start applications
pnpm dev
```

### Daily Shutdown

```bash
# 1. Stop applications (Ctrl+C in terminal)

# 2. Stop infrastructure (optional - keeps data)
pnpm docker:down
```

### Full Reset

```bash
# Stop everything and remove data
pnpm docker:clean

# Restart
pnpm docker:up
pnpm db:push
pnpm dev
```

## Database Workflow

### Schema Changes

```bash
# 1. Edit prisma/schema.prisma

# 2. Push changes to database
pnpm db:push

# 3. Regenerate client
pnpm db:generate
```

### Using Prisma Studio

```bash
# Open visual database browser
pnpm db:studio
```

### Reset Database

```bash
# Warning: This deletes all data
pnpm db:reset
```

## Redis Workflow

### Connecting to Redis

```bash
# Using Redis CLI
redis-cli -h localhost -p 6379

# Using RedisInsight (Web UI)
# Open http://localhost:5540
```

### Common Commands

```bash
PING                    # Test connection
KEYS *                  # List all keys
GET <key>               # Get value
SET <key> <value>       # Set value
DEL <key>               # Delete key
FLUSHDB                 # Clear current database
```

## Troubleshooting

### Port Already in Use

```bash
# Find process using the port
netstat -ano | findstr :5432

# Kill the process (Windows)
taskkill /PID <PID> /F

# Kill the process (macOS/Linux)
kill -9 <PID>
```

### Database Connection Refused

1. Check if PostgreSQL is running: `pnpm docker:ps`
2. Check logs: `pnpm docker:logs postgres`
3. Restart: `pnpm docker:restart postgres`

### Prisma Client Out of Sync

```bash
# Regenerate client
pnpm db:generate

# If still issues, push schema
pnpm db:push
```

### Docker Services Not Starting

1. Check Docker Desktop is running
2. Check logs: `pnpm docker:logs`
3. Clean and restart: `pnpm docker:clean && pnpm docker:up`

### Environment Variables Missing

```bash
# Check environment files exist
pnpm env:check

# Copy from examples
cp .env.example .env
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env
```

### Build Errors

```bash
# Clean everything
pnpm clean
pnpm docker:clean

# Reinstall
pnpm install
pnpm docker:up
pnpm db:generate
pnpm dev
```

## Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `ECONNREFUSED` | Database/Redis not running | `pnpm docker:up` |
| `P1001` | Cannot reach database | Check PostgreSQL container health |
| `ENOENT` | Missing environment file | Copy `.env.example` to `.env` |
| `Port already in use` | Another process using port | Kill process or change port |
| `Prisma client not generated` | Client not built | Run `pnpm db:generate` |
