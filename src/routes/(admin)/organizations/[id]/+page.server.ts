import { redirect } from '@sveltejs/kit';
import { TENANT_API_PATHS, apiRequest } from '#lib/api/index.js';
import { LOGIN_PATH } from '#lib/server/auth/auth.constants.js';
import type { Tenant } from '../+page.server';
import type { PageServerLoad } from './$types';

function requireAccessToken(accessToken: string | null): string {
	if (!accessToken) redirect(303, LOGIN_PATH);
	return accessToken;
}

export const load: PageServerLoad = async ({ locals, params, fetch }) => {
	const accessToken = requireAccessToken(locals.accessToken);
	const result = await apiRequest<Tenant>(TENANT_API_PATHS.BY_ID(params.id), {
		accessToken,
		fetchFn: fetch
	});
	if (!result.ok) {
		if (result.status === 404) redirect(303, '/organizations');
		return { tenant: null, loadError: result.message };
	}
	return { tenant: result.data, loadError: null };
};
