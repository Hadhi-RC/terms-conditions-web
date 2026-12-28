- Read MEMORY.md before starting any task.
- At the end of a task, suggest updates to MEMORY.md and wait for my approval.

## Current State
- Delivery step 1 completed (setup, env validation, outer-level architecture, Dockerfile, Compose).
- Env validation: shared Zod schema in `src/lib/server/env.schema.ts`, reused by `src/env.ts` and `vite.config.ts` (`validateDevEnv()` fails fast in `pnpm run dev`); `src/hooks.server.ts` imports `src/lib/server/config.ts` so `node build` fails fast on empty/invalid `APP_ENV` or `API_URL`.
- Path alias: `@/*` → `./src/*` in `vite.config.ts` and `tsconfig.json`.
- Folder skeleton scaffolded per `docs/solution.md` (placeholder files only; `pnpm run check` and `pnpm run build` pass with 0 errors/warnings).
- Docker Compose: `env_file: .env.docker`, port `${WEB_PORT:-5173}:3000` (no conflict with backend `5432` / `3000`).
- README updated to describe the SvelteKit web app.
