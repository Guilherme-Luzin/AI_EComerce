# Project: [Projeto E-Commerce]

## Tech Stack
- Next.js 16 (App Router), React 19, TypeScript
- TailwindCSS 4, shadcn/ui
- React Hook Form + Zod (validação)
- Server Component First

## Commands
- `npm run dev` — local server (port 3000)
- `npm run build` — production build

## Architecture
- App Router: routes in `app/`, group by `(grupo)/`
- Default Server Components — just add `'use client'` when use hooks/event/browser APIs
- Mutations by Server Actions in `actions/` — NEVER call DB direct in Client Components
- `components/ui/` — reusable primitives (shadcn)
- `components/` — feature components
- `lib/` — helpers, clients (supabase, stripe), configurations
- `types/` — global types and shared Zod schemas

## Code Style
- NEVER use `any` explicit — use `unknown` + type guard
- Imports: ES modules (import/export), no require()
- Tailwind only — no CSS inline, no styled-components
- new tokens design go in `tailwind.config.ts` before use
- Archives name: kebab-case. Componentes: PascalCase

## Environment Variables
- `NEXT_PUBLIC_*` Just for secure values in client
- Secrets (DB, API keys) just in Server Actions or Route Handlers
- Copy `.env.example` for `.env.local` when cloning

## Workflow
- ALWAYS run `npm run type-check && npm run lint` after a series of changes
- Execute one test per time, no all suit: `npm run test -- NomeDoArquivo`
- Branch naming: `feat/`, `fix/`, `chore/` + description in kebab-case
- Commits in english, imperative: "add OAuth callback handler"

## Common Gotchas
- `revalidatePath()` e `revalidateTag()` just work in Server Actions/Route Handlers
- Middleware in `middleware.ts` at the root — not inside `app/`
- Supabase client no server: use `createServerClient` (cookies). At the client: `createBrowserClient`
- External images require an authorized domain. `next.config.ts` (remotePatterns)

## Tips
YOU SHOULD NEVER insert comments on code