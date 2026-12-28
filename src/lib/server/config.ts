import { API_URL, APP_ENV } from '$app/env/private';

export const config = {
	appEnv: APP_ENV,
	api: {
		baseUrl: API_URL
	}
} as const;