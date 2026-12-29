import type { Cookies } from '@sveltejs/kit';
import { AUTH_API_PATHS, apiRequest } from '../../api/index.js';
import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from './auth.constants.js';
import { clearAuthCookies, setAuthCookies } from './cookies.js';

export interface SessionUser {
	id: number;
	name: string;
	email: string;
	role: string;
	mustChangePassword: boolean;
	tenants: Array<{ id: string; isDefault: boolean }>;
}

export interface LoginTokens {
	accessToken: string;
	refreshToken: string;
	mustChangePassword: boolean;
}

export interface RefreshTokens {
	accessToken: string;
	refreshToken: string;
}

async function fetchMe(accessToken: string, fetchFn: typeof fetch): Promise<SessionUser | null> {
	const result = await apiRequest<SessionUser>(AUTH_API_PATHS.ME, {
		accessToken,
		fetchFn
	});
	return result.ok ? result.data : null;
}

async function refreshTokens(
	refreshToken: string,
	fetchFn: typeof fetch
): Promise<RefreshTokens | null> {
	const result = await apiRequest<RefreshTokens>(AUTH_API_PATHS.REFRESH, {
		method: 'POST',
		body: { refreshToken },
		fetchFn
	});
	return result.ok ? result.data : null;
}

export async function resolveSession(
	cookies: Cookies,
	fetchFn: typeof fetch = fetch
): Promise<{ user: SessionUser | null; accessToken: string | null }> {
	const accessToken = cookies.get(ACCESS_TOKEN_COOKIE);
	const refreshToken = cookies.get(REFRESH_TOKEN_COOKIE);

	if (accessToken) {
		const user = await fetchMe(accessToken, fetchFn);
		if (user) {
			return { user, accessToken };
		}
	}

	if (refreshToken) {
		const rotated = await refreshTokens(refreshToken, fetchFn);
		if (rotated) {
			setAuthCookies(cookies, rotated);
			const user = await fetchMe(rotated.accessToken, fetchFn);
			if (user) {
				return { user, accessToken: rotated.accessToken };
			}
		}
	}

	if (accessToken || refreshToken) {
		clearAuthCookies(cookies);
	}
	return { user: null, accessToken: null };
}
