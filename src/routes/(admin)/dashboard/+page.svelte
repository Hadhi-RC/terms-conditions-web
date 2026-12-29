<script lang="ts">
	import { resolve } from '$app/paths';
	import { Badge, Card, PageHeader } from '#lib/components/ui/index.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const quickLinks = [
		{
			title: 'Agreement Library',
			description: 'Create, edit, version, review, approve, and publish legal agreements.',
			route: '/(admin)/agreements'
		},
		{
			title: 'Organizations',
			description: 'Register and manage customer organizations and active status.',
			route: '/(admin)/organizations'
		},
		{
			title: 'Admin Users',
			description: 'Invite administrators, manage roles, and scope tenant access.',
			route: '/(admin)/users'
		},
		{
			title: 'Acceptance Records',
			description: 'Search immutable acceptance evidence and export records as CSV.',
			route: '/(admin)/acceptances'
		},
		{
			title: 'Audit Logs',
			description: 'Inspect workflow changes, blocked actions, and export audit trails.',
			route: '/(admin)/audit'
		}
	] as const;
</script>

<svelte:head>
	<title>Dashboard — Provenance Admin</title>
</svelte:head>

<PageHeader
	title="Dashboard"
	subtitle="Welcome back, {data.user.name}. Overview of your Terms & Conditions portal."
>
	{#snippet actions()}
		<Badge variant="blue">{data.user.role}</Badge>
	{/snippet}
</PageHeader>

<div class="grid gap-4 px-6 pt-5 pb-12">
	<section class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
		<Card padded class="py-3">
			<div class="text-[12px] text-muted">Signed-in role</div>
			<div class="mt-1 text-[16px] font-semibold text-ink">{data.user.role}</div>
		</Card>
		<Card padded class="py-3">
			<div class="text-[12px] text-muted">Accessible organizations</div>
			<div class="mt-1 text-[22px] font-semibold text-ink tabular-nums">
				{data.user.tenants.length}
			</div>
		</Card>
		<Card padded class="py-3">
			<div class="text-[12px] text-muted">Password status</div>
			<div class="mt-1 text-[16px] font-semibold text-ok">Up to date</div>
		</Card>
		<Card padded class="py-3">
			<div class="text-[12px] text-muted">Session</div>
			<div class="mt-1 text-[16px] font-semibold text-ok">Active</div>
		</Card>
	</section>

	<Card>
		<div class="flex items-center justify-between border-b border-line px-4 py-3">
			<h2 class="text-[14px] font-semibold text-ink">Quick access</h2>
		</div>
		<div class="grid grid-cols-1 gap-3 p-4 md:grid-cols-2 lg:grid-cols-3">
			{#each quickLinks as item (item.route)}
				<a
					href={resolve(item.route)}
					class="block rounded-lg border border-line p-4 transition-colors hover:border-brand-act/40 hover:bg-brand-tint/30"
				>
					<div class="text-[14px] font-semibold text-ink">{item.title}</div>
					<p class="mt-1 text-[12.5px] text-muted">{item.description}</p>
				</a>
			{/each}
		</div>
	</Card>
</div>
