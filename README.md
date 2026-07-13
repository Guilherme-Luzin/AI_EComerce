# E-Commerce Project

Next.js 16 application built with the App Router for an e-commerce landing page. The project follows a server-component-first approach and organizes the homepage into reusable sections.

## Overview

- Main stack: Next.js 16, React 19, TypeScript, and Tailwind CSS 4
- Interface language: `pt-BR`
- Current implemented route: homepage in `app/page.tsx`
- Current brand/theme: `Nova Era Store`

## Current Features

- Hero section for the main storefront message
- Store benefits section
- Highlighted categories section
- Featured products section
- Social proof section
- Final conversion CTA

## Tech Stack

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Running the Project

### Requirements

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### Production Build

```bash
npm run build
```

### Run Production Build

```bash
npm run start
```

## Available Scripts

- `npm run dev`: starts the local development server on port 3000
- `npm run build`: creates the production build
- `npm run start`: runs the app in production mode
- `npm run lint`: runs lint checks
- `npm run type-check`: runs the TypeScript type checker

## Project Structure

```text
.
|-- actions/
|-- app/
|   |-- globals.css
|   |-- layout.tsx
|   `-- page.tsx
|-- components/
|   `-- home/
|       |-- benefits-section.tsx
|       |-- categories-section.tsx
|       |-- featured-products-section.tsx
|       |-- final-cta-section.tsx
|       |-- hero-section.tsx
|       |-- social-proof-section.tsx
|       |-- index.ts
|       `-- types.ts
|-- lib/
|-- types/
|-- next.config.ts
|-- tailwind.config.ts
`-- package.json
```

## Conventions

- App Router routes live inside `app/`
- Server Components by default
- Add `use client` only when hooks, events, or browser APIs are required
- Reusable components live in `components/`
- Helpers and configuration live in `lib/`
- Shared types live in `types/`
- Do not use explicit `any`
- Use Tailwind CSS for styling

## Development Workflow

After making code changes, run:

```bash
npm run type-check
npm run lint
```

## Suggested Next Steps

- Add internal catalog pages
- Introduce dynamic data with Server Actions
- Add form validation with React Hook Form and Zod
- Configure service clients inside `lib/`

