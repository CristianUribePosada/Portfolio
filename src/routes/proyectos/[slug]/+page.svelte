<script lang="ts">
	import '../../../lib/css/projects.css';
	import '../../../lib/css/project-detail.css';
	import Icon from '@iconify/svelte';
	import { page } from '$app/state';
	import { preferences } from '../../../lib/stores/preferences.svelte';
	import { projectsData } from '../../../lib/data/projects';

	const data = $derived(projectsData[preferences.lang]);
	const project = $derived(data.items.find((item) => item.slug === page.params.slug));
	const otherProjects = $derived(
		data.items.filter((item) => item.slug !== page.params.slug).slice(0, 2)
	);
</script>

<svelte:head>
	<title>{project ? `${project.title} | Cristian Uribe` : 'Proyecto | Cristian Uribe'}</title>
</svelte:head>

<div class="detail-page blur-fade-in">
	{#if project}
		<a href="/#proyectos" class="detail-back-link">
			<span aria-hidden="true">←</span>
			<span>{data.backToProjects}</span>
		</a>

		<header class="detail-header">
			<span class="detail-badge">{project.badge}</span>
			<h1 class="detail-title">{project.title}</h1>
			<p class="detail-subtitle">{project.subtitle}</p>

			<div class="detail-actions">
				{#if project.demoUrl}
					<a
						href={project.demoUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="detail-btn-primary"
					>
						<span>{data.liveDemoBtn}</span>
						<span aria-hidden="true">↗</span>
					</a>
				{/if}

				<a
					href={project.repoUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="detail-btn-secondary"
				>
					<Icon icon="mdi:github" width="18" height="18" />
					<span>{data.githubBtn}</span>
				</a>
			</div>
		</header>

		<div class="detail-hero-browser">
			<div class="browser-bar" aria-hidden="true">
				<span class="browser-dot"></span>
				<span class="browser-dot"></span>
				<span class="browser-dot"></span>
			</div>
			<img src={project.image} alt={project.imageAlt} class="detail-hero-img" />
		</div>

		<div class="detail-grid">
			<div class="detail-main">
				<section>
					<h2 class="detail-block-title">{data.sections.description}</h2>
					<div class="detail-paragraphs">
						{#each project.extendedDescription as paragraph (paragraph)}
							<p class="detail-paragraph">{paragraph}</p>
						{/each}
					</div>
				</section>

				<section>
					<h2 class="detail-block-title">{data.sections.features}</h2>
					<div class="detail-features-grid">
						{#each project.features as feature (feature)}
							<div class="detail-feature-card">
								<span class="detail-feature-icon">
									<Icon icon="lucide:check-circle-2" width="18" height="18" />
								</span>
								<span>{feature}</span>
							</div>
						{/each}
					</div>
				</section>

				<section>
					<h2 class="detail-block-title">{data.sections.results}</h2>
					<ul class="detail-bullet-list">
						{#each project.results as result (result)}
							<li class="detail-bullet-item">{result}</li>
						{/each}
					</ul>
				</section>

				<section>
					<h2 class="detail-block-title">{data.sections.challenges}</h2>
					<ul class="detail-bullet-list">
						{#each project.challenges as challenge (challenge)}
							<li class="detail-bullet-item">{challenge}</li>
						{/each}
					</ul>
				</section>
			</div>

			<aside class="detail-sidebar">
				<div>
					<h2 class="sidebar-heading">{data.sections.metaTitle}</h2>
					<div class="meta-rows">
						<div class="meta-row">
							<span class="meta-label">{data.metaLabels.type}</span>
							<span class="meta-value">{project.meta.type}</span>
						</div>
						<div class="meta-row">
							<span class="meta-label">{data.metaLabels.year}</span>
							<span class="meta-value">{project.meta.year}</span>
						</div>
						<div class="meta-row">
							<span class="meta-label">{data.metaLabels.duration}</span>
							<span class="meta-value">{project.meta.duration}</span>
						</div>
						<div class="meta-row">
							<span class="meta-label">{data.metaLabels.team}</span>
							<span class="meta-value">{project.meta.team}</span>
						</div>
						<div class="meta-row">
							<span class="meta-label">{data.metaLabels.status}</span>
							<span class="meta-value meta-status">
								<span class="status-dot" aria-hidden="true"></span>
								<span>{project.meta.status}</span>
							</span>
						</div>
					</div>
				</div>

				<div>
					<h2 class="sidebar-heading">{data.sections.stackTitle}</h2>
					<div class="sidebar-stack">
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
				</div>
			</aside>
		</div>

		<section class="detail-other-section">
			<h2 class="detail-block-title">{data.sections.otherProjects}</h2>
			<div class="detail-other-grid">
				{#each otherProjects as item (item.slug)}
					<a href="/proyectos/{item.slug}" class="other-card">
						<div class="browser-bar" aria-hidden="true">
							<span class="browser-dot"></span>
							<span class="browser-dot"></span>
							<span class="browser-dot"></span>
						</div>
						<div class="browser-image-wrap">
							<img src={item.image} alt={item.imageAlt} class="browser-image" />
						</div>
						<div class="other-card-body">
							<span class="project-badge">{item.badge}</span>
							<h3 class="other-card-title">{item.title}</h3>
							<span class="project-link-primary">
								<span>{data.viewProject}</span>
								<span class="project-link-arrow" aria-hidden="true">→</span>
							</span>
						</div>
					</a>
				{/each}
			</div>
		</section>

		<section class="detail-cta-banner">
			<div>
				<h2 class="cta-title">{data.cta.title}</h2>
				<p class="cta-desc">{data.cta.description}</p>
			</div>
			<a href="/#contacto" class="detail-btn-primary">
				<span>{data.cta.button}</span>
				<span aria-hidden="true">→</span>
			</a>
		</section>
	{:else}
		<div class="detail-not-found">
			<h1 class="detail-title">{data.sections.notFoundTitle}</h1>
			<p class="detail-subtitle">{data.sections.notFoundText}</p>
			<a href="/#proyectos" class="detail-btn-primary">
				<span aria-hidden="true">←</span>
				<span>{data.backToProjects}</span>
			</a>
		</div>
	{/if}
</div>
