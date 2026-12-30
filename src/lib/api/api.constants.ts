export const API_PREFIX = '/api/v1';

export const AUTH_API_PATHS = {
	LOGIN: `${API_PREFIX}/auth/login`,
	REFRESH: `${API_PREFIX}/auth/refresh`,
	LOGOUT: `${API_PREFIX}/auth/logout`,
	CHANGE_PASSWORD: `${API_PREFIX}/auth/change-password`,
	ME: `${API_PREFIX}/auth/me`
} as const;

export const TENANT_API_PATHS = {
	LIST: `${API_PREFIX}/tenants`,
	CREATE: `${API_PREFIX}/tenants`,
	BY_ID: (id: string) => `${API_PREFIX}/tenants/${encodeURIComponent(id)}`
} as const;

export const USER_API_PATHS = {
	LIST: `${API_PREFIX}/users`,
	CREATE: `${API_PREFIX}/users`,
	BY_ID: (id: number) => `${API_PREFIX}/users/${id}`,
	RESEND_INVITE: (id: number) => `${API_PREFIX}/users/${id}/resend-invite`
} as const;

export const DEFAULT_API_ERROR_MESSAGE = 'Something went wrong. Please try again.';
