## Project Configuration

- **Language**: TypeScript
- **Package Manager**: pnpm
- **Add-ons**: prettier, eslint, vitest, playwright, tailwindcss, sveltekit-adapter
- **Path alias**: `@/*` → `./src/*` (configured in both `vite.config.ts` and `tsconfig.json`); `#lib/*` is also available via SvelteKit
- **Env validation**: shared Zod schema in `src/lib/server/env.schema.ts`, reused by `src/env.ts` (SvelteKit explicit env) and `vite.config.ts` (`validateDevEnv` plugin for `pnpm run dev`); `src/hooks.server.ts` imports `src/lib/server/config.ts` so runtime fails fast if `APP_ENV` or `API_URL` is missing/invalid (`pnpm run build` succeeds without env vars)
- **Outer-level architecture**: `src/routes/(public)/terms/[slug]/`, `(auth)/login/`, `(admin)/{agreements,acceptances,audit,organizations,users}/`, `api/`, `src/lib/{api,components,auth/permissions.ts,server/auth/}` (placeholder shells only)
- **Docker**: `Dockerfile` (`node build`, port `3000`) and `compose.yaml` (`env_file: .env.docker`, host port `${WEB_PORT:-5173}:3000`)

---

# Project memory

## Project

- Terms and Conditions service, MVP only
- NestJS API, SvelteKit web app, PostgreSQL with Drizzle

## Current step

- Delivery step 1 complete: SvelteKit 3 / Svelte 5 setup, env config & startup validation, outer-level folder structure, `@` path alias, Dockerfile, Compose (`5173:3000`)
- Next: wait for backend Delivery step 2/3 before wiring real API calls, auth cookies, and screens

## Working agreement

- Follow the delivery steps in order
- Demo after each step before starting the next
- Share the database schema and API endpoint list before building screens

## Waiting for confirmation

- Archive: Super Admin and Legal Administrator only
- Read-only Auditor cannot record acceptances
- Acceptance API for this system's authenticated users only, by tenant and role
