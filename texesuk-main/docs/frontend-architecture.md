# Frontend Architecture

## Overview

The Texesuk frontend follows a modular, scalable architecture using Next.js App Router with route groups for role-based dashboards.

## Folder Structure

```
apps/frontend/src/
├── app/
│   ├── (public)/          # Public pages (landing, about)
│   ├── (auth)/            # Authentication pages (login, register)
│   ├── (admin)/           # Admin dashboard
│   ├── (organizer)/       # Organizer dashboard
│   ├── (client)/          # Client dashboard
│   ├── (developer)/       # Developer dashboard
│   ├── (participant)/     # Participant dashboard
│   ├── layout.tsx         # Root layout
│   ├── providers.tsx      # Global providers
│   ├── loading.tsx        # Global loading state
│   ├── error.tsx          # Global error boundary
│   └── not-found.tsx      # 404 page
├── components/
│   ├── ui/                # Reusable UI primitives
│   ├── layout/            # Layout components
│   └── shared/            # Shared components
├── features/              # Feature modules
├── hooks/                 # Custom React hooks
├── lib/
│   ├── api/               # Typed API client
│   ├── query/             # TanStack Query config
│   └── env/               # Environment validation
├── types/                 # TypeScript types
└── styles/                # Global styles
```

## Route Groups

Route groups organize pages by user role without affecting URLs:

- `(public)` - Public pages accessible to everyone
- `(auth)` - Authentication pages with centered layout
- `(admin)` - Admin dashboard with sidebar
- `(organizer)` - Organizer dashboard
- `(client)` - Client dashboard
- `(developer)` - Developer dashboard
- `(participant)` - Participant dashboard

## Providers

Global providers wrap the application:

- `QueryClientProvider` - TanStack Query for data fetching
- Additional providers can be added here

## API Client

Typed API client with:

- Base URL from environment
- Request/response types
- Error handling
- Methods: `get`, `post`, `put`, `patch`, `delete`

```typescript
import { api } from "@/lib/api";

const response = await api.get<DataType>("/endpoint");
```

## TanStack Query

Configured with:

- Stale time: 60 seconds
- GC time: 5 minutes
- Retry: 1 attempt
- No refetch on window focus

```typescript
import { useQuery } from "@tanstack/react-query";

const { data, isLoading } = useQuery({
  queryKey: ["key"],
  queryFn: () => api.get("/endpoint"),
});
```

## Environment Validation

Zod-validated environment variables:

- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NODE_ENV` - Environment mode

## UI Components

Reusable primitives:

- `Button` - Button with variants and sizes
- `Input` - Form input with label and error
- `Card` - Card container with header/content/footer
- `Modal` - Dialog modal
- `Dialog` - Confirmation dialog
- `Badge` - Status badge
- `Spinner` - Loading spinner
- `EmptyState` - Empty state placeholder
- `ErrorState` - Error state with retry

## Component Usage

```tsx
import { Button, Card, CardHeader, CardContent } from "@/components/ui";

<Card>
  <CardHeader>
    <h2>Title</h2>
  </CardHeader>
  <CardContent>
    <p>Content</p>
    <Button variant="primary">Action</Button>
  </CardContent>
</Card>
```

## Coding Standards

### TypeScript
- Strict mode enabled
- Use `type` for imports
- No `any` types

### Components
- Functional components only
- Props interfaces for each component
- Default exports for pages
- Named exports for components

### Imports
- Use `@/` path alias
- Group: external → internal → relative
- No `.js` extensions (Next.js compatibility)

### Styling
- Tailwind CSS utility classes
- Responsive design
- Consistent spacing

## Adding New Pages

1. Create page in appropriate route group:
   ```tsx
   // app/(admin)/dashboard/page.tsx
   export default function DashboardPage() {
     return <div>Dashboard</div>;
   }
   ```

2. Add layout if needed:
   ```tsx
   // app/(admin)/dashboard/layout.tsx
   export default function DashboardLayout({ children }) {
     return <div>{children}</div>;
   }
   ```

## Adding New Components

1. Create component in `components/ui/`:
   ```tsx
   // components/ui/my-component.tsx
   interface MyComponentProps {
     title: string;
   }

   export function MyComponent({ title }: MyComponentProps) {
     return <div>{title}</div>;
   }
   ```

2. Export from index:
   ```tsx
   // components/ui/index.ts
   export { MyComponent } from "./my-component";
   ```
