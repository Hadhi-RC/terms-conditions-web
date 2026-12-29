import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { AUTH_API_PATHS, apiRequest } from '#lib/api/index.js';
import {
	DEFAULT_AUTHENTICATED_PATH,
	LOGIN_PATH,
	MIN_PASSWORD_LENGTH
} from '#lib/server/auth/auth.constants.js';
import type { Actions, PageServerLoad } from './$types';

const changePasswordSchema = z
	.object({
		currentPassword: z.string().min(1, 'Current password is required.'),
		newPassword: z
			.string()
			.min(MIN_PASSWORD_LENGTH, `New password must be at least ${MIN_PASSWORD_LENGTH} characters.`),
		confirmPassword: z.string().min(1, 'Please confirm your new password.')
	})
	.refine((data) => data.newPassword === data.confirmPassword, {
		message: 'New password and confirmation do not match.',
		path: ['confirmPassword']
	});

function formString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

export const load: PageServerLoad = ({ locals }) => {
	if (!locals.user) {
		redirect(303, LOGIN_PATH);
	}
	return {
		mustChangePassword: locals.user.mustChangePassword,
		email: locals.user.email
	};
};

export const actions: Actions = {
	default: async ({ request, locals, fetch }) => {
		if (!locals.accessToken) {
			redirect(303, LOGIN_PATH);
		}

		const formData = await request.formData();
		const parsed = changePasswordSchema.safeParse({
			currentPassword: formString(formData, 'currentPassword'),
			newPassword: formString(formData, 'newPassword'),
			confirmPassword: formString(formData, 'confirmPassword')
		});

		if (!parsed.success) {
			return fail(400, {
				error: parsed.error.issues[0]?.message ?? 'Please check the password fields.'
			});
		}

		const result = await apiRequest<void>(AUTH_API_PATHS.CHANGE_PASSWORD, {
			method: 'POST',
			accessToken: locals.accessToken,
			body: {
				currentPassword: parsed.data.currentPassword,
				newPassword: parsed.data.newPassword
			},
			fetchFn: fetch
		});

		if (!result.ok) {
			return fail(result.status >= 400 && result.status < 500 ? result.status : 500, {
				error: result.message
			});
		}

		redirect(303, DEFAULT_AUTHENTICATED_PATH);
	}
};
