<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		variant?: 'primary' | 'secondary' | 'danger' | 'sidebar';
		size?: 'sm' | 'md';
		fullWidth?: boolean;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		fullWidth = false,
		type = 'button',
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const variantClasses: Record<NonNullable<Props['variant']>, string> = {
		primary: 'bg-brand-act border border-brand-act text-white hover:bg-brand-act-hover',
		secondary: 'bg-white border border-input-border text-ink hover:bg-[#f5f7fa]',
		danger: 'bg-white border border-[#efc2bd] text-danger hover:bg-danger-bg',
		sidebar: 'bg-navy-surface border border-navy-border text-[#dfe7f5] hover:bg-navy-border/50'
	};

	const sizeClasses: Record<NonNullable<Props['size']>, string> = {
		sm: 'min-h-[30px] px-2.5 py-1 text-[12px]',
		md: 'min-h-[38px] px-4 py-2 text-[13.5px]'
	};
</script>

<button
	{type}
	class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-light disabled:cursor-not-allowed disabled:opacity-50 {variantClasses[
		variant
	]} {sizeClasses[size]} {fullWidth ? 'w-full' : ''} {className}"
	{...rest}
>
	{@render children()}
</button>
