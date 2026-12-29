import { redirect } from '@sveltejs/kit';
import { AUTH_API_PATHS, apiRequest } from '#lib/api/index.js';
import { LOGIN_PATH, REFRESH_TOKEN_COOKIE } from '#lib/server/auth/auth.constants.js';
import { clearAuthCookies } from '#lib/server/auth/cookies.js';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	redirect(303, LOGIN_PATH);
};

export const actions: Actions = {
	default: async ({ cookies, locals, fetch }) => {
		const refreshToken = cookies.get(REFRESH_TOKEN_COOKIE);
		if (refreshToken && locals.accessToken) {
			await apiRequest(AUTH_API_PATHS.LOGOUT, {
				method: 'POST',
				accessToken: locals.accessToken,
				body: { refreshToken },
				fetchFn: fetch
			});
		}

		clearAuthCookies(cookies);
		redirect(303, LOGIN_PATH);
	}
};
