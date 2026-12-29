<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import BrandMark from '#lib/components/BrandMark.svelte';
	import { LEGAL_NAV_ITEMS, PLATFORM_NAV_ITEMS } from '#lib/components/nav.constants.js';
	import { Button } from '#lib/components/ui/index.js';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	const initials = $derived(
		data.user.name
			.split(/\s+/)
			.filter(Boolean)
			.slice(0, 2)
			.map((part: string) => part[0]?.toUpperCase() ?? '')
			.join('') || 'U'
	);

	function isActive(href: string): boolean {
		const pathname = page.url.pathname;
		return pathname === href || pathname.startsWith(`${href}/`);
	}
</script>

<div class="grid min-h-screen grid-cols-1 lg:grid-cols-[244px_minmax(0,1fr)]">
	<aside
		aria-label="Main navigation"
		class="sticky top-0 flex flex-col overflow-y-auto bg-navy text-[#c3cde0] lg:h-screen"
	>
		<a
			href={resolve('/(admin)/dashboard')}
			class="flex items-center gap-2.5 px-[18px] pt-[18px] pb-3 text-[15px] font-semibold text-white"
		>
			<BrandMark size={24} />
			<span>Provenance Admin</span>
		</a>

		<nav class="flex-1 pb-4">
			<div
				class="px-[18px] pt-3.5 pb-1.5 text-[11px] font-semibold tracking-[0.05em] text-[#7c8aa8]"
			>
				PLATFORM
			</div>
			{#each PLATFORM_NAV_ITEMS as item (item.href)}
				<a
					href={resolve(item.route)}
					class="flex items-center gap-2.5 border-l-[3px] px-[18px] py-2 text-[13.5px] transition-colors {isActive(
						item.href
					)
						? 'border-l-brand-light bg-brand-act/30 text-white'
						: 'border-l-transparent text-[#c3cde0] hover:bg-white/5 hover:text-white'}"
				>
					<svg
						viewBox="0 0 24 24"
						width="16"
						height="16"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
						class="shrink-0"
					>
						<path d={item.icon} />
					</svg>
					<span>{item.label}</span>
				</a>
			{/each}

			<div class="px-[18px] pt-4 pb-1.5 text-[11px] font-semibold tracking-[0.05em] text-[#7c8aa8]">
				LEGAL &amp; AGREEMENTS
			</div>
			{#each LEGAL_NAV_ITEMS as item (item.href)}
				<a
					href={resolve(item.route)}
					class="flex items-center gap-2.5 border-l-[3px] px-[18px] py-2 text-[13.5px] transition-colors {isActive(
						item.href
					)
						? 'border-l-brand-light bg-brand-act/30 text-white'
						: 'border-l-transparent text-[#c3cde0] hover:bg-white/5 hover:text-white'}"
				>
					<svg
						viewBox="0 0 24 24"
						width="16"
						height="16"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
						class="shrink-0"
					>
						<path d={item.icon} />
					</svg>
					<span>{item.label}</span>
				</a>
			{/each}
		</nav>

		<div class="grid gap-2.5 border-t border-white/10 px-3.5 py-3">
			<div class="flex items-center gap-2.5 text-white">
				<span
					class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-blue text-[12px] font-semibold text-white"
				>
					{initials}
				</span>
				<div class="min-w-0">
					<div class="truncate text-[13px] font-semibold">{data.user.name}</div>
					<div class="truncate text-[11.5px] text-[#8a98b5]">{data.user.email}</div>
				</div>
			</div>

			<div class="flex items-center justify-between gap-2 text-[11.5px] text-[#8a98b5]">
				<span class="truncate">{data.user.role}</span>
				<a
					href="/change-password"
					class="shrink-0 transition-colors hover:text-white"
				>
					Change password
				</a>
			</div>

			<form method="POST" action="/logout">
				<Button type="submit" variant="sidebar" size="sm" fullWidth>Sign out</Button>
			</form>
		</div>
	</aside>

	<main class="flex min-w-0 flex-col bg-canvas">
		{@render children()}
	</main>
</div>
