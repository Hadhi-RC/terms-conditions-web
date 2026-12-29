<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		title: string;
		subtitle?: string;
		actions?: Snippet;
	}

	let { title, subtitle, actions }: Props = $props();
</script>

<header class="flex flex-wrap items-center gap-3 border-b border-line bg-white px-6 py-4">
	<div class="min-w-0 flex-1">
		<h1 class="text-[20px] leading-tight font-semibold text-ink">{title}</h1>
		{#if subtitle}
			<p class="mt-0.5 text-[13px] text-muted">{subtitle}</p>
		{/if}
	</div>
	{#if actions}
		<div class="flex flex-wrap items-center gap-2">
			{@render actions()}
		</div>
	{/if}
</header>
