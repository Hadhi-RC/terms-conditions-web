export const API_PREFIX = '/api/v1';

export const AUTH_API_PATHS = {
	LOGIN: `${API_PREFIX}/auth/login`,
	REFRESH: `${API_PREFIX}/auth/refresh`,
	LOGOUT: `${API_PREFIX}/auth/logout`,
	CHANGE_PASSWORD: `${API_PREFIX}/auth/change-password`,
	ME: `${API_PREFIX}/auth/me`
} as const;

export const DEFAULT_API_ERROR_MESSAGE = 'Something went wrong. Please try again.';
