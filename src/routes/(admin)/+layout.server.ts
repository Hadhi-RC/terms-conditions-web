import { redirect } from '@sveltejs/kit';
import { CHANGE_PASSWORD_PATH, LOGIN_PATH } from '#lib/server/auth/auth.constants.js';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals }) => {
	if (!locals.user) {
		redirect(303, LOGIN_PATH);
	}
	if (locals.user.mustChangePassword) {
		redirect(303, CHANGE_PASSWORD_PATH);
	}
	return {
		user: locals.user
	};
};
