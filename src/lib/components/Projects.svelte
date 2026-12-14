<script lang="ts">
	import '../css/projects.css';
	import Icon from '@iconify/svelte';
	import { preferences } from '../stores/preferences.svelte';
	import { projectsData } from '../data/projects';

	const section = $derived(projectsData[preferences.lang]);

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

<section id="proyectos" class="projects-section">
	<header class="projects-header" use:reveal={0}>
		<span class="projects-badge">{section.badge}</span>
		<h2 class="projects-title">{section.title}</h2>
	</header>

	<div class="projects-list">
		{#each section.items as project, index (project.slug)}
			<article class="project-row" class:reversed={index % 2 === 1} use:reveal={80}>
				<div class="project-media">
					<a href="/proyectos/{project.slug}" class="browser-frame" style="display: block;">
						<div class="browser-bar" aria-hidden="true">
							<span class="browser-dot"></span>
							<span class="browser-dot"></span>
							<span class="browser-dot"></span>
						</div>
						<div class="browser-image-wrap">
							<img
								src={project.image}
								alt={project.imageAlt}
								width="800"
								height="500"
								loading="lazy"
								decoding="async"
								class="browser-image"
							/>
						</div>
					</a>
				</div>

				<div class="project-info">
					<span class="project-badge">{project.badge}</span>
					<h3 class="project-name">{project.title}</h3>
					<p class="project-desc">{project.shortDescription}</p>

					<div class="project-stack">
						{#each project.stack as tech (tech.name)}
							<span class="project-tech-pill">
								<Icon
									icon={tech.icon}
									width="16"
									height="16"
									style={tech.color ? `color: ${tech.color}` : ''}
								/>
								<span>{tech.name}</span>
							</span>
						{/each}
					</div>

					<div class="project-actions">
						<a href="/proyectos/{project.slug}" class="project-link-primary">
							<span>{section.viewProject}</span>
							<span class="project-link-arrow" aria-hidden="true">→</span>
						</a>

						{#if project.demoUrl}
							<a
								href={project.demoUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="project-link-demo"
							>
								<span>{section.viewDemo}</span>
								<span aria-hidden="true">↗</span>
							</a>
						{/if}
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>
