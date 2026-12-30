import { fail, redirect } from '@sveltejs/kit';
import { z } from 'zod';
import { TENANT_API_PATHS, USER_API_PATHS, apiRequest } from '#lib/api/index.js';
import { LOGIN_PATH } from '#lib/server/auth/auth.constants.js';
import type { Tenant } from '../+page.server';
import type { Actions, PageServerLoad } from './$types';

export interface OrganizationUser {
	id: number;
	name: string;
	email: string;
	role: string;
	status: string;
	createdAt?: string;
}

interface UserListResult {
	items: OrganizationUser[];
	pagination: { page: number; total: number; totalPages: number };
}

function requireAccessToken(accessToken: string | null): string {
	if (!accessToken) redirect(303, LOGIN_PATH);
	return accessToken;
}

export const load: PageServerLoad = async ({ locals, params, fetch }) => {
	const accessToken = requireAccessToken(locals.accessToken);
	const [tenantResult, usersResult] = await Promise.all([
		apiRequest<Tenant>(TENANT_API_PATHS.BY_ID(params.id), {
			accessToken,
			fetchFn: fetch
		}),
		apiRequest<UserListResult>(`${USER_API_PATHS.LIST}?tenantId=${encodeURIComponent(params.id)}`, {
			accessToken,
			fetchFn: fetch
		})
	]);
	const result = tenantResult;
	if (!result.ok) {
		if (result.status === 404) redirect(303, '/organizations');
		return { tenant: null, users: [], loadError: result.message, usersError: null };
	}
	return {
		tenant: result.data,
		users: usersResult.ok ? usersResult.data.items : [],
		loadError: null,
		usersError: usersResult.ok ? null : usersResult.message
	};
};

const inviteSchema = z.object({
	name: z.string().trim().min(1, 'Name is required.').max(255),
	email: z.string().trim().email('Enter a valid email address.'),
	role: z.enum([
		'Organization Admin',
		'Legal Administrator',
		'Support / Operations',
		'Read-only Auditor'
	])
});

export const actions: Actions = {
	invite: async ({ request, locals, params, fetch }) => {
		const accessToken = requireAccessToken(locals.accessToken);
		const formData = await request.formData();
		const parsed = inviteSchema.safeParse({
			name: formData.get('name'),
			email: formData.get('email'),
			role: formData.get('role')
		});
		if (!parsed.success)
			return fail(400, {
				inviteError: parsed.error.issues[0]?.message ?? 'Please check the form.'
			});
		const result = await apiRequest(USER_API_PATHS.CREATE, {
			method: 'POST',
			accessToken,
			body: { ...parsed.data, tenantIds: [params.id] },
			fetchFn: fetch
		});
		if (!result.ok) return fail(result.status || 500, { inviteError: result.message });
		return { inviteSuccess: true };
	},
	resendInvite: async ({ request, locals, fetch }) => {
		const accessToken = requireAccessToken(locals.accessToken);
		const formData = await request.formData();
		const id = Number(formData.get('userId'));
		if (!Number.isInteger(id) || id < 1) return fail(400, { inviteError: 'User ID is required.' });
		const result = await apiRequest(USER_API_PATHS.RESEND_INVITE(id), {
			method: 'POST',
			accessToken,
			fetchFn: fetch
		});
		if (!result.ok) return fail(result.status || 500, { inviteError: result.message });
		return { resendSuccess: true };
	}
};
