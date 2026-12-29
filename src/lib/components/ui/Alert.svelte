<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'error' | 'warning' | 'info' | 'success';
		class?: string;
		children: Snippet;
	}

	let { variant = 'info', class: className = '', children }: Props = $props();

	const variantClasses: Record<NonNullable<Props['variant']>, string> = {
		error: 'bg-danger-bg border-danger/25 text-danger',
		warning: 'bg-warn-bg border-warn/25 text-warn',
		info: 'bg-brand-tint border-[#cddcfb] text-[#18336e]',
		success: 'bg-ok-bg border-ok/25 text-ok'
	};
</script>

<div
	role={variant === 'error' ? 'alert' : undefined}
	class="rounded-md border px-3 py-2 text-[12.5px] {variantClasses[variant]} {className}"
>
	{@render children()}
</div>
