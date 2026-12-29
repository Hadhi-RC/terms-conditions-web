<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		padded?: boolean;
		class?: string;
		children: Snippet;
	}

	let { padded = false, class: className = '', children }: Props = $props();
</script>

<div class="rounded-lg border border-line bg-white {padded ? 'p-4' : ''} {className}">
	{@render children()}
</div>
