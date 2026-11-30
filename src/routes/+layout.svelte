<script lang="ts">
	import '../lib/css/global.css';
	import favicon from '#lib/assets/favicon.svg';
	import Navbar from '../lib/components/Navbar.svelte';
	import Footer from '../lib/components/Footer.svelte';
	import { preferences } from '../lib/stores/preferences.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	let cursorX = $state(-500);
	let cursorY = $state(-500);
	let cursorVisible = $state(false);

	$effect(() => {
		preferences.init();
	});

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType === 'touch') return;
		cursorX = event.clientX;
		cursorY = event.clientY;
		if (!cursorVisible) cursorVisible = true;
	}
</script>

<svelte:window onpointermove={handlePointerMove} />

<svelte:head>
	<title>Cristian Uribe | Software Developer</title>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/site.webmanifest" />
</svelte:head>

<div
	class="cursor-glow"
	style:left="{cursorX}px"
	style:top="{cursorY}px"
	style:opacity={cursorVisible ? 1 : 0}
	aria-hidden="true"
></div>

<Navbar />
<main>
	{@render children()}
</main>
<Footer />
