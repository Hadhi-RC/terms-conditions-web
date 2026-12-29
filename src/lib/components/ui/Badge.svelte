<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'blue' | 'ok' | 'warn' | 'danger' | 'neutral';
		class?: string;
		children: Snippet;
	}

	let { variant = 'neutral', class: className = '', children }: Props = $props();

	const variantClasses: Record<NonNullable<Props['variant']>, string> = {
		blue: 'bg-brand-tint text-brand-blue',
		ok: 'bg-ok-bg text-ok',
		warn: 'bg-warn-bg text-warn',
		danger: 'bg-danger-bg text-danger',
		neutral: 'bg-[#eef1f5] text-[#465166]'
	};
</script>

<span
	class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-medium whitespace-nowrap {variantClasses[
		variant
	]} {className}"
>
	<span class="h-1.5 w-1.5 rounded-full bg-current opacity-80"></span>
	{@render children()}
</span>
