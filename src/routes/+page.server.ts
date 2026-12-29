import { redirect } from '@sveltejs/kit';
import {
	CHANGE_PASSWORD_PATH,
	DEFAULT_AUTHENTICATED_PATH,
	LOGIN_PATH
} from '#lib/server/auth/auth.constants.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (!locals.user) {
		redirect(303, LOGIN_PATH);
	}
	if (locals.user.mustChangePassword) {
		redirect(303, CHANGE_PASSWORD_PATH);
	}
	redirect(303, DEFAULT_AUTHENTICATED_PATH);
};
