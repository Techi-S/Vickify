# Social Content Management Platform (Local-First Foundation)

A clean, production-grade local-first social media content management platform foundation built with **Next.js (App Router)**, **React**, **TypeScript**, **PostgreSQL**, **Prisma ORM**, **Tailwind CSS**, **Zod**, **Docker Compose**, **ESLint**, and **Prettier**.

---

## 🏗 Project Architecture & Directory Structure

```
.
├── app/                  # Next.js App Router (Layouts, Pages & API endpoints)
│   ├── api/health/       # GET /api/health endpoint
│   ├── globals.css       # Tailwind CSS imports & global styles
│   ├── layout.tsx        # Root HTML layout wrapper
│   └── page.tsx          # Landing page confirming local dev environment
├── components/           # UI components (Header, Status badges, Health card)
├── lib/                  # Infrastructure singletons (Prisma client, Env loader)
├── server/               # Decoupled server logic (Services & Zod Validators)
│   ├── services/         # HealthService business logic
│   └── validators/       # Zod schemas for request/response validation
├── prisma/               # Database ORM schema, seeds & migrations
│   ├── schema.prisma     # Prisma data models (User, ContentItem, SystemHealthLog)
│   └── seed.ts           # Seeding script for local initial data
├── public/               # Static assets & public icons
├── scripts/              # Helper scripts (db connectivity test)
├── types/                # Centralized TypeScript definitions
├── workers/              # Background worker engine boilerplate
├── docker-compose.yml    # Local PostgreSQL service definition
├── .env.example          # Template for environment configuration
├── .gitignore            # Git exclusion definitions
├── tsconfig.json         # Strict TypeScript compiler options
├── .eslintrc.json        # ESLint rules for Next.js & TypeScript
└── .prettierrc           # Code formatting rules
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18.x or v20.x
- **npm**: v9.x or v10.x
- **Docker & Docker Compose** (or a local PostgreSQL instance running on port `5432`)

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Default PostgreSQL Connection String in `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/social_cms?schema=public"
```

### 4. Start Local PostgreSQL Database
Using Docker Compose:
```bash
npm run db:up
```
*Alternatively, bring down the container with `npm run db:down`.*

### 5. Run Database Migrations & Seeds
Generate Prisma Client and apply migrations:
```bash
npx prisma migrate dev --name init
```
*(Optional) Seed initial data:*
```bash
npm run db:seed
```

### 6. Verify Database Connection
Run the standalone database connection test script:
```bash
npx tsx scripts/db-check.ts
```

### 7. Run Application Server
Start Next.js in development mode:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔍 Health Check Endpoint

### `GET /api/health`

The application includes a real-time health check endpoint that tests database connectivity dynamically.

#### Response (Connected):
```json
{
  "status": "ok",
  "database": "connected"
}
```

#### Response (Disconnected / Error):
```json
{
  "status": "ok",
  "database": "disconnected",
  "error": "Error details..."
}
```

---

## 🛠 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts Next.js development server on `http://localhost:3000` |
| `npm run build` | Builds production bundle |
| `npm run lint` | Runs ESLint checks across project files |
| `npm run format` | Formats codebase using Prettier |
| `npm run format:check` | Checks formatting without writing changes |
| `npm run db:up` | Boots local PostgreSQL database container via Docker Compose |
| `npm run db:down` | Stops local PostgreSQL database container |
| `npm run db:migrate` | Runs Prisma database migrations |
| `npm run db:generate` | Re-generates Prisma client artifacts |
| `npm run db:seed` | Seeds database with initial records |
| `npm run db:studio` | Launches Prisma Studio UI for database browsing |

---

## 🔒 Security & Quality Assurance

- **Zero Hardcoded Secrets**: All configuration strings and connection URLs use environment variables (`.env`).
- **No Git Secrets**: `.env` and local databases are listed in `.gitignore`.
- **Strict Typing**: TypeScript `strict: true` and Zod runtime schema validations enforced.
- **Separation of Concerns**: UI components (`app/`, `components/`) rely on decoupled business logic (`server/services/`).
