<script>
	import { onMount } from "svelte";
	import { gsap } from "gsap";
	import { ScrollTrigger } from "gsap/ScrollTrigger";

	let { children } = $props();

	const uid = $props.id();

	let el = $state();
	let displacement = $state();
	let motionOk = $state(false);
	let waving = $state(false);

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const mm = gsap.matchMedia();

		// Only animates when the user has no reduced motion preference
		mm.add("(prefers-reduced-motion: no-preference)", () => {
			motionOk = true;

			// Fills the stripes from 0 to 1 while the photo scrolls into view
			gsap.fromTo(el, { "--reveal": 0 }, {
				"--reveal": 1,
				scrollTrigger: {
					trigger: el,
					start: "top 85%",
					end: "clamp(top 35%)", // clamp keeps the end reachable for the last photo
					scrub: 0.6,
				},
			});

			return () => (motionOk = false);
		});

		return () => mm.revert();
	});

	function startWave() {
		if (!motionOk) return;
		waving = true;
		gsap.to(displacement, { attr: { scale: 28 }, duration: 0.6, overwrite: true });
	}

	function stopWave() {
		if (!motionOk) return;
		gsap.to(displacement, {
			attr: { scale: 0 },
			duration: 0.5,
			overwrite: true,
			// Hides the lines only once they are straight again
			onComplete: () => (waving = false),
		});
	}
</script>

<div
	bind:this={el}
	class="line-reveal"
	class:is-enhanced={motionOk}
	class:is-waving={waving}
	style:--filter="url(#wave-{uid})"
	onpointerenter={startWave}
	onpointerleave={stopWave}
	onfocusin={startWave}
	onfocusout={stopWave}
>
	{@render children()}
</div>

<!-- Bends the lines: the noise pushes each pixel a bit to the side, scale sets how far -->
<svg class="filters" aria-hidden="true">
	<filter id="wave-{uid}">
		<feTurbulence type="fractalNoise" baseFrequency="0.004 0.03" result="noise" />
		<feDisplacementMap
			bind:this={displacement}
			in="SourceGraphic"
			in2="noise"
			scale="0"
			xChannelSelector="R"
			yChannelSelector="G"
		/>
	</filter>
</svg>

<style>
	.line-reveal {
		--gap: 14px;
		position: relative;
		width: fit-content;
		overflow: hidden;
	}

	/* Shows --reveal × 14px of every 14px stripe: 0 is hidden, 1 is fully visible */
	.is-enhanced {
		mask-image: repeating-linear-gradient(
			90deg,
			#000 0 calc(var(--reveal) * var(--gap)),
			transparent 0 var(--gap)
		);
	}

	/* Thin lines on top of the photo, only visible while waving */
	.line-reveal::after {
		content: "";
		position: absolute;
		inset: 0;
		background: repeating-linear-gradient(
			90deg,
			transparent 0 calc(var(--gap) - 3px),
			var(--color-primary) 0 var(--gap)
		);
		opacity: 0;
		transition: opacity 0.3s;
	}

	/* Only the lines get the wave filter, so the photo stays still */
	.is-waving::after {
		opacity: 1;
		filter: var(--filter);
	}

	.filters {
		position: absolute;
		width: 0;
		height: 0;
	}
</style>
