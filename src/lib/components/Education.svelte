<script lang="ts">
	import '../css/education.css';
	import Icon from '@iconify/svelte';
	import { preferences } from '../stores/preferences.svelte';
	import { educationData } from '../data/education';

	const section = $derived(educationData[preferences.lang]);
	let showAll = $state(false);
	const primaryItems = $derived(section.items.slice(0, 4));
	const extraItems = $derived(section.items.slice(4));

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

<section id="formacion" class="education-section">
	<header class="education-header" use:reveal={0}>
		<span class="education-badge">{section.badge}</span>
		<h2 class="education-title">{section.title}</h2>
	</header>

	<div class="education-grid">
		{#each primaryItems as item, index (item.id)}
			<article class="education-card" use:reveal={80 + index * 80}>
				<div class="education-card-top">
					<div class="education-icon-box" aria-hidden="true">
						<Icon
							icon={item.kind === 'degree' ? 'lucide:graduation-cap' : 'lucide:shield-check'}
							width="20"
							height="20"
						/>
					</div>

					<span class="education-status-pill {item.statusType}">
						{#if item.statusType === 'in-progress'}
							<span class="pulse-blue-dot" aria-hidden="true"></span>
						{:else if item.statusType === 'completed'}
							<span aria-hidden="true">✓</span>
						{/if}
						<span>{item.statusLabel}</span>
					</span>
				</div>

				<div class="education-card-body">
					<span class="education-eyebrow">{item.eyebrow}</span>
					<h3 class="education-card-title">{item.title}</h3>
					<p class="education-institution">{item.institution}</p>

					{#if item.linkUrl && item.linkLabel}
						<a
							href={item.linkUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="education-link"
						>
							<span>{item.linkLabel}</span>
							<span aria-hidden="true">↗</span>
						</a>
					{/if}
				</div>
			</article>
		{/each}
	</div>

	{#if extraItems.length > 0}
		<div
			class="extra-certifications-wrapper"
			class:expanded={showAll}
			aria-hidden={!showAll}
			inert={!showAll}
		>
			<div class="extra-certifications-inner">
				<div class="education-grid">
					{#each extraItems as item (item.id)}
						<article class="education-card">
							<div class="education-card-top">
								<div class="education-icon-box" aria-hidden="true">
									<Icon
										icon={item.kind === 'degree'
											? 'lucide:graduation-cap'
											: 'lucide:shield-check'}
										width="20"
										height="20"
									/>
								</div>

								<span class="education-status-pill {item.statusType}">
									{#if item.statusType === 'in-progress'}
										<span class="pulse-blue-dot" aria-hidden="true"></span>
									{:else if item.statusType === 'completed'}
										<span aria-hidden="true">✓</span>
									{/if}
									<span>{item.statusLabel}</span>
								</span>
							</div>

							<div class="education-card-body">
								<span class="education-eyebrow">{item.eyebrow}</span>
								<h3 class="education-card-title">{item.title}</h3>
								<p class="education-institution">{item.institution}</p>

								{#if item.linkUrl && item.linkLabel}
									<a
										href={item.linkUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="education-link"
									>
										<span>{item.linkLabel}</span>
										<span aria-hidden="true">↗</span>
									</a>
								{/if}
							</div>
						</article>
					{/each}
				</div>
			</div>
		</div>
	{/if}

	{#if section.items.length > 4}
		<div class="education-toggle-wrap">
			<button
				type="button"
				class="education-toggle-btn"
				class:expanded={showAll}
				aria-expanded={showAll}
				onclick={() => (showAll = !showAll)}
			>
				<span>{showAll ? section.showLess : section.showMore}</span>
				<span class="education-toggle-arrow" aria-hidden="true">
					<Icon icon="lucide:chevron-down" width="18" height="18" />
				</span>
			</button>
		</div>
	{/if}
</section>
