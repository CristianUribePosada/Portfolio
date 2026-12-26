<script lang="ts">
	import '../lib/css/global.css';
	import favicon from '#lib/assets/favicon.svg';
	import Navbar from '../lib/components/Navbar.svelte';
	import Footer from '../lib/components/Footer.svelte';
	import { preferences } from '../lib/stores/preferences.svelte';
	import { page } from '$app/state';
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
	<meta
		name="description"
		content="Portafolio de Cristian Uribe, Desarrollador de Software enfocado en aplicaciones web rápidas, interfaces modernas y bases de datos."
	/>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/site.webmanifest" />
	<link rel="canonical" href={`https://cristianuribe.dev${page.url.pathname}`} />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:url" content={`https://cristianuribe.dev${page.url.pathname}`} />
	<meta property="og:title" content="Cristian Uribe | Software Developer" />
	<meta
		property="og:description"
		content="Portafolio profesional de Cristian Uribe, Desarrollador de Software enfocado en aplicaciones web rápidas, interfaces responsivas e integraciones de bases de datos."
	/>
	<meta property="og:image" content="https://cristianuribe.dev/og-banner.jpg" />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Cristian Uribe - Software Developer Portfolio" />

	<!-- Twitter Cards -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Cristian Uribe | Software Developer" />
	<meta
		name="twitter:description"
		content="Portafolio profesional de Cristian Uribe, Desarrollador de Software enfocado en aplicaciones web rápidas, interfaces responsivas e integraciones de bases de datos."
	/>
	<meta name="twitter:image" content="https://cristianuribe.dev/og-banner.jpg" />
	<meta name="twitter:image:alt" content="Cristian Uribe - Software Developer Portfolio" />

	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Cristian Uribe Posada',
		jobTitle: 'Software Developer',
		url: 'https://cristianuribe.dev',
		sameAs: [
			'https://github.com/CristianUribePosada',
			'https://www.linkedin.com/in/cristian-uribe-posada/'
		]
	})}</script>`}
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
