# Folder Structure

## Root Level

```
texesuk/
├── apps/                    # Application packages
├── packages/                # Shared library packages
├── docs/                    # Project documentation
├── scripts/                 # Utility scripts
├── .github/                 # GitHub configuration
├── package.json             # Root package configuration
├── pnpm-workspace.yaml      # Workspace definition
├── eslint.config.js         # ESLint configuration
├── .prettierrc              # Prettier configuration
├── .prettierignore          # Prettier ignore rules
├── .editorconfig            # Editor configuration
├── .gitignore               # Git ignore rules
├── README.md                # Project overview
├── CONTRIBUTING.md          # Contribution guidelines
├── CODE_OF_CONDUCT.md       # Community standards
└── LICENSE                  # MIT License
```

## Applications (`apps/`)

### Frontend

```
apps/frontend/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   └── ...
├── public/                  # Static assets
├── next.config.ts           # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── postcss.config.mjs       # PostCSS configuration
└── package.json             # Dependencies and scripts
```

### Backend

```
apps/backend/
├── src/
│   ├── index.ts             # Server entry point
│   ├── routes/              # API routes (future)
│   ├── middleware/           # Express middleware (future)
│   └── ...
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Packages (`packages/`)

### shared-config

```
packages/shared-config/
├── src/
│   └── index.ts             # Configuration exports
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
└── README.md                # Package documentation
```

### shared-types

```
packages/shared-types/
├── src/
│   └── index.ts             # Type exports
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
└── README.md                # Package documentation
```

### shared-utils

```
packages/shared-utils/
├── src/
│   └── index.ts             # Utility exports
├── tsconfig.json            # TypeScript configuration
├── package.json             # Dependencies and scripts
└── README.md                # Package documentation
```

## Documentation (`docs/`)

```
docs/
├── architecture.md          # Architecture overview
├── folder-structure.md      # This file
└── coding-standards.md      # Coding standards
```

## Scripts (`scripts/`)

```
scripts/
└── README.md                # Scripts documentation
```

## GitHub (`.github/`)

```
.github/
├── ISSUE_TEMPLATE/
│   ├── bug_report.md        # Bug report template
│   ├── feature_request.md   # Feature request template
│   ├── task.md              # Task template
│   └── question.md          # Question template
├── PULL_REQUEST_TEMPLATE.md # PR template
└── workflows/               # CI/CD workflows (future)
```

## Naming Conventions

- **Directories**: kebab-case (`shared-utils`)
- **Files**: kebab-case (`globals.css`) or camelCase (`postcss.config.mjs`)
- **Components**: PascalCase (`UserProfile.tsx`)
- **Packages**: `@texesuk/<name>` scope
