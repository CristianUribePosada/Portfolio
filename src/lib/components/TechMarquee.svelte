<script lang="ts">
	import '../css/marquee.css';
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';
	import { techStack } from '../data/techStack';

	let viewport = $state<HTMLDivElement | null>(null);
	let firstGroup = $state<HTMLDivElement | null>(null);
	let isHovered = $state(false);
	let isDragging = $state(false);

	let dragStartX = 0;
	let scrollStartX = 0;

	function normalizeScroll() {
		if (!viewport || !firstGroup) return;
		const loopWidth = firstGroup.offsetWidth;
		if (loopWidth <= 0) return;

		if (viewport.scrollLeft >= loopWidth) {
			viewport.scrollLeft -= loopWidth;
		} else if (viewport.scrollLeft <= 0) {
			viewport.scrollLeft += loopWidth;
		}
	}

	function handlePointerDown(event: PointerEvent) {
		if (!viewport) return;
		isDragging = true;
		dragStartX = event.clientX;
		scrollStartX = viewport.scrollLeft;
		viewport.setPointerCapture(event.pointerId);
	}

	function handlePointerMove(event: PointerEvent) {
		if (!isDragging || !viewport) return;
		const delta = event.clientX - dragStartX;
		viewport.scrollLeft = scrollStartX - delta;
		normalizeScroll();
	}

	function handlePointerUp(event: PointerEvent) {
		if (!isDragging || !viewport) return;
		isDragging = false;
		if (viewport.hasPointerCapture(event.pointerId)) {
			viewport.releasePointerCapture(event.pointerId);
		}
	}

	function handleMouseLeave() {
		isHovered = false;
		isDragging = false;
	}

	function handleWheel(event: WheelEvent) {
		if (!viewport) return;
		const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
		if (delta !== 0) {
			event.preventDefault();
			viewport.scrollLeft += delta;
			normalizeScroll();
		}
	}

	onMount(() => {
		let rafId: number;
		const speed = 0.65;

		const step = () => {
			if (viewport && !isHovered && !isDragging) {
				viewport.scrollLeft += speed;
				normalizeScroll();
			}
			rafId = requestAnimationFrame(step);
		};

		rafId = requestAnimationFrame(step);

		return () => {
			cancelAnimationFrame(rafId);
		};
	});
</script>

<section class="marquee-section" aria-label="Tech stack">
	<div
		bind:this={viewport}
		class="marquee-viewport"
		class:dragging={isDragging}
		role="region"
		aria-label="Interactive technology carousel"
		onmouseenter={() => (isHovered = true)}
		onmouseleave={handleMouseLeave}
		onpointerdown={handlePointerDown}
		onpointermove={handlePointerMove}
		onpointerup={handlePointerUp}
		onpointercancel={handlePointerUp}
		onwheel={handleWheel}
	>
		<div class="marquee-track">
			<div bind:this={firstGroup} class="marquee-group">
				{#each techStack as item (item.name)}
					<div class="marquee-item">
						<Icon
							icon={item.icon}
							width="22"
							height="22"
							style={item.color ? `color: ${item.color}` : ''}
						/>
						<span class="marquee-label">{item.name}</span>
					</div>
				{/each}
			</div>

			<div class="marquee-group" aria-hidden="true">
				{#each techStack as item (`dup-${item.name}`)}
					<div class="marquee-item">
						<Icon
							icon={item.icon}
							width="22"
							height="22"
							style={item.color ? `color: ${item.color}` : ''}
						/>
						<span class="marquee-label">{item.name}</span>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
