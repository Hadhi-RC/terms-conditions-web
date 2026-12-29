import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { AUTH_API_PATHS, apiRequest } from '#lib/api/index.js';
import {
	CHANGE_PASSWORD_PATH,
	DEFAULT_AUTHENTICATED_PATH
} from '#lib/server/auth/auth.constants.js';
import { setAuthCookies } from '#lib/server/auth/cookies.js';
import type { LoginTokens } from '#lib/server/auth/session.js';
import type { Actions, PageServerLoad } from './$types';

const loginSchema = z.object({
	email: z.string().trim().email('Enter a valid email address.'),
	password: z.string().min(1, 'Password is required.')
});

function formString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) {
		redirect(
			303,
			locals.user.mustChangePassword ? CHANGE_PASSWORD_PATH : DEFAULT_AUTHENTICATED_PATH
		);
	}
	return {};
};

export const actions: Actions = {
	default: async ({ request, cookies, fetch }) => {
		const formData = await request.formData();
		const parsed = loginSchema.safeParse({
			email: formString(formData, 'email'),
			password: formString(formData, 'password')
		});

		if (!parsed.success) {
			return fail(400, {
				email: formString(formData, 'email'),
				error: parsed.error.issues[0]?.message ?? 'Enter a valid email and password.'
			});
		}

		const result = await apiRequest<LoginTokens>(AUTH_API_PATHS.LOGIN, {
			method: 'POST',
			body: parsed.data,
			fetchFn: fetch
		});

		if (!result.ok) {
			return fail(result.status >= 400 && result.status < 500 ? result.status : 500, {
				email: parsed.data.email,
				error: result.message
			});
		}

		setAuthCookies(cookies, result.data);

		if (result.data.mustChangePassword) {
			redirect(303, CHANGE_PASSWORD_PATH);
		}

		redirect(303, DEFAULT_AUTHENTICATED_PATH);
	}
};
