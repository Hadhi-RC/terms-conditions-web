import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { TENANT_API_PATHS, apiRequest } from '#lib/api/index.js';
import { LOGIN_PATH } from '#lib/server/auth/auth.constants.js';
import type { Actions, PageServerLoad } from './$types';

const createOrganizationSchema = z.object({
	name: z.string().trim().min(1, 'Organization name is required.').max(255),
	legalName: z.string().trim().optional(),
	address: z.string().trim().optional(),
	logoPath: z.string().trim().optional(),
	description: z.string().trim().optional()
});

function formString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

function optionalValue(value: string): string | undefined {
	return value.trim() || undefined;
}

function requireAccessToken(accessToken: string | null): string {
	if (!accessToken) redirect(303, LOGIN_PATH);
	return accessToken;
}

export const load: PageServerLoad = ({ locals }) => {
	if (!locals.user) redirect(303, LOGIN_PATH);
	if (locals.user.role !== 'Super Admin') redirect(303, '/organizations');
	return {};
};

export const actions: Actions = {
	default: async ({ request, locals, fetch }) => {
		const accessToken = requireAccessToken(locals.accessToken);
		const formData = await request.formData();
		const parsed = createOrganizationSchema.safeParse({
			name: formString(formData, 'name'),
			legalName: optionalValue(formString(formData, 'legalName')),
			address: optionalValue(formString(formData, 'address')),
			logoPath: optionalValue(formString(formData, 'logoPath')),
			description: optionalValue(formString(formData, 'description'))
		});

		if (!parsed.success) {
			return fail(400, { error: parsed.error.issues[0]?.message ?? 'Please check the form.' });
		}

		const result = await apiRequest(TENANT_API_PATHS.CREATE, {
			method: 'POST',
			accessToken,
			body: parsed.data,
			fetchFn: fetch
		});

		if (!result.ok) return fail(result.status || 500, { error: result.message });
		redirect(303, '/organizations?created=1');
	}
};
