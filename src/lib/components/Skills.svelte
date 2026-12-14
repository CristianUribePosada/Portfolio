<script lang="ts">
	import '../css/skills.css';
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';
	import { preferences } from '../stores/preferences.svelte';
	import { skillsData } from '../data/skills';

	const section = $derived(skillsData[preferences.lang]);
	let layersContainer = $state<HTMLDivElement | null>(null);
	let iconsReady = $state(false);

	onMount(() => {
		if (!layersContainer) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					iconsReady = true;
					observer.disconnect();
				}
			},
			{ rootMargin: '200px' }
		);
		observer.observe(layersContainer);
		return () => observer.disconnect();
	});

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
</script>

<section id="habilidades" class="skills-section">
	<header class="skills-header" use:reveal={0}>
		<span class="skills-badge">{section.badge}</span>
		<h2 class="skills-title">{section.title}</h2>
	</header>

	<div bind:this={layersContainer} class="skills-layers">
		{#each section.layers as layer, index (layer.code)}
			<div class="skill-row" use:reveal={80 + index * 70}>
				<div class="skill-category">
					<span class="skill-code-badge">{layer.code}</span>
					<span class="skill-category-name">{layer.category}</span>
				</div>

				<div class="skill-items">
					{#each layer.items as item (item.name)}
						<span class="skill-pill">
							{#if iconsReady}
								<Icon
									icon={item.icon}
									width="16"
									height="16"
									style={item.color ? `color: ${item.color}` : ''}
								/>
							{/if}
							<span>{item.name}</span>
						</span>
					{/each}
				</div>
			</div>
		{/each}
	</div>

	<p class="skills-note" use:reveal={200}>{section.note}</p>
</section>
