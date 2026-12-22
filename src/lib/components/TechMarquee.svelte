<script lang="ts">
	import '../css/marquee.css';
	import { onMount } from 'svelte';
	import Icon from '@iconify/svelte';
	import { techStack } from '../data/techStack';

	let viewport = $state<HTMLDivElement | null>(null);
	let firstGroup = $state<HTMLDivElement | null>(null);
	let iconsReady = $state(false);
	let isHovered = $state(false);
	let isDragging = $state(false);
	let interactiveMode = $state(false);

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

	function enableInteractiveMode() {
		if (interactiveMode || !viewport || !firstGroup) return;
		const track = viewport.querySelector('.marquee-track') as HTMLElement | null;
		if (track) {
			const matrix = new DOMMatrixReadOnly(getComputedStyle(track).transform);
			const currentOffset = -matrix.m41;
			interactiveMode = true;
			if (Number.isFinite(currentOffset) && currentOffset > 0) {
				viewport.scrollLeft = currentOffset % firstGroup.offsetWidth;
			}
		} else {
			interactiveMode = true;
		}
	}

	function handlePointerDown(event: PointerEvent) {
		if (!viewport) return;
		enableInteractiveMode();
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
			enableInteractiveMode();
			viewport.scrollLeft += delta;
			normalizeScroll();
		}
	}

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

		let rafId: number;
		const speed = 0.65;
		const step = () => {
			if (interactiveMode && viewport && !isHovered && !isDragging) {
				viewport.scrollLeft += speed;
				normalizeScroll();
			}
			rafId = requestAnimationFrame(step);
		};
		rafId = requestAnimationFrame(step);

		return () => {
			observer.disconnect();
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
		<div class="marquee-track" class:manual={interactiveMode}>
			<div bind:this={firstGroup} class="marquee-group">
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
