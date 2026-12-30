<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { Alert, Button, Card, TextField } from '#lib/components/ui/index.js';

	export interface UserOrganization {
		id: string;
		name: string;
	}
	export interface UserFormValue {
		name: string;
		email: string;
		role: string;
		tenantIds: string[];
	}

	interface Props {
		mode: 'create' | 'edit';
		organizations: UserOrganization[];
		initial?: Partial<UserFormValue>;
		error?: string;
	}
	let { mode, organizations, initial, error }: Props = $props();
	let name = $state('');
	let email = $state('');
	let role = $state('Organization Admin');
	let selectedOrganizations = $state<string[]>([]);
	let sendInviteLink = $state(true);
	let submitting = $state(false);
	$effect(() => {
		name = initial?.name ?? '';
		email = initial?.email ?? '';
		role = initial?.role ?? 'Organization Admin';
		selectedOrganizations = initial?.tenantIds ?? [];
	});
	const roles = [
		'Super Admin',
		'Legal Administrator',
		'Support / Operations',
		'Organization Admin',
		'Read-only Auditor'
	];

	function toggleOrganization(id: string) {
		selectedOrganizations = selectedOrganizations.includes(id)
			? selectedOrganizations.filter((item) => item !== id)
			: [...selectedOrganizations, id];
	}
</script>

<div class="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
	<Card>
		<div class="border-b border-line px-5 py-4">
			<h2 class="text-[15px] font-semibold text-ink">User details</h2>
			<p class="mt-0.5 text-[12px] text-muted">
				Assign one or more active organizations to control user access.
			</p>
		</div>
		{#if error}<Alert variant="error" class="m-5 mb-0">{error}</Alert>{/if}
		<form
			method="POST"
			class="grid gap-4 p-5"
			{@attach enhance(() => {
				submitting = true;
				return async ({ update }) => {
					await update();
					submitting = false;
				};
			})}
		>
			<TextField id="name" name="name" label="Full name" bind:value={name} required />
			<TextField
				id="email"
				name="email"
				label="Email address"
				type="email"
				bind:value={email}
				required
			/>
			<div>
				<label for="role" class="mb-1 block text-[12.5px] font-medium text-ink">Role</label><select
					id="role"
					name="role"
					bind:value={role}
					class="min-h-[38px] w-full rounded-md border border-input-border bg-white px-3 text-[14px] focus:outline-2 focus:outline-brand-light"
				>
					{#each roles as option}<option value={option}>{option}</option>{/each}
				</select>
			</div>
			<div>
				<div class="mb-2 flex items-center justify-between">
					<span class="text-[12.5px] font-medium text-ink">Organization access</span><span
						class="text-[11.5px] text-muted"
					>
						{selectedOrganizations.length} selected
					</span>
				</div>
				<div
					class="grid gap-2 rounded-md border border-input-border bg-[#fafbfc] p-3 sm:grid-cols-2"
				>
					{#each organizations as organization (organization.id)}<label
							class="flex cursor-pointer items-start gap-2 rounded-md p-2 hover:bg-white"
						>
							<input
								type="checkbox"
								name="tenantIds"
								value={organization.id}
								checked={selectedOrganizations.includes(organization.id)}
								onchange={() => toggleOrganization(organization.id)}
								class="mt-0.5 h-4 w-4 accent-brand-act"
							/><span class="text-[13px] text-ink">{organization.name}</span>
						</label>{:else}<p class="col-span-full text-[12.5px] text-muted">
							No active organizations are available.
						</p>{/each}
				</div>
			</div>
			{#if mode === 'create'}<label
					class="flex items-start gap-2 rounded-md border border-[#cddcfb] bg-brand-tint/35 p-3"
				>
					<input
						type="checkbox"
						name="sendInviteLink"
						value="true"
						bind:checked={sendInviteLink}
						class="mt-0.5 h-4 w-4 accent-brand-act"
					/><span>
						<span class="block text-[12.5px] font-medium text-ink">Send invite link</span><span
							class="mt-0.5 block text-[11.5px] text-muted"
						>
							Email the direct login link and temporary password after creation.
						</span>
					</span>
				</label>{/if}
			<div class="flex flex-wrap gap-2 border-t border-line pt-4">
				<Button type="submit" disabled={submitting || selectedOrganizations.length === 0}>
					{submitting ? 'Saving…' : mode === 'create' ? 'Create user' : 'Save changes'}
				</Button><a
					href={resolve('/(admin)/users')}
					class="inline-flex min-h-[38px] items-center rounded-md border border-input-border bg-white px-4 py-2 text-[13.5px] font-medium text-ink hover:bg-[#f5f7fa]"
				>
					Cancel
				</a>
			</div>
		</form>
	</Card>
	<aside class="self-start rounded-lg border border-[#cddcfb] bg-brand-tint/45 p-4">
		<h2 class="text-[14px] font-semibold text-ink">Access guidance</h2>
		<ul class="mt-3 grid gap-3 text-[12.5px] leading-relaxed text-muted">
			<li>
				<span class="font-medium text-ink">Organization Admin</span> can manage users inside assigned
				organizations.
			</li>
			<li>
				<span class="font-medium text-ink">Read-only Auditor</span> can view records but cannot manage
				users.
			</li>
			<li>Users must change their temporary password after first login.</li>
		</ul>
	</aside>
</div>
