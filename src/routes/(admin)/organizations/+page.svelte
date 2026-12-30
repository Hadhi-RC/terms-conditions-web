<!-- eslint-disable svelte/no-navigation-without-resolve -->
<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { Alert, Badge, Button, Card, PageHeader } from '#lib/components/ui/index.js';
	import type { PageProps } from './$types';
	import type { Tenant } from './+page.server';

	let { data, form }: PageProps = $props();
	let pendingDeactivation = $state<Tenant | null>(null);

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

<svelte:head>
	<title>Organizations Ã¢â‚¬â€ Provenance Admin</title>
	<meta
		name="description"
		content="View and manage organizations connected to your Terms & Conditions portal."
	/>
</svelte:head>

<PageHeader
	title="Organizations"
	subtitle="View and manage organizations connected to the Terms & Conditions portal."
>
	{#snippet actions()}
		{#if data.canCreate}
			<Button
				type="button"
				onclick={() => (window.location.href = resolve('/(admin)/organizations/new'))}
			>
				Onboard organization
			</Button>
		{/if}
	{/snippet}
</PageHeader>

<div class="grid gap-5 px-4 py-5 sm:px-6">
	<div class="flex flex-wrap items-end justify-between gap-3">
		<div>
			<h2 class="text-[15px] font-semibold text-ink">Organization directory</h2>
			<p class="mt-0.5 text-[12.5px] text-muted">
				{data.pagination?.total ?? data.tenants.length} organization{(data.pagination?.total ??
					data.tenants.length) === 1
					? ''
					: 's'}
			</p>
		</div>
		<form method="GET" class="flex min-w-[250px] flex-1 gap-2 sm:max-w-[340px]">
			<label class="sr-only" for="organization-search">Search organizations</label>
			<input
				id="organization-search"
				name="search"
				value={data.search}
				placeholder="Search by organization name"
				class="min-h-[38px] min-w-0 flex-1 rounded-md border border-input-border bg-white px-3 text-[13px] text-ink outline-none focus:border-brand-act focus:ring-2 focus:ring-brand-act/15"
			/>
			<Button type="submit" variant="secondary">Search</Button>
		</form>
	</div>

	{#if data.loadError}
		<Alert variant="error">{data.loadError}</Alert>
	{:else if form?.error}
		<Alert variant="error">{form.error}</Alert>
	{:else if form?.success}
		<Alert variant="success">Organization updated.</Alert>
	{/if}

	<Card class="overflow-hidden">
		<div class="hidden overflow-x-auto md:block">
			<table class="w-full text-left">
				<caption class="sr-only">Organizations</caption>
				<thead
					class="border-b border-line bg-[#fafbfc] text-[11px] font-semibold tracking-[0.04em] text-muted uppercase"
				>
					<tr>
						<th class="px-4 py-3">Organization</th><th class="px-4 py-3">Account ID</th><th
							class="px-4 py-3"
						>
							Description
						</th><th class="px-4 py-3">Created</th><th class="px-4 py-3"> Status </th><th
							class="px-4 py-3 text-right"
						>
							Actions
						</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-line">
					{#each data.tenants as tenant (tenant.id)}
						<tr class="transition-colors hover:bg-[#fbfcfe]">
							<td class="px-4 py-3.5">
								<div class="font-medium text-ink">{tenant.name}</div>
								<div class="mt-0.5 max-w-[260px] truncate text-[11.5px] text-muted">
									{tenant.legalName || 'No legal name provided'}
								</div>
							</td><td class="px-4 py-3.5 font-mono text-[12px] text-muted">
								{tenant.accountId}
							</td><td class="max-w-[220px] px-4 py-3.5 text-[12px] text-muted">
								<div class="truncate">{tenant.description || '-'}</div>
							</td><td class="px-4 py-3.5 text-[12px] whitespace-nowrap text-muted">
								{formatDate(tenant.createdAt)}
							</td><td class="px-4 py-3.5">
								<Badge variant={tenant.isActive ? 'ok' : 'neutral'}>
									{tenant.isActive ? 'Active' : 'Inactive'}
								</Badge>
							</td><td class="px-4 py-3.5">
								<div class="flex justify-end">
									<details class="relative">
										<summary
											class="grid h-8 w-8 cursor-pointer list-none place-items-center rounded-md border border-input-border bg-white text-muted hover:bg-[#f5f7fa] focus-visible:outline-2 focus-visible:outline-brand-light"
											aria-label="Organization actions"
										>
											<svg
												viewBox="0 0 24 24"
												class="h-4 w-4"
												fill="currentColor"
												aria-hidden="true"
											>
												<circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle
													cx="19"
													cy="12"
													r="1.5"
												/>
											</svg>
										</summary>
										<div
											class="absolute right-0 z-10 mt-1 w-36 rounded-md border border-line bg-white p-1 shadow-lg"
										>
											<button
												type="button"
												class="block w-full rounded px-3 py-2 text-left text-[12px] text-ink hover:bg-[#f5f7fa]"
												onclick={() =>
													(window.location.href =
														resolve('/(admin)/organizations') +
														'/' +
														encodeURIComponent(tenant.id))}
											>
												View details
											</button>
											<button
												type="button"
												class="block w-full rounded px-3 py-2 text-left text-[12px] text-ink hover:bg-[#f5f7fa]"
												onclick={() =>
													(window.location.href =
														resolve('/(admin)/organizations') +
														'/' +
														encodeURIComponent(tenant.id) +
														'/edit')}
											>
												Edit
											</button>
											{#if tenant.isActive}
												<button
													type="button"
													class="block w-full rounded px-3 py-2 text-left text-[12px] text-danger hover:bg-danger-bg"
													onclick={() => (pendingDeactivation = tenant)}
												>
													Deactivate
												</button>
											{:else}
												<form method="POST" action="?/toggle" {@attach enhance()}>
													<input type="hidden" name="id" value={tenant.id} /><input
														type="hidden"
														name="isActive"
														value="false"
													/><button
														type="submit"
														class="block w-full rounded px-3 py-2 text-left text-[12px] text-ink hover:bg-[#f5f7fa]"
													>
														Activate
													</button>
												</form>
											{/if}
										</div>
									</details>
								</div>
							</td>
						</tr>
					{:else}
						<tr>
							<td colspan="4" class="px-4 py-16 text-center">
								<div class="mx-auto max-w-sm">
									<div
										class="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-brand-tint text-brand-blue"
										aria-hidden="true"
									>
										<svg
											viewBox="0 0 24 24"
											class="h-6 w-6"
											fill="none"
											stroke="currentColor"
											stroke-width="1.7"
										>
											<path
												d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M8 9h.01M12 9h.01M16 9h.01"
												stroke-linecap="round"
												stroke-linejoin="round"
											/>
										</svg>
									</div>
									<h3 class="text-[15px] font-semibold text-ink">No organizations yet</h3>
									<p class="mt-1 text-[12.5px] text-muted">
										Onboard your first organization to start managing agreements and administrators.
									</p>
									{#if data.canCreate}<a
											href={resolve('/(admin)/organizations/new')}
											class="mt-4 inline-flex min-h-[38px] items-center rounded-md bg-brand-act px-4 py-2 text-[13.5px] font-medium text-white hover:bg-brand-act-hover"
										>
											Onboard organization
										</a>{/if}
								</div>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<div class="divide-y divide-line md:hidden">
			{#each data.tenants as tenant (tenant.id)}
				<article class="grid gap-3 p-4">
					<div class="flex items-start justify-between gap-3">
						<div>
							<h3 class="font-medium text-ink">{tenant.name}</h3>
							<p class="mt-0.5 font-mono text-[11.5px] text-muted">{tenant.accountId}</p>
						</div>
						<Badge variant={tenant.isActive ? 'ok' : 'neutral'}>
							{tenant.isActive ? 'Active' : 'Inactive'}
						</Badge>
					</div>
					<div class="grid grid-cols-2 gap-3 text-[12px]">
						<div>
							<div class="text-muted">Legal name</div>
							<div class="mt-0.5 text-ink">{tenant.legalName || 'Ã¢â‚¬â€'}</div>
						</div>
					</div>
					<div class="grid grid-cols-2 gap-3 text-[12px]">
						<div>
							<div class="text-muted">Description</div>
							<div class="mt-0.5 truncate text-ink">{tenant.description || '-'}</div>
						</div>
						<div>
							<div class="text-muted">Created</div>
							<div class="mt-0.5 text-ink">{formatDate(tenant.createdAt)}</div>
						</div>
					</div>
					<div class="flex justify-end">
						<details class="relative">
							<summary
								class="grid h-8 w-8 cursor-pointer list-none place-items-center rounded-md border border-input-border bg-white text-muted hover:bg-[#f5f7fa] focus-visible:outline-2 focus-visible:outline-brand-light"
								aria-label="Organization actions"
							>
								<svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
									<circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle
										cx="19"
										cy="12"
										r="1.5"
									/>
								</svg>
							</summary>
							<div
								class="absolute right-0 z-10 mt-1 w-36 rounded-md border border-line bg-white p-1 shadow-lg"
							>
								<button
									type="button"
									class="block w-full rounded px-3 py-2 text-left text-[12px] text-ink hover:bg-[#f5f7fa]"
									onclick={() =>
										(window.location.href =
											resolve('/(admin)/organizations') + '/' + encodeURIComponent(tenant.id))}
								>
									View details
								</button>
								<button
									type="button"
									class="block w-full rounded px-3 py-2 text-left text-[12px] text-ink hover:bg-[#f5f7fa]"
									onclick={() =>
										(window.location.href =
											resolve('/(admin)/organizations') +
											'/' +
											encodeURIComponent(tenant.id) +
											'/edit')}
								>
									Edit
								</button>
								{#if tenant.isActive}
									<button
										type="button"
										class="block w-full rounded px-3 py-2 text-left text-[12px] text-danger hover:bg-danger-bg"
										onclick={() => (pendingDeactivation = tenant)}
									>
										Deactivate
									</button>
								{:else}
									<form method="POST" action="?/toggle" {@attach enhance()}>
										<input type="hidden" name="id" value={tenant.id} /><input
											type="hidden"
											name="isActive"
											value="false"
										/><button
											type="submit"
											class="block w-full rounded px-3 py-2 text-left text-[12px] text-ink hover:bg-[#f5f7fa]"
										>
											Activate
										</button>
									</form>
								{/if}
							</div>
						</details>
					</div>
				</article>
			{:else}
				<div class="px-4 py-16 text-center text-[13px] text-muted">
					No organizations yet. Onboard your first organization to get started.
				</div>
			{/each}
		</div>
	</Card>

	{#if data.pagination && data.pagination.totalPages > 1}
		<nav
			class="flex items-center justify-between text-[12px] text-muted"
			aria-label="Organization pages"
		>
			<span>Page {data.pagination.page} of {data.pagination.totalPages}</span>
			<div class="flex gap-2">
				{#if data.pagination.hasPreviousPage}<a
						class="rounded-md border border-input-border bg-white px-3 py-1.5 font-medium text-ink hover:bg-[#f5f7fa]"
						href={resolve(
							`/(admin)/organizations?search=${encodeURIComponent(data.search)}&page=${data.pagination.previousPage}`
						)}
					>
						Previous
					</a>{/if}{#if data.pagination.hasNextPage}<a
						class="rounded-md border border-input-border bg-white px-3 py-1.5 font-medium text-ink hover:bg-[#f5f7fa]"
						href={resolve(
							`/(admin)/organizations?search=${encodeURIComponent(data.search)}&page=${data.pagination.nextPage}`
						)}
					>
						Next
					</a>{/if}
			</div>
		</nav>
	{/if}
</div>

{#if pendingDeactivation}
	<div class="fixed inset-0 z-50 grid place-items-center bg-navy/45 px-4" role="presentation">
		<div
			class="w-full max-w-md rounded-lg border border-line bg-white p-5 shadow-xl"
			role="dialog"
			aria-modal="true"
			aria-labelledby="deactivate-title"
		>
			<h2 id="deactivate-title" class="text-[17px] font-semibold text-ink">
				Deactivate organization?
			</h2>
			<p class="mt-2 text-[13px] leading-relaxed text-muted">
				Are you sure you want to deactivate <span class="font-medium text-ink">
					{pendingDeactivation.name}
				</span>? Its administrators will no longer be able to use this organization until it is
				activated again.
			</p>
			<div class="mt-5 flex justify-end gap-2">
				<Button type="button" variant="secondary" onclick={() => (pendingDeactivation = null)}>
					Cancel
				</Button>
				<form
					method="POST"
					action="?/toggle"
					{@attach enhance(() => {
						return async ({ update }) => {
							await update();
							pendingDeactivation = null;
						};
					})}
				>
					<input type="hidden" name="id" value={pendingDeactivation.id} /><input
						type="hidden"
						name="isActive"
						value="true"
					/><Button type="submit" variant="danger">Deactivate organization</Button>
				</form>
			</div>
		</div>
	</div>
{/if}
