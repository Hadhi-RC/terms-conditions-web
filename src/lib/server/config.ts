import { API_URL, APP_ENV } from '$app/env/private';
import { serverEnvSchema } from './env.schema.js';

const environment = serverEnvSchema.parse({
	APP_ENV,
	API_URL
});

export const config = {
	appEnv: environment.APP_ENV,
	api: {
		baseUrl: environment.API_URL
	}
} as const;
