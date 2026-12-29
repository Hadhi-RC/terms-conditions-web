<script lang="ts">
	import { enhance } from '$app/forms';
	import { Alert, Button, TextField } from '#lib/components/ui/index.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Change password — Provenance Admin</title>
</svelte:head>

<div class="mb-5">
	<h1 class="text-[20px] leading-tight font-semibold text-ink">Change password</h1>
	<p class="mt-1 text-[13px] text-muted">
		Update the password for <span class="font-medium text-ink">{data.email}</span>.
	</p>
</div>

{#if data.mustChangePassword}
	<Alert variant="warning" class="mb-4">
		You must change your temporary password before continuing to the dashboard.
	</Alert>
{/if}

{#if form?.error}
	<Alert variant="error" class="mb-4">{form.error}</Alert>
{/if}

<form
	method="POST"
	class="grid gap-4"
	{@attach enhance(() => {
		submitting = true;
		return async ({ update }) => {
			await update();
			submitting = false;
		};
	})}
>
	<TextField
		id="currentPassword"
		name="currentPassword"
		type="password"
		label="Current password"
		autocomplete="current-password"
		required
	/>

	<TextField
		id="newPassword"
		name="newPassword"
		type="password"
		label="New password"
		autocomplete="new-password"
		minlength={8}
		required
		hint="Must be at least 8 characters."
	/>

	<TextField
		id="confirmPassword"
		name="confirmPassword"
		type="password"
		label="Confirm new password"
		autocomplete="new-password"
		minlength={8}
		required
	/>

	<Button type="submit" fullWidth disabled={submitting} class="mt-1">
		{submitting ? 'Updating password…' : 'Update password'}
	</Button>
</form>

<form method="POST" action="/logout" class="mt-5 border-t border-line pt-4 text-center">
	<button type="submit" class="cursor-pointer text-[12.5px] font-medium text-muted hover:text-ink">
		Sign out
	</button>
</form>
