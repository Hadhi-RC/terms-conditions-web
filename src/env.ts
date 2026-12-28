import { building } from '$app/env';
import { defineEnvVars } from '@sveltejs/kit/env';
import { z } from 'zod';
import { serverEnvShape } from './lib/server/env.schema.js';

const required = <T extends z.ZodType>(schema: T) => (building ? z.string().optional() : schema);

export const variables = defineEnvVars({
	APP_ENV: {
		description: 'Where the app runs: local, dev or uat',
		schema: required(serverEnvShape.APP_ENV)
	},
	API_URL: {
		description: 'Base URL of the Terms API',
		schema: required(serverEnvShape.API_URL)
	}
});
