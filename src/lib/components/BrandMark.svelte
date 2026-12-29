<script lang="ts">
	let { size = 24 }: { size?: number } = $props();
	const height = $derived(Math.round((size * 29) / 26));
</script>

<svg width={size} {height} viewBox="0 0 26 29" aria-hidden="true" class="shrink-0">
	<path d="M13 1 2 5.2v8.3C2 20.6 6.7 25.8 13 28c6.3-2.2 11-7.4 11-14.5V5.2z" fill="#0D5AE5" />
	<path d="M13 4.2 5 7.3v6.2c0 5.3 3.4 9.3 8 11.1z" fill="#6EA8FF" opacity=".55" />
	<path
		d="M8.3 14.3l3.3 3.3 6.2-6.6"
		stroke="#fff"
		stroke-width="2.3"
		fill="none"
		stroke-linecap="round"
		stroke-linejoin="round"
	/>
</svg>
