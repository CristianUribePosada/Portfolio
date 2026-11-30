<script lang="ts">
	import '../css/about.css';
	import { onMount } from 'svelte';
	import { preferences } from '../stores/preferences.svelte';
	import { translations } from '../data/translations';

	const about = $derived(translations[preferences.lang].about);

	let metricsContainer = $state<HTMLDivElement | null>(null);
	let metricExperience = $state(1);
	let metricProjects = $state(1);
	let metricCourses = $state(1);
	let metricsAnimated = false;

	function reveal(node: HTMLElement, delay = 0) {
		node.classList.add('reveal');
		if (delay > 0) {
			node.style.transitionDelay = `${delay}ms`;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.classList.add('revealed');
						observer.unobserve(node);
					}
				}
			},
			{ threshold: 0.15 }
		);

		observer.observe(node);

		return {
			destroy() {
				observer.disconnect();
			}
		};
	}

	function animateCounters() {
		if (metricsAnimated) return;
		metricsAnimated = true;

		const duration = 1500;
		const start = performance.now();

		const step = (now: number) => {
			const progress = Math.min((now - start) / duration, 1);
			const eased = 1 - Math.pow(1 - progress, 3);

			metricExperience = Math.max(1, Math.round(1 + (6 - 1) * eased));
			metricProjects = Math.max(1, Math.round(1 + (4 - 1) * eased));
			metricCourses = Math.max(1, Math.round(1 + (2 - 1) * eased));

			if (progress < 1) {
				requestAnimationFrame(step);
			}
		};

		requestAnimationFrame(step);
	}

	onMount(() => {
		let metricsObserver: IntersectionObserver | undefined;
		if (metricsContainer) {
			metricsObserver = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						if (entry.isIntersecting) {
							animateCounters();
							metricsObserver?.disconnect();
						}
					}
				},
				{ threshold: 0.15 }
			);
			metricsObserver.observe(metricsContainer);
		}

		return () => {
			metricsObserver?.disconnect();
		};
	});
</script>

<section id="sobre-mi" class="about-section">
	<header class="about-header" use:reveal={0}>
		<span class="about-badge">{about.badge}</span>
		<h2 class="about-title">{about.title}</h2>
	</header>

	<div class="about-grid">
		<div class="about-profile" use:reveal={100}>
			<p class="about-subtitle">{about.subtitle}</p>
			<p class="about-description">{about.description}</p>

			<div bind:this={metricsContainer} class="about-metrics" use:reveal={180}>
				<div class="metric-card">
					<span class="metric-value">{metricExperience}</span>
					<span class="metric-label">{about.metrics.experience}</span>
				</div>
				<div class="metric-card">
					<span class="metric-value">{metricProjects}</span>
					<span class="metric-label">{about.metrics.projects}</span>
				</div>
				<div class="metric-card">
					<span class="metric-value">{metricCourses}</span>
					<span class="metric-label">{about.metrics.courses}</span>
				</div>
			</div>
		</div>

		<div class="about-timeline">
			{#each about.timeline as item, index (item.period + item.role)}
				<article class="timeline-item" class:current={item.current} use:reveal={120 + index * 90}>
					<span class="timeline-node" aria-hidden="true"></span>
					<span class="timeline-period">{item.period}</span>
					<h3 class="timeline-role">{item.role}</h3>
					<p class="timeline-detail">{item.detail}</p>
				</article>
			{/each}
		</div>
	</div>
</section>
