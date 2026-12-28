import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { serverEnvSchema } from './src/lib/server/env.schema.js';

function validateDevEnv() {
	return {
		name: 'validate-dev-env',
		apply: 'serve' as const,
		configResolved(config: { mode: string; root: string }) {
			const env = { ...loadEnv(config.mode, config.root, ''), ...process.env };
			const result = serverEnvSchema.safeParse({
				APP_ENV: env.APP_ENV || undefined,
				API_URL: env.API_URL || undefined
			});
			if (!result.success) {
				const details = result.error.issues
					.map((issue) => `${issue.path.join('.')}\n  - ${issue.message}`)
					.join('\n\n');
				throw new Error(`Invalid environment variables:\n\n${details}`);
			}
		}
	};
}

export default defineConfig({
	resolve: {
		alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
	},
	plugins: [
		validateDevEnv(),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	],
	test: {
		expect: { requireAssertions: true },
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'client',
					browser: {
						enabled: true,
						provider: playwright(),
						instances: [{ browser: 'chromium', headless: true }]
					},
					include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					exclude: ['src/lib/server/**']
				}
			},

			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
