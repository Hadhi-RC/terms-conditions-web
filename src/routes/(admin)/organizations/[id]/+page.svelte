<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { Alert, Badge, Button, Card } from '#lib/components/ui/index.js';
	import type { PageProps } from './$types';
	import type { OrganizationUser } from './+page.server';
	let { data, form }: PageProps = $props();
	let showInvite = $state(false);
	let pendingResendUser = $state<OrganizationUser | null>(null);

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
				<div class="flex flex-wrap items-start justify-between gap-3">
					<div>
						<h2 class="text-[15px] font-semibold text-ink">Users</h2>
						<p class="mt-1 text-[12.5px] text-muted">Users belonging to this organization.</p>
					</div>
					<Button type="button" size="sm" onclick={() => (showInvite = !showInvite)}>
						{showInvite ? 'Close' : 'Invite user'}
					</Button>
				</div>
				{#if form?.inviteSuccess}<div
						class="mt-4 rounded-md border border-[#b9dfc9] bg-[#f0fbf4] px-3 py-2 text-[12.5px] text-[#176b35]"
					>
						Invitation sent successfully.
					</div>{/if}
				{#if form?.inviteError}<div
						class="mt-4 rounded-md border border-[#efc2bd] bg-danger-bg px-3 py-2 text-[12.5px] text-danger"
					>
						{form.inviteError}
					</div>{/if}
				{#if form?.resendSuccess}<div
						class="mt-4 rounded-md border border-[#b9dfc9] bg-[#f0fbf4] px-3 py-2 text-[12.5px] text-[#176b35]"
					>
						Invitation resent successfully.
					</div>{/if}
				{#if showInvite}
					<form
						method="POST"
						action="?/invite"
						class="mt-4 grid gap-3 rounded-md border border-line bg-[#fafbfc] p-4 sm:grid-cols-2"
					>
						<div>
							<label for="invite-name" class="mb-1 block text-[12.5px] font-medium text-ink">
								Name
							</label><input
								id="invite-name"
								name="name"
								required
								class="min-h-[38px] w-full rounded-md border border-input-border bg-white px-3 text-[13px] focus:outline-2 focus:outline-brand-light"
							/>
						</div>
						<div>
							<label for="invite-email" class="mb-1 block text-[12.5px] font-medium text-ink">
								Email address
							</label><input
								id="invite-email"
								name="email"
								type="email"
								required
								class="min-h-[38px] w-full rounded-md border border-input-border bg-white px-3 text-[13px] focus:outline-2 focus:outline-brand-light"
							/>
						</div>
						<div>
							<label for="invite-role" class="mb-1 block text-[12.5px] font-medium text-ink">
								Role
							</label><select
								id="invite-role"
								name="role"
								class="min-h-[38px] w-full rounded-md border border-input-border bg-white px-3 text-[13px] focus:outline-2 focus:outline-brand-light"
							>
								<option>Organization Admin</option><option>Legal Administrator</option><option>
									Support / Operations
								</option><option>Read-only Auditor</option>
							</select>
						</div>
						<div class="flex items-end"><Button type="submit">Send invitation</Button></div>
					</form>
				{/if}
				{#if data.usersError}<div
						class="mt-4 rounded-md border border-[#efc2bd] bg-danger-bg px-3 py-2 text-[12.5px] text-danger"
					>
						{data.usersError}
					</div>{/if}
				<div class="mt-4 overflow-x-auto">
					<table class="w-full min-w-[560px] text-left text-[12.5px]">
						<caption class="sr-only">Organization users</caption><thead
							class="border-b border-line text-[11px] font-semibold tracking-[0.04em] text-muted uppercase"
						>
							<tr>
								<th class="px-3 py-2">User</th><th class="px-3 py-2">Role</th><th class="px-3 py-2">
									Status
								</th><th class="px-3 py-2">Created</th><th class="px-3 py-2 text-right">Actions</th>
							</tr>
						</thead><tbody class="divide-y divide-line">
							{#each data.users as user (user.id)}<tr>
									<td class="px-3 py-3">
										<div class="font-medium text-ink">{user.name}</div>
										<div class="text-muted">{user.email}</div>
									</td><td class="px-3 py-3 text-muted">{user.role}</td><td
										class="px-3 py-3 text-muted"
									>
										{user.status}
									</td><td class="px-3 py-3 text-muted">{formatDate(user.createdAt)}</td><td
										class="px-3 py-3 text-right"
									>
										{#if user.status === 'INVITED'}<button
												type="button"
												class="text-[12px] font-medium text-brand-blue hover:text-ink"
												onclick={() => (pendingResendUser = user)}
											>
												Resend invite
											</button>{:else}<span class="text-muted">-</span>{/if}
									</td>
								</tr>{:else}<tr>
									<td colspan="5" class="px-3 py-8 text-center text-muted">
										No users have been invited to this organization yet.
									</td>
								</tr>{/each}
						</tbody>
					</table>
				</div>
			</Card>
		</div>
		<Card class="h-fit p-5">
			<h2 class="text-[15px] font-semibold text-ink">Settings</h2>
			<div class="mt-4 divide-y divide-line text-[13px]">
			</div>
		</Card>
	</div>
{/if}

{#if pendingResendUser}
	<div class="fixed inset-0 z-50 grid place-items-center bg-navy/45 px-4" role="presentation">
		<div
			class="w-full max-w-md rounded-lg border border-line bg-white p-5 shadow-xl"
			role="dialog"
			aria-modal="true"
			aria-labelledby="resend-invite-title"
		>
			<h2 id="resend-invite-title" class="text-[17px] font-semibold text-ink">
				Resend invitation?
			</h2>
			<p class="mt-2 text-[13px] leading-relaxed text-muted">
				A new temporary password will be generated and sent to <span class="font-medium text-ink">
					{pendingResendUser.email}
				</span>. The previous temporary password will stop working.
			</p>
			<div class="mt-5 flex justify-end gap-2">
				<Button type="button" variant="secondary" onclick={() => (pendingResendUser = null)}>
					Cancel
				</Button>
				<form
					method="POST"
					action="?/resendInvite"
					{@attach enhance(() => {
						return async ({ update }) => {
							await update();
							pendingResendUser = null;
						};
					})}
				>
					<input type="hidden" name="userId" value={pendingResendUser.id} />
					<Button type="submit">Resend invite</Button>
				</form>
			</div>
		</div>
	</div>
{/if}
