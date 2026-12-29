export const ACCESS_TOKEN_COOKIE = 'tc_access_token';
export const REFRESH_TOKEN_COOKIE = 'tc_refresh_token';

export const ACCESS_COOKIE_MAX_AGE_SEC = 15 * 60;
export const REFRESH_COOKIE_MAX_AGE_SEC = 30 * 24 * 60 * 60;

export const MIN_PASSWORD_LENGTH = 8;

export const LOGIN_PATH = '/login';
export const CHANGE_PASSWORD_PATH = '/change-password';
export const LOGOUT_PATH = '/logout';
export const DEFAULT_AUTHENTICATED_PATH = '/dashboard';

export const PUBLIC_ROUTE_PREFIXES = ['/login', '/terms'] as const;
