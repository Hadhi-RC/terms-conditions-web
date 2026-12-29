<script lang="ts">
	import BrandMark from '#lib/components/BrandMark.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<div class="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-10">
	<div class="mb-6 flex items-center gap-2.5">
		<BrandMark size={28} />
		<div>
			<div class="text-[16px] leading-tight font-semibold text-navy">Provenance Admin</div>
			<div class="text-[12px] text-muted">Terms &amp; Conditions Portal</div>
		</div>
	</div>

	<div
		class="w-full max-w-[420px] rounded-[10px] border border-line bg-white p-7 shadow-[0_8px_24px_rgba(2,22,50,0.06)]"
	>
		{@render children()}
	</div>
</div>
