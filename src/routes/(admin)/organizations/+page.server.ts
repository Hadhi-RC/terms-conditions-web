import { fail, redirect } from '@sveltejs/kit';
import { TENANT_API_PATHS, apiRequest } from '#lib/api/index.js';
import { LOGIN_PATH } from '#lib/server/auth/auth.constants.js';
import type { Actions, PageServerLoad } from './$types';

export interface Tenant {
	id: string;
	accountId: string;
	name: string;
	legalName?: string | null;
	address?: string | null;
	logoPath?: string | null;
	description?: string | null;
	isActive: boolean;
	createdAt?: string;
	updatedAt?: string;
}

interface TenantListResult {
	items: Tenant[];
	pagination: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
		hasNextPage: boolean;
		hasPreviousPage: boolean;
		nextPage: number | null;
		previousPage: number | null;
	};
}

function formString(formData: FormData, key: string): string {
	const value = formData.get(key);
	return typeof value === 'string' ? value : '';
}

function requireAccessToken(accessToken: string | null): string {
	if (!accessToken) redirect(303, LOGIN_PATH);
	return accessToken;
}

export const load: PageServerLoad = async ({ locals, url, fetch }) => {
	const accessToken = requireAccessToken(locals.accessToken);
	const search = url.searchParams.get('search')?.trim() ?? '';
	const parsedPage = Number(url.searchParams.get('page') ?? '1');
	const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
	const query = new URLSearchParams({ search, page: String(page) });
	const result = await apiRequest<TenantListResult>(`${TENANT_API_PATHS.LIST}?${query}`, {
		accessToken,
		fetchFn: fetch
	});

	return {
		tenants: result.ok ? result.data.items : [],
		pagination: result.ok ? result.data.pagination : null,
		search,
		loadError: result.ok ? null : result.message,
		canCreate: locals.user?.role === 'Super Admin'
	};
};

export const actions: Actions = {
	toggle: async ({ request, locals, fetch }) => {
		const accessToken = requireAccessToken(locals.accessToken);
		const formData = await request.formData();
		const id = formString(formData, 'id');
		const isActive = formString(formData, 'isActive') === 'true';
		if (!id) return fail(400, { error: 'Organization ID is required.' });

		const result = await apiRequest<Tenant>(TENANT_API_PATHS.BY_ID(id), {
			method: 'PATCH',
			accessToken,
			body: { isActive: !isActive },
			fetchFn: fetch
		});

		return result.ok ? { success: true } : fail(result.status || 500, { error: result.message });
	}
};
