<script lang="ts">
	import '../css/marquee.css';
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';
	import { techStack } from '../data/techStack';

	let viewport = $state<HTMLDivElement | null>(null);
	let iconsReady = $state(false);

	onMount(() => {
		if (!viewport) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					iconsReady = true;
					observer.disconnect();
				}
			},
			{ rootMargin: '200px' }
		);
		observer.observe(viewport);
		return () => observer.disconnect();
	});
</script>

<section class="marquee-section" aria-label="Tech stack">
	<div bind:this={viewport} class="marquee-viewport" role="region" aria-label="Technology carousel">
		<div class="marquee-track">
			<div class="marquee-group">
				{#each techStack as item (item.name)}
					<div class="marquee-item">
						{#if iconsReady}
							<Icon
								icon={item.icon}
								width="22"
								height="22"
								style={item.color ? `color: ${item.color}` : ''}
							/>
						{/if}
						<span class="marquee-label">{item.name}</span>
					</div>
				{/each}
			</div>

			<div class="marquee-group" aria-hidden="true">
				{#each techStack as item (`dup-${item.name}`)}
					<div class="marquee-item">
						{#if iconsReady}
							<Icon
								icon={item.icon}
								width="22"
								height="22"
								style={item.color ? `color: ${item.color}` : ''}
							/>
						{/if}
						<span class="marquee-label">{item.name}</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
