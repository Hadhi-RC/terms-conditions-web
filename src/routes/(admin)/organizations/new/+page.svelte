<script lang="ts">
	import { resolve } from '$app/paths';
	import OrganizationForm from '#lib/components/organizations/OrganizationForm.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Onboard organization — Provenance Admin</title>
	<meta name="description" content="Create a new organization in the Terms & Conditions portal." />
</svelte:head>

<div class="border-b border-line bg-white px-4 py-4 sm:px-6">
	<a
		href={resolve('/(admin)/organizations')}
		class="text-[12.5px] font-medium text-muted hover:text-ink"
	>
		← Back to organizations
	</a>
	<div class="mt-4 max-w-3xl">
		<h1 class="text-[22px] leading-tight font-semibold text-ink">Onboard organization</h1>
		<p class="mt-1 text-[13px] text-muted">
			Set up the organization profile before inviting administrators or assigning agreements.
		</p>
	</div>
</div>

<div class="px-4 py-5 sm:px-6 lg:px-10"><OrganizationForm mode="create" error={form?.error} /></div>
