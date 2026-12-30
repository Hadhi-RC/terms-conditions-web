<script lang="ts">
	import { resolve } from '$app/paths';
	import { Alert, PageHeader } from '#lib/components/ui/index.js';
	import UserForm from '#lib/components/users/UserForm.svelte';
	import type { PageProps } from './$types';
	let { data, form }: PageProps = $props();
</script>

<svelte:head><title>Create user - Provenance Admin</title></svelte:head>
<PageHeader
	title="Create user"
	subtitle="Add a user and assign access to one or more organizations."
/>
<div class="px-4 py-5 sm:px-6">
	{#if data.loadError}<Alert variant="error">{data.loadError}</Alert>{:else if form?.success}<div
			class="mx-auto mb-5 max-w-5xl rounded-md border border-[#b9dfc9] bg-[#f0fbf4] px-4 py-3 text-[13px] text-[#176b35]"
		>
			<p class="font-medium">User created successfully.</p>
			{#if form.temporaryPassword}<p class="mt-1">
					Invitation email was not sent. Temporary password: <code
						class="rounded bg-white px-1.5 py-0.5 font-mono font-semibold"
					>
						{form.temporaryPassword}
					</code>
				</p>
				<p class="mt-1 text-[12px]">Copy this password now; it will not be shown again.</p>{:else}<p
					class="mt-1"
				>
					The invitation link was sent to the user.
				</p>{/if}<a
				class="mt-2 inline-block font-medium underline"
				href={resolve('/(admin)/users')}
			>
				Return to users
			</a>
		</div>{/if}<UserForm
		mode="create"
		organizations={data.organizations}
		error={data.loadError ?? form?.error}
	/>
</div>
