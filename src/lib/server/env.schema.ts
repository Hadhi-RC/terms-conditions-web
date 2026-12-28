import { z } from 'zod';

export const APP_ENVS = ['local', 'dev', 'uat'] as const;

export const serverEnvShape = {
	APP_ENV: z.enum(APP_ENVS),
	API_URL: z.url({ protocol: /^https?$/, error: 'Must be a valid http(s) URL' })
};

export const serverEnvSchema = z.object(serverEnvShape);
