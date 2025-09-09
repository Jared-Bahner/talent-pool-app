## Talent Pool App

Multi-role SaaS for contractor availability and job assignments.

### Getting Started
1. Install Node 20 and Docker (optional).
2. Copy `.env.example` to `.env` and fill values.
3. Install deps: `npm install`.
4. Start Postgres: `docker compose up -d db` or provide your own DB.
5. Generate Prisma client: `npm run prisma:generate`.
6. Create schema: `npm run prisma:migrate`.
7. Seed sample data: `npm run db:seed`.
8. Dev server: `npm run dev`.

### Environment Variables
- `DATABASE_URL` (required). For Prisma Accelerate use your prisma+postgres URL.
- `DIRECT_URL` (recommended). A direct Postgres connection string for migrations (e.g., `postgresql://user:pass@host:5432/db?schema=public`). If omitted, Prisma falls back to `DATABASE_URL`.
- `NEXTAUTH_SECRET` (required for prod)
- `RESEND_API_KEY` (optional for email; invites will still be created without sending)
- `EMAIL_FROM` (optional, default: `Talent Pool <noreply@example.com>`)

### Invitation & Registration
- Create an invitation via `POST /api/invitations` with `{ email, role }`.
- Invite link points to `/register?token=...` where the user sets a password.

### File Uploads
- Placeholder upload via `/api/upload` and `src/lib/uploads.ts`. Swap with UploadThing/S3 when keys are available.

### Tech Stack
- Next.js 14 (App Router), TypeScript, Tailwind
- Prisma + PostgreSQL
- NextAuth (credentials) with role-based middleware
- React Query, RHF + Zod

### Scripts
- `npm run dev|build|start|lint|type-check|test`
- `npm run prisma:migrate` run dev migrations
- `npm run db:seed` seed sample users/jobs

### CI/CD
GitHub Actions runs typecheck, lint, and tests on PRs.




