import { fail, redirect } from '@sveltejs/kit';
import { TENANT_API_PATHS, USER_API_PATHS, apiRequest } from '#lib/api/index.js';
import { LOGIN_PATH } from '#lib/server/auth/auth.constants.js';
import type { Actions, PageServerLoad } from './$types';

export interface ManagedUser {
	id: number;
	name: string;
	email: string;
	role: string;
	status: 'INVITED' | 'ACTIVE' | 'INACTIVE' | string;
	tenantIds: string[];
	organizations: Array<{ id: string; name: string }>;
	createdAt?: string;
}

interface UserListResult {
	items: ManagedUser[];
	pagination?: {
		page: number;
		pageSize: number;
		total: number;
		totalPages: number;
		hasNextPage: boolean;
		hasPreviousPage: boolean;
		nextPage?: number;
		previousPage?: number;
	};
}

interface TenantListResult {
	items: Array<{ id: string; name: string; isActive: boolean }>;
}

function requireAccessToken(token: string | null): string {
	if (!token) redirect(303, LOGIN_PATH);
	return token;
}

function queryValue(url: URL, key: string): string {
	return url.searchParams.get(key)?.trim() ?? '';
}

export const load: PageServerLoad = async ({ locals, fetch, url }) => {
	const accessToken = requireAccessToken(locals.accessToken);
	const params = new URLSearchParams();
	for (const key of ['search', 'role', 'status', 'tenantId', 'page']) {
		const value = queryValue(url, key);
		if (value) params.set(key, value);
	}

	const [usersResult, tenantsResult] = await Promise.all([
		apiRequest<UserListResult>(`${USER_API_PATHS.LIST}?${params}`, { accessToken, fetchFn: fetch }),
		apiRequest<TenantListResult>(`${TENANT_API_PATHS.LIST}?page=1`, { accessToken, fetchFn: fetch })
	]);

	const role = queryValue(url, 'role');
	const status = queryValue(url, 'status');
	const tenantId = queryValue(url, 'tenantId');
	const search = queryValue(url, 'search');
	const canManage =
		locals.user?.role === 'Super Admin' || locals.user?.role === 'Organization Admin';

	return {
		users: usersResult.ok ? usersResult.data.items : [],
		pagination: usersResult.ok ? usersResult.data.pagination : undefined,
		organizations: tenantsResult.ok
			? tenantsResult.data.items.filter((tenant) => tenant.isActive)
			: [],
		search,
		role,
		status,
		tenantId,
		loadError: usersResult.ok ? null : usersResult.message,
		canManage
	};
};

export const actions: Actions = {
	toggle: async ({ request, locals, fetch }) => {
		const accessToken = requireAccessToken(locals.accessToken);
		const formData = await request.formData();
		const id = Number(formData.get('id'));
		const status = formData.get('status');
		if (!Number.isInteger(id) || (status !== 'ACTIVE' && status !== 'INACTIVE')) {
			return fail(400, { error: 'Invalid user status update.' });
		}
		const result = await apiRequest(USER_API_PATHS.BY_ID(id), {
			method: 'PATCH',
			accessToken,
			body: { status },
			fetchFn: fetch
		});
		return result.ok ? { success: true } : fail(result.status || 500, { error: result.message });
	},
	resendInvite: async ({ request, locals, fetch }) => {
		const accessToken = requireAccessToken(locals.accessToken);
		const id = Number((await request.formData()).get('id'));
		if (!Number.isInteger(id)) return fail(400, { error: 'Invalid user.' });
		const result = await apiRequest(USER_API_PATHS.RESEND_INVITE(id), {
			method: 'POST',
			accessToken,
			fetchFn: fetch
		});
		return result.ok
			? { resendSuccess: true }
			: fail(result.status || 500, { error: result.message });
	}
};
