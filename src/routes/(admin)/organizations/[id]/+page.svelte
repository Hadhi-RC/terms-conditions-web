<script lang="ts">
	import { resolve } from '$app/paths';
	import { Alert, Badge, Button, Card } from '#lib/components/ui/index.js';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	function formatDate(value?: string) {
		if (!value) return '-';
		const date = new Date(value);
		return Number.isNaN(date.getTime())
			? '-'
			: new Intl.DateTimeFormat('en-US', {
					month: 'short',
					day: 'numeric',
					year: 'numeric'
				}).format(date);
	}
</script>

<svelte:head><title>{data.tenant?.name ?? 'Organization'} - Provenance Admin</title></svelte:head>

{#if data.loadError}
	<div class="px-4 py-5 sm:px-6"><Alert variant="error">{data.loadError}</Alert></div>
{:else if data.tenant}
	<div class="border-b border-line bg-white px-4 py-4 sm:px-6">
		<a
			href={resolve('/(admin)/organizations')}
			class="text-[12.5px] font-medium text-muted hover:text-ink"
		>
			Back to organizations
		</a>
		<div class="mt-4 flex flex-wrap items-start justify-between gap-4">
			<div>
				<div class="flex flex-wrap items-center gap-2">
					<h1 class="text-[22px] leading-tight font-semibold text-ink">{data.tenant.name}</h1>
					<Badge variant={data.tenant.isActive ? 'ok' : 'neutral'}>
						{data.tenant.isActive ? 'Active' : 'Inactive'}
					</Badge>
				</div>
				<p class="mt-1 font-mono text-[12px] text-muted">{data.tenant.accountId}</p>
			</div>
			<Button
				type="button"
				onclick={() =>
					(window.location.href = `${resolve('/(admin)/organizations')}/${encodeURIComponent(data.tenant!.id)}/edit`)}
			>
				Edit organization
			</Button>
		</div>
	</div>

	<div class="grid gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.75fr)]">
		<div class="grid gap-5">
			<Card class="p-5">
				<h2 class="text-[15px] font-semibold text-ink">Organization details</h2>
				<div class="mt-4 grid gap-4 sm:grid-cols-2">
					<div>
						<div class="text-[12px] text-muted">Legal name</div>
						<div class="mt-1 text-[13px] text-ink">{data.tenant.legalName || '-'}</div>
					</div>
					<div>
						<div class="text-[12px] text-muted">Created</div>
						<div class="mt-1 text-[13px] text-ink">{formatDate(data.tenant.createdAt)}</div>
					</div>
					<div class="sm:col-span-2">
						<div class="text-[12px] text-muted">Description</div>
						<div class="mt-1 text-[13px] leading-relaxed whitespace-pre-wrap text-ink">
							{data.tenant.description || '-'}
						</div>
					</div>
					<div class="sm:col-span-2">
						<div class="text-[12px] text-muted">Address</div>
						<div class="mt-1 text-[13px] leading-relaxed whitespace-pre-wrap text-ink">
							{data.tenant.address || '-'}
						</div>
					</div>
				</div>
			</Card>
			<Card class="p-5">
				<h2 class="text-[15px] font-semibold text-ink">Users</h2>
				<p class="mt-1 text-[12.5px] text-muted">Users belonging to this organization.</p>
				<div
					class="mt-4 rounded-md border border-dashed border-input-border bg-[#fafbfc] px-4 py-8 text-center"
				>
					<p class="text-[13px] font-medium text-ink">User management is not available yet</p>
					<p class="mt-1 text-[12px] text-muted">
						The users API is not currently implemented, so there are no user records to display.
					</p>
				</div>
			</Card>
		</div>
		<Card class="h-fit p-5">
			<h2 class="text-[15px] font-semibold text-ink">Settings</h2>
			<div class="mt-4 divide-y divide-line text-[13px]">
				<div class="flex items-center justify-between gap-3 py-3 first:pt-0">
					<span class="text-muted">Status</span><Badge
						variant={data.tenant.isActive ? 'ok' : 'neutral'}
					>
						{data.tenant.isActive ? 'Active' : 'Inactive'}
					</Badge>
				</div>
				<div class="flex items-center justify-between gap-3 py-3">
					<span class="text-muted">Account ID</span><span class="font-mono text-[11px] text-ink">
						{data.tenant.accountId}
					</span>
				</div>
				<div class="flex items-center justify-between gap-3 py-3">
					<span class="text-muted">Last updated</span><span class="text-ink">
						{formatDate(data.tenant.updatedAt)}
					</span>
				</div>
			</div>
		</Card>
	</div>
{/if}
