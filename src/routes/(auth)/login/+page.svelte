<script lang="ts">
	import { enhance } from '$app/forms';
	import { Alert, Button, TextField } from '#lib/components/ui/index.js';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Sign in — Provenance Admin</title>
</svelte:head>

<div class="mb-5">
	<h1 class="text-[20px] leading-tight font-semibold text-ink">Sign in</h1>
	<p class="mt-1 text-[13px] text-muted">
		Use your administrator credentials to access Legal &amp; Agreements.
	</p>
</div>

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
		id="email"
		name="email"
		type="email"
		label="Email address"
		autocomplete="email"
		required
		value={form?.email ?? ''}
		placeholder="name@company.com"
	/>

	<TextField
		id="password"
		name="password"
		type="password"
		label="Password"
		autocomplete="current-password"
		required
		placeholder="Enter your password"
	/>

	<Button type="submit" fullWidth disabled={submitting} class="mt-1">
		{submitting ? 'Signing in…' : 'Sign in'}
	</Button>
</form>
