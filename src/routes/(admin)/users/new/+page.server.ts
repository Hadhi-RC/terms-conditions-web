import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { TENANT_API_PATHS, USER_API_PATHS, apiRequest } from '#lib/api/index.js';
import { LOGIN_PATH } from '#lib/server/auth/auth.constants.js';
import type { Actions, PageServerLoad } from './$types';

interface TenantListResult {
	items: Array<{ id: string; name: string; isActive: boolean }>;
}
function requireAccessToken(token: string | null): string {
	if (!token) redirect(303, LOGIN_PATH);
	return token;
}
function strings(formData: FormData, key: string) {
	return formData.getAll(key).filter((value): value is string => typeof value === 'string');
}

export const load: PageServerLoad = async ({ locals, fetch }) => {
	const accessToken = requireAccessToken(locals.accessToken);
	const result = await apiRequest<TenantListResult>(`${TENANT_API_PATHS.LIST}?page=1`, {
		accessToken,
		fetchFn: fetch
	});
	return {
		organizations: result.ok ? result.data.items.filter((tenant) => tenant.isActive) : [],
		loadError: result.ok ? null : result.message
	};
};

const schema = z.object({
	name: z.string().trim().min(1, 'Name is required.').max(255),
	email: z.string().trim().email('Enter a valid email address.'),
	role: z.enum([
		'Super Admin',
		'Legal Administrator',
		'Support / Operations',
		'Organization Admin',
		'Read-only Auditor'
	]),
	tenantIds: z.array(z.string()).min(1, 'Select at least one organization.'),
	sendInviteLink: z.boolean()
});

export const actions: Actions = {
	default: async ({ request, locals, fetch }) => {
		const accessToken = requireAccessToken(locals.accessToken);
		const formData = await request.formData();
		const parsed = schema.safeParse({
			name: formData.get('name'),
			email: formData.get('email'),
			role: formData.get('role'),
			tenantIds: strings(formData, 'tenantIds'),
			sendInviteLink: formData.get('sendInviteLink') === 'true'
		});
		if (!parsed.success)
			return fail(400, { error: parsed.error.issues[0]?.message ?? 'Please check the form.' });
		const result = await apiRequest<{
			id: number;
			status: string;
			inviteSent: boolean;
			temporaryPassword?: string;
		}>(USER_API_PATHS.CREATE, { method: 'POST', accessToken, body: parsed.data, fetchFn: fetch });
		if (!result.ok) return fail(result.status || 500, { error: result.message });
		return {
			success: true,
			userId: result.data.id,
			temporaryPassword: result.data.temporaryPassword,
			inviteSent: result.data.inviteSent
		};
	}
};
