<script lang="ts">
	import '../css/experience.css';
	import Icon from '@iconify/svelte';
	import { preferences } from '../stores/preferences.svelte';
	import { experienceData } from '../data/experience';

	let activeIndex = $state(0);

	const section = $derived(experienceData[preferences.lang]);
	const activeItem = $derived(section.items[activeIndex] ?? section.items[0]);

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

<section id="experiencia" class="experience-section">
	<header class="experience-header" use:reveal={0}>
		<span class="experience-badge">{section.badge}</span>
		<h2 class="experience-title">{section.title}</h2>
	</header>

	<div class="experience-layout" use:reveal={100}>
		<div class="experience-tabs" role="tablist" aria-label={section.badge}>
			{#each section.items as item, index (item.id)}
				<button
					type="button"
					role="tab"
					class="experience-tab"
					class:active={activeIndex === index}
					aria-selected={activeIndex === index}
					onclick={() => (activeIndex = index)}
				>
					<span class="experience-tab-role">{item.tabRole}</span>
					<span class="experience-tab-period">{item.tabPeriod}</span>
				</button>
			{/each}
		</div>

		<div class="experience-card" role="tabpanel">
			{#key activeItem.id}
				<div class="experience-card-content">
					<h3 class="experience-card-title">
						{activeItem.role} <span class="experience-company">@ {activeItem.company}</span>
					</h3>

					<div class="experience-meta">
						<span>{activeItem.period}</span>
						<span>{activeItem.location}</span>
					</div>

					<ul class="experience-highlights">
						{#each activeItem.highlights as point (point)}
							<li class="experience-highlight-item">{point}</li>
						{/each}
					</ul>

					<div class="experience-divider" aria-hidden="true"></div>

					<div class="experience-tools">
						{#each activeItem.tools as tool (tool.name)}
							<span class="experience-tool-pill">
								<Icon
									icon={tool.icon}
									width="16"
									height="16"
									style={tool.color ? `color: ${tool.color}` : ''}
								/>
								<span>{tool.name}</span>
							</span>
						{/each}
					</div>
				</div>
			{/key}
		</div>
	</div>
</section>
