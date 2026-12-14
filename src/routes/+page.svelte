<script lang="ts">
	import '../lib/css/hero.css';
	import { onMount } from 'svelte';
	// @ts-expect-error vite-imagetools query
	import profilePhoto from '#lib/assets/Profile.webp?w=400&format=webp&quality=75';
	import TechMarquee from '../lib/components/TechMarquee.svelte';
	import About from '../lib/components/About.svelte';
	import Experience from '../lib/components/Experience.svelte';
	import Projects from '../lib/components/Projects.svelte';
	import Skills from '../lib/components/Skills.svelte';
	import Education from '../lib/components/Education.svelte';
	import Contact from '../lib/components/Contact.svelte';
	import { preferences } from '../lib/stores/preferences.svelte';
	import { translations } from '../lib/data/translations';
	import Icon from '@iconify/svelte';

	const roles = [
		'Software Developer',
		'Frontend Developer',
		'Svelte',
		'C# & ASP.NET',
		'SQL',
		'Java'
	];

	let typedText = $state('');
	let isMounted = $state(false);
	let imageLoaded = $state(false);
	let imageError = $state(false);
	let imgElement = $state<HTMLImageElement | null>(null);

	let targetX = 0;
	let targetY = 0;
	let currentX = $state(0);
	let currentY = $state(0);

	function isParallaxDisabled() {
		return (
			typeof window !== 'undefined' &&
			(window.innerWidth <= 1024 || window.matchMedia('(pointer: coarse)').matches)
		);
	}

	function handleHeroMouseMove(event: MouseEvent) {
		if (isParallaxDisabled()) {
			targetX = 0;
			targetY = 0;
			return;
		}
		const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
		const normX = (event.clientX - rect.left) / rect.width - 0.5;
		const normY = (event.clientY - rect.top) / rect.height - 0.5;

		targetX = -normX * 18;
		targetY = -normY * 18;
	}

	function handleHeroMouseLeave() {
		targetX = 0;
		targetY = 0;
	}

	const t = $derived(translations[preferences.lang].hero);

	onMount(() => {
		isMounted = true;

		if (imgElement && imgElement.complete && imgElement.naturalWidth > 0) {
			imageLoaded = true;
		}

		let roleIndex = 0;
		let charIndex = 0;
		let isDeleting = false;
		let timerId: ReturnType<typeof setTimeout>;

		const tick = () => {
			const currentRole = roles[roleIndex];

			if (!isDeleting) {
				charIndex += 1;
				typedText = currentRole.slice(0, charIndex);

				if (charIndex === currentRole.length) {
					isDeleting = true;
					timerId = setTimeout(tick, 1400);
					return;
				}
				timerId = setTimeout(tick, 75);
			} else {
				charIndex -= 1;
				typedText = currentRole.slice(0, charIndex);

				if (charIndex === 0) {
					isDeleting = false;
					roleIndex = (roleIndex + 1) % roles.length;
					timerId = setTimeout(tick, 320);
					return;
				}
				timerId = setTimeout(tick, 42);
			}
		};

		timerId = setTimeout(tick, 400);

		let rafId: number | undefined;
		if (
			typeof window !== 'undefined' &&
			window.matchMedia('(pointer: fine)').matches &&
			window.innerWidth > 1024
		) {
			const animatePhoto = () => {
				if (isParallaxDisabled()) {
					targetX = 0;
					targetY = 0;
					currentX = 0;
					currentY = 0;
				} else {
					currentX += (targetX - currentX) * 0.07;
					currentY += (targetY - currentY) * 0.07;
				}
				rafId = requestAnimationFrame(animatePhoto);
			};
			rafId = requestAnimationFrame(animatePhoto);
		}

		return () => {
			clearTimeout(timerId);
			if (rafId !== undefined) cancelAnimationFrame(rafId);
		};
	});
</script>

<svelte:head>
	<link rel="preload" as="image" href={profilePhoto} fetchpriority="high" />
</svelte:head>

<section
	id="top"
	class="hero"
	role="presentation"
	onmousemove={handleHeroMouseMove}
	onmouseleave={handleHeroMouseLeave}
>
	<div class="hero-container">
		<div class="hero-content">
			<h1 class="hero-title">
				<span class="hero-title-line hero-title-first">Cristian</span>
				<span class="hero-title-line hero-title-last">Uribe Posada</span>
			</h1>

			{#if isMounted}
				<div class="hero-terminal" aria-live="polite">
					<span class="terminal-prefix">&gt;</span>
					<span class="terminal-text">{typedText}</span>
					<span class="terminal-cursor" aria-hidden="true"></span>
				</div>
			{:else}
				<div class="hero-terminal skeleton" style="width: 210px;" aria-hidden="true"></div>
			{/if}

			<p class="hero-description">
				{t.description}
			</p>

			<div class="hero-actions">
				<a href="#proyectos" class="btn-primary">
					<span>{t.viewProjects}</span>
					<span class="btn-arrow" aria-hidden="true">→</span>
				</a>

				<a
					href="/HV_Cristian_Uribe_Posada_Desarrollador.pdf"
					download="HV_Cristian_Uribe_Posada_Desarrollador.pdf"
					class="btn-secondary"
				>
					<span aria-hidden="true"><Icon icon="lucide:download" width="18" height="18" /></span>
					<span>{t.downloadCv}</span>
				</a>
			</div>

			<div class="hero-socials">
				<a
					href="https://github.com/CristianUribePosada"
					target="_blank"
					rel="noopener noreferrer"
					class="social-btn"
					aria-label={t.social.github}
				>
					<span aria-hidden="true"><Icon icon="mdi:github" width="22" height="22" /></span>
				</a>

				<a
					href="https://www.linkedin.com/in/cristian-uribe-posada/"
					target="_blank"
					rel="noopener noreferrer"
					class="social-btn"
					aria-label={t.social.linkedin}
				>
					<span aria-hidden="true"><Icon icon="mdi:linkedin" width="22" height="22" /></span>
				</a>

				<a
					href="mailto:cristianuribeposada4@gmail.com"
					target="_blank"
					rel="noopener noreferrer"
					class="social-btn"
					aria-label={t.social.email}
				>
					<span aria-hidden="true"><Icon icon="lucide:mail" width="22" height="22" /></span>
				</a>
			</div>
		</div>

		<div class="hero-media">
			<div class="hero-photo-wrapper">
				<div class="hero-photo-backdrop" aria-hidden="true"></div>
				<div
					class="hero-photo-frame"
					style="transform: translate3d({currentX.toFixed(2)}px, {currentY.toFixed(2)}px, 0);"
				>
					{#if !imageLoaded && !imageError}
						<div class="skeleton hero-photo-skeleton" aria-hidden="true"></div>
					{/if}

					{#if !imageError}
						<img
							bind:this={imgElement}
							src={profilePhoto}
							alt={t.photoAlt}
							width="400"
							height="500"
							loading="eager"
							fetchpriority="high"
							decoding="sync"
							class="hero-photo"
							class:loaded={imageLoaded}
							onload={() => (imageLoaded = true)}
							onerror={() => (imageError = true)}
						/>
					{:else}
						<div class="hero-photo-fallback" aria-label={t.photoAlt}>CU</div>
					{/if}
				</div>

				<div
					class="hero-availability-card"
					style="transform: translate3d({currentX.toFixed(2)}px, {currentY.toFixed(2)}px, 0);"
				>
					<span class="availability-dot" aria-hidden="true"></span>
					<div class="availability-text">
						<span class="availability-title">{t.availableTitle}</span>
						<span class="availability-subtitle">{t.availableSubtitle}</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<TechMarquee />

<About />

<Experience />

<Projects />

<Skills />

<Education />

<Contact />
