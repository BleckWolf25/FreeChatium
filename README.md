# FreeChatium

Multi-model AI chat platform built with modern web technologies.

## Tech Stack

- **Frontend**: Next.js 16 (App Router)
- **Styling**: TailwindCSS v4
- **Language**: TypeScript
- **Database**: Neon (Serverless PostgreSQL)
- **ORM**: Prisma
- **State Management**: React hooks
- **Data Fetching**: SWR
- **Animations**: react-spring
- **Utilities**: clsx
- **Deployment**: Vercel

## Getting Started

1. Install dependencies:

```bash
pnpm install
```

2. Set up environment variables:

```bash
cp .env.example .env
```

3. Configure your Neon database URL in `.env`

4. Run Prisma migrations:

```bash
pnpm prisma migrate dev
```

5. Start the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available Scripts

### Development

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm build:analyze` - Build with bundle analyzer
- `pnpm start` - Start production server

### Code Quality

- `pnpm lint` - Run ESLint
- `pnpm lint:fix` - Fix ESLint issues
- `pnpm type-check` - Run TypeScript type checking

### Testing

- `pnpm test` - Run tests in watch mode
- `pnpm test:ui` - Run tests with UI
- `pnpm test:coverage` - Generate coverage report

### Database

- `pnpm db:push` - Push schema changes to database
- `pnpm db:studio` - Open Prisma Studio
- `pnpm db:migrate` - Create and run migrations
- `pnpm db:reset` - Reset database (deletes all data)
- `pnpm db:generate` - Generate Prisma Client

### Dependencies

- `pnpm deps:check` - Check for outdated dependencies
- `pnpm deps:update` - Update dependencies interactively

## Git Hooks

This project uses Husky for Git hooks:

- **pre-commit**: Runs lint-staged (ESLint, Prettier, type-check on staged files)
- **pre-push**: Runs full type-check and test suite

Hooks are automatically installed after `pnpm install`.

## Project Structure

```zsh
├── app/              # Next.js App Router
│   ├── api/          # API routes
│   ├── components/   # React components
│   ├── hooks/        # Custom React hooks
│   ├── lib/          # Utility functions
│   ├── types/        # TypeScript types
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Home page
├── database/
│   └── schema.prisma # Prisma schema
├── .vscode/          # VS Code workspace settings
├── .husky/           # Git hooks
└── public/           # Static assets
```

## VS Code Setup

Recommended extensions will be suggested automatically. Install them for the best development experience:

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Prisma
- Vitest Explorer

## Automated Dependency Updates

This project uses Renovate for automated dependency updates. PRs are created weekly on Mondays with minor/patch updates auto-merged.
