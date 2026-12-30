<script lang="ts">
	import { resolve } from '$app/paths';
	import { Alert, PageHeader } from '#lib/components/ui/index.js';
	import UserForm from '#lib/components/users/UserForm.svelte';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
</script>

<svelte:head><title>Edit user - Provenance Admin</title></svelte:head>
<PageHeader title="Edit user" subtitle="Update identity, role, and organization access." />
<div class="px-4 py-5 sm:px-6">
	{#if data.loadError}<Alert variant="error">{data.loadError}</Alert>{:else if data.user}<UserForm
			mode="edit"
			organizations={data.organizations}
			initial={{
				name: data.user.name,
				email: data.user.email,
				role: data.user.role,
				tenantIds: data.user.tenantIds
			}}
			error={form?.error}
		/>{:else}<Alert variant="error">User not found.</Alert>{/if}
</div>
