<script lang="ts">
	import { resolve } from '$app/paths';
	import OrganizationForm from '#lib/components/organizations/OrganizationForm.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head><title>Edit organization — Provenance Admin</title></svelte:head>

<div class="border-b border-line bg-white px-4 py-4 sm:px-6">
	<a
		href={resolve('/(admin)/organizations')}
		class="text-[12.5px] font-medium text-muted hover:text-ink"
	>
		← Back to organizations
	</a>
	<div class="mt-4">
		<h1 class="text-[22px] leading-tight font-semibold text-ink">Edit organization</h1>
		<p class="mt-1 text-[13px] text-muted">
			Update the profile for {data.tenant?.name ?? 'this organization'}.
		</p>
	</div>
</div>

<div class="px-4 py-5 sm:px-6 lg:px-10">
	<OrganizationForm
		mode="edit"
		accountId={data.tenant?.accountId}
		error={data.loadError ?? form?.error}
		initial={data.tenant ?? undefined}
	/>
</div>
