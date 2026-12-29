<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	interface Props extends HTMLInputAttributes {
		id: string;
		label: string;
		hint?: string;
	}

	let { id, label, hint, class: className = '', ...rest }: Props = $props();
</script>

<div>
	<label for={id} class="mb-1 block text-[12.5px] font-medium text-ink">
		{label}
	</label>
	<input
		{id}
		class="min-h-[38px] w-full rounded-md border border-input-border bg-white px-3 py-2 text-[14px] focus:outline-2 focus:outline-offset-1 focus:outline-brand-light {className}"
		{...rest}
	/>
	{#if hint}
		<p class="mt-1 text-[11.5px] text-muted">{hint}</p>
	{/if}
</div>
