# Terms and Conditions Web App

SvelteKit web application for managing legal agreements, viewing public agreement pages, and reviewing acceptance records and audit logs.

## Stack

SvelteKit 3, Svelte 5, TypeScript, Tailwind CSS v4, Zod, Vitest, Playwright, Docker

## Setup

1. `pnpm install`
2. Copy `.env.example` to `.env` and fill in valid values:
   - `APP_ENV` (`local`, `dev`, or `uat`)
   - `API_URL` (valid `http://` or `https://` URL of the Terms API)
3. `pnpm run dev`

The app fails fast at startup (in both `pnpm run dev` and `node build`) if `APP_ENV` or `API_URL` is missing or invalid. `pnpm run build` succeeds without env values set.

## Docker

1. Create `.env.docker` with `APP_ENV`, `API_URL`, `PORT=3000`, and `HOST=0.0.0.0`
2. `docker compose up --build` (serves on `http://localhost:5173` by default; override with `WEB_PORT`)

## Checks

- `pnpm run build`
- `pnpm run lint`
- `pnpm run test`

## Docs

See `docs/solution.md` for scope and design.
