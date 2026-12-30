<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import { Alert, Button, Card, TextField } from '#lib/components/ui/index.js';

	interface Props {
		mode: 'create' | 'edit';
		accountId?: string | null;
		error?: string;
		initial?: {
			name?: string | null;
			legalName?: string | null;
			address?: string | null;
			description?: string | null;
		};
	}

	let { mode, accountId = '', error, initial }: Props = $props();
	let submitting = $state(false);
	let name = $state('');
	let legalName = $state('');
	let address = $state('');
	let description = $state('');

	$effect(() => {
		if (initial) {
			name = initial.name ?? '';
			legalName = initial.legalName ?? '';
			address = initial.address ?? '';
			description = initial.description ?? '';
		}
	});
</script>

<div
	class="mx-auto grid max-w-5xl gap-5 {mode === 'create'
		? 'lg:grid-cols-[minmax(0,1fr)_280px]'
		: 'lg:max-w-3xl'}"
>
	<Card>
		<div class="border-b border-line px-5 py-4">
			<h2 class="text-[15px] font-semibold text-ink">Organization details</h2>
			<p class="mt-0.5 text-[12px] text-muted">
				{mode === 'create'
					? 'Fields marked required must be completed to create the organization.'
					: `Account ID ${accountId} cannot be changed.`}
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
			<TextField id="name" name="name" label="Organization name" bind:value={name} required />
			<TextField id="legalName" name="legalName" label="Legal name" bind:value={legalName} />
			<div>
				<label class="mb-1 block text-[12.5px] font-medium text-ink" for="address">Address</label>
				<textarea
					id="address"
					name="address"
					bind:value={address}
					rows="3"
					class="w-full resize-y rounded-md border border-input-border bg-white px-3 py-2 text-[14px] outline-none focus:border-brand-act focus:ring-2 focus:ring-brand-act/15"
					placeholder="Registered or primary business address"></textarea>
			</div>
			<div>
				<div class="mb-1 flex items-center justify-between">
					<label class="block text-[12.5px] font-medium text-ink" for="description">
						Description
					</label>
					<span class="text-[11px] text-muted">{description.length}/500</span>
				</div>
				<textarea
					id="description"
					name="description"
					bind:value={description}
					maxlength="500"
					rows="4"
					class="w-full resize-y rounded-md border border-input-border bg-white px-3 py-2 text-[14px] outline-none focus:border-brand-act focus:ring-2 focus:ring-brand-act/15"
					placeholder="Briefly describe this organization"></textarea>
			</div>
			<div class="flex flex-wrap gap-2 border-t border-line pt-4">
				<Button type="submit" disabled={submitting}>
					{submitting
						? mode === 'create'
							? 'Creating organization…'
							: 'Saving…'
						: mode === 'create'
							? 'Create organization'
							: 'Save changes'}
				</Button>
				<a
					href={resolve('/(admin)/organizations')}
					class="inline-flex min-h-[38px] items-center rounded-md border border-input-border bg-white px-4 py-2 text-[13.5px] font-medium text-ink hover:bg-[#f5f7fa]"
				>
					Cancel
				</a>
			</div>
		</form>
	</Card>

	{#if mode === 'create'}
		<aside class="self-start rounded-lg border border-[#cddcfb] bg-brand-tint/45 p-4">
			<div
				class="mb-3 grid h-9 w-9 place-items-center rounded-full bg-white text-brand-blue"
				aria-hidden="true"
			>
				<svg
					viewBox="0 0 24 24"
					class="h-5 w-5"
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
			<h2 class="text-[14px] font-semibold text-ink">What happens next?</h2>
			<ul class="mt-3 grid gap-3 text-[12.5px] leading-relaxed text-muted">
				<li>
					<span class="font-medium text-ink">1. Review</span> — Confirm the organization profile.
				</li>
				<li>
					<span class="font-medium text-ink">2. Invite admins</span> — Give people the right role and
					organization access.
				</li>
				<li>
					<span class="font-medium text-ink">3. Add agreements</span> — Build the legal content this organization
					needs.
				</li>
			</ul>
		</aside>
	{/if}
</div>
