<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { Alert, Badge, Button, Card, PageHeader } from '#lib/components/ui/index.js';
	import type { PageProps } from './$types';
	import type { ManagedUser } from './+page.server';

	let { data, form }: PageProps = $props();
	let pendingAction = $state<{ type: 'deactivate' | 'resend'; user: ManagedUser } | null>(null);
	function closeOtherActionMenus(userId: number) {
		document.querySelectorAll<HTMLDetailsElement>('details[data-user-action]').forEach((menu) => {
			if (menu.dataset.userAction !== String(userId)) menu.open = false;
		});
	}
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
	function filterUrl(overrides: Record<string, string>) {
		const params = new URLSearchParams();
		const values = {
			search: data.search,
			role: data.role,
			status: data.status,
			tenantId: data.tenantId,
			page: '1',
			...overrides
		};
		for (const [key, value] of Object.entries(values)) if (value) params.set(key, value);
		return resolve(`/(admin)/users?${params}`);
	}
	function applyFilter(overrides: Record<string, string>) {
		void goto(filterUrl(overrides));
	}
</script>

<svelte:head><title>Admin users - Provenance Admin</title></svelte:head>
<PageHeader
	title="Admin users"
	subtitle="Manage users, organization access, invitations, and account status."
>
	{#snippet actions()}{#if data.canManage}<Button
				type="button"
				onclick={() => (window.location.href = resolve('/(admin)/users/new'))}
			>
				Create user
			</Button>{/if}{/snippet}
</PageHeader>
<div class="grid gap-5 px-4 py-5 sm:px-6">
	<div class="flex flex-wrap items-end justify-between gap-3">
		<div>
			<h2 class="text-[15px] font-semibold text-ink">User directory</h2>
			<p class="mt-0.5 text-[12.5px] text-muted">
				{data.pagination?.total ?? data.users.length} user{(data.pagination?.total ??
					data.users.length) === 1
					? ''
					: 's'}
			</p>
		</div>
		<form method="GET" class="flex min-w-[240px] flex-1 gap-2 sm:max-w-[360px]">
			<label for="user-search" class="sr-only">Search users</label><input
				id="user-search"
				name="search"
				value={data.search}
				placeholder="Search name or email"
				class="min-h-[38px] min-w-0 flex-1 rounded-md border border-input-border bg-white px-3 text-[13px] focus:border-brand-act focus:ring-2 focus:ring-brand-act/15 focus:outline-none"
			/><Button type="submit" variant="secondary">Search</Button>
		</form>
	</div>
	<div class="grid gap-2 sm:grid-cols-3">
		<select
			aria-label="Filter by role"
			value={data.role}
			onchange={(event) => applyFilter({ role: event.currentTarget.value })}
			class="min-h-[38px] rounded-md border border-input-border bg-white px-3 text-[13px]"
		>
			<option value="">All roles</option><option>Super Admin</option><option>
				Legal Administrator
			</option><option>Support / Operations</option><option>Organization Admin</option><option>
				Read-only Auditor
			</option>
		</select><select
			aria-label="Filter by status"
			value={data.status}
			onchange={(event) => applyFilter({ status: event.currentTarget.value })}
			class="min-h-[38px] rounded-md border border-input-border bg-white px-3 text-[13px]"
		>
			<option value="">All statuses</option><option value="INVITED">Invited</option><option
				value="ACTIVE"
			>
				Active
			</option><option value="INACTIVE">Inactive</option>
		</select><select
			aria-label="Filter by organization"
			value={data.tenantId}
			onchange={(event) => applyFilter({ tenantId: event.currentTarget.value })}
			class="min-h-[38px] rounded-md border border-input-border bg-white px-3 text-[13px]"
		>
			<option value="">All organizations</option>{#each data.organizations as organization}<option
					value={organization.id}
				>
					{organization.name}
				</option>{/each}
		</select>
	</div>
	{#if data.loadError}<Alert variant="error">{data.loadError}</Alert>{:else if form?.error}<Alert
			variant="error"
		>
			{form.error}
		</Alert>{:else if form?.success}<Alert variant="success">
			User status updated.
		</Alert>{:else if form?.resendSuccess}<Alert variant="success">
			Invitation resent successfully.
		</Alert>{/if}
	<Card class="overflow-visible">
		<div class="hidden overflow-x-visible md:block">
			<table class="w-full text-left">
				<caption class="sr-only">Admin users</caption><thead
					class="border-b border-line bg-[#fafbfc] text-[11px] font-semibold tracking-[0.04em] text-muted uppercase"
				>
					<tr>
						<th class="px-4 py-3">User</th><th class="px-4 py-3">Role</th><th class="px-4 py-3">
							Organizations
						</th><th class="px-4 py-3">Status</th><th class="px-4 py-3">Created</th><th
							class="px-4 py-3 text-right"
						>
							Actions
						</th>
					</tr>
				</thead><tbody class="divide-y divide-line">
					{#each data.users as user (user.id)}<tr class="hover:bg-[#fbfcfe]">
							<td class="px-4 py-3.5">
								<div class="font-medium text-ink">{user.name}</div>
								<div class="text-[12px] text-muted">{user.email}</div>
							</td><td class="px-4 py-3.5 text-[12px] text-muted">{user.role}</td><td
								class="max-w-[250px] px-4 py-3.5 text-[12px] text-muted"
							>
								<div class="truncate">
									{user.organizations.map((item) => item.name).join(', ') || '-'}
								</div>
							</td><td class="px-4 py-3.5">
								<Badge
									variant={user.status === 'ACTIVE'
										? 'ok'
										: user.status === 'INVITED'
											? 'neutral'
											: 'danger'}
								>
									{user.status}
								</Badge>
							</td><td class="px-4 py-3.5 text-[12px] whitespace-nowrap text-muted">
								{formatDate(user.createdAt)}
							</td><td class="px-4 py-3.5 text-right">
								<details
									class="relative"
									data-user-action={user.id}
									ontoggle={() => closeOtherActionMenus(user.id)}
								>
									<summary
										class="ml-auto grid h-8 w-8 cursor-pointer list-none place-items-center rounded-md border border-input-border bg-white text-muted hover:bg-[#f5f7fa]"
										aria-label="User actions"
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
										class="absolute right-0 z-10 mt-1 w-40 rounded-md border border-line bg-white p-1 text-left shadow-lg"
									>
										<button
											type="button"
											class="block w-full rounded px-3 py-2 text-[12px] text-ink hover:bg-[#f5f7fa]"
											onclick={() =>
												(window.location.href = `${resolve('/(admin)/users')}/${user.id}`)}
										>
											Edit
										</button>{#if user.status === 'INVITED'}<button
												type="button"
												class="block w-full rounded px-3 py-2 text-left text-[12px] text-ink hover:bg-[#f5f7fa]"
												onclick={() => (pendingAction = { type: 'resend', user })}
											>
												Resend invite
											</button>{/if}{#if user.status === 'INACTIVE'}<button
												type="button"
												class="block w-full rounded px-3 py-2 text-left text-[12px] text-ink hover:bg-[#f5f7fa]"
												onclick={() => (pendingAction = { type: 'deactivate', user })}
											>
												Activate
											</button>{:else}<button
												type="button"
												class="block w-full rounded px-3 py-2 text-left text-[12px] text-danger hover:bg-danger-bg"
												onclick={() => (pendingAction = { type: 'deactivate', user })}
											>
												Deactivate
											</button>{/if}
									</div>
								</details>
							</td>
						</tr>{:else}<tr>
							<td colspan="6" class="px-4 py-16 text-center text-[13px] text-muted">
								No users match the current filters.
							</td>
						</tr>{/each}
				</tbody>
			</table>
		</div>
		<div class="divide-y divide-line md:hidden">
			{#each data.users as user (user.id)}<article class="grid gap-3 p-4">
					<div class="flex items-start justify-between gap-3">
						<div>
							<h3 class="font-medium text-ink">{user.name}</h3>
							<p class="text-[12px] text-muted">{user.email}</p>
						</div>
						<Badge
							variant={user.status === 'ACTIVE'
								? 'ok'
								: user.status === 'INVITED'
									? 'neutral'
									: 'danger'}
						>
							{user.status}
						</Badge>
					</div>
					<p class="text-[12px] text-muted">
						{user.organizations.map((item) => item.name).join(', ') || 'No organizations'}
					</p>
					<div class="flex justify-end">
						<button
							type="button"
							class="text-[12px] font-medium text-brand-blue"
							onclick={() => (window.location.href = `${resolve('/(admin)/users')}/${user.id}`)}
						>
							Edit user
						</button>
					</div>
				</article>{:else}<div class="px-4 py-16 text-center text-[13px] text-muted">
					No users match the current filters.
				</div>{/each}
		</div>
	</Card>
	{#if data.pagination && data.pagination.totalPages > 1}<nav
			class="flex items-center justify-between text-[12px] text-muted"
			aria-label="User pages"
		>
			<span>Page {data.pagination.page} of {data.pagination.totalPages}</span>
			<div class="flex gap-2">
				{#if data.pagination.hasPreviousPage}<a
						class="rounded-md border border-input-border bg-white px-3 py-1.5 font-medium text-ink"
						href={filterUrl({ page: String(data.pagination.previousPage) })}
					>
						Previous
					</a>{/if}{#if data.pagination.hasNextPage}<a
						class="rounded-md border border-input-border bg-white px-3 py-1.5 font-medium text-ink"
						href={filterUrl({ page: String(data.pagination.nextPage) })}
					>
						Next
					</a>{/if}
			</div>
		</nav>{/if}
</div>

{#if pendingAction}<div
		class="fixed inset-0 z-50 grid place-items-center bg-navy/45 px-4"
		role="presentation"
	>
		<div
			class="w-full max-w-md rounded-lg border border-line bg-white p-5 shadow-xl"
			role="dialog"
			aria-modal="true"
			aria-labelledby="user-action-title"
		>
			<h2 id="user-action-title" class="text-[17px] font-semibold text-ink">
				{pendingAction.type === 'resend'
					? 'Resend invitation?'
					: pendingAction.user.status === 'INACTIVE'
						? 'Activate user?'
						: 'Deactivate user?'}
			</h2>
			<p class="mt-2 text-[13px] leading-relaxed text-muted">
				{pendingAction.type === 'resend'
					? `A new temporary password will be sent to ${pendingAction.user.email}.`
					: pendingAction.user.status === 'INACTIVE'
						? `Allow ${pendingAction.user.name} to sign in again?`
						: `Deactivate ${pendingAction.user.name}? They will no longer be able to sign in.`}
			</p>
			<div class="mt-5 flex justify-end gap-2">
				<Button type="button" variant="secondary" onclick={() => (pendingAction = null)}>
					Cancel
				</Button>{#if pendingAction.type === 'resend'}<form
						method="POST"
						action="?/resendInvite"
						{@attach enhance(() => {
							return async ({ update }) => {
								await update();
								pendingAction = null;
							};
						})}
					>
						<input type="hidden" name="id" value={pendingAction.user.id} /><Button type="submit">
							Resend invite
						</Button>
					</form>{:else}<form
						method="POST"
						action="?/toggle"
						{@attach enhance(() => {
							return async ({ update }) => {
								await update();
								pendingAction = null;
							};
						})}
					>
						<input type="hidden" name="id" value={pendingAction.user.id} /><input
							type="hidden"
							name="status"
							value={pendingAction.user.status === 'INACTIVE' ? 'ACTIVE' : 'INACTIVE'}
						/><Button
							type="submit"
							variant={pendingAction.user.status === 'INACTIVE' ? 'primary' : 'danger'}
						>
							{pendingAction.user.status === 'INACTIVE' ? 'Activate user' : 'Deactivate user'}
						</Button>
					</form>{/if}
			</div>
		</div>
	</div>{/if}
