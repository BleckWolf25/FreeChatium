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
└── public/           # Static assets
```
