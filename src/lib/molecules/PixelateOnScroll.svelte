<script>
	import { onMount } from 'svelte';

	// Grootste pixelgrootte (in px) bovenaan de pagina.
	const MAX_PIXEL_SIZE = 28;

	let flood, tile, morph;

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let ctx;
		let cancelled = false;

		(async () => {
			const { gsap } = await import('gsap');
			const { ScrollTrigger } = await import('gsap/ScrollTrigger');
			if (cancelled) return;
			gsap.registerPlugin(ScrollTrigger);

			const targets = gsap.utils.toArray('[data-pixelate]');
			const state = { size: 1 };

			const apply = () => {
				const size = Math.max(1, Math.round(state.size));
				const half = Math.floor(size / 2);

				flood.setAttribute('x', half);
				flood.setAttribute('y', half);
				tile.setAttribute('width', size);
				tile.setAttribute('height', size);
				morph.setAttribute('radius', size / 2);

				// Bovenaan (size 1) is het filter niet nodig.
				const filter = size > 1 ? 'url(#pixelate-scroll)' : 'none';
				targets.forEach((el) => (el.style.filter = filter));
			};

			ctx = gsap.context(() => {
				// Bovenaan scherp, hoe dichter bij de bodem hoe meer pixelated.
				gsap.to(state, {
					size: MAX_PIXEL_SIZE,
					ease: 'none',
					onUpdate: apply,
					scrollTrigger: {
						trigger: document.documentElement,
						start: 'top top',
						end: 'bottom bottom',
						scrub: 0.3,
						invalidateOnRefresh: true
					}
				});
				apply();
			});
		})();

		return () => {
			cancelled = true;
			ctx?.revert();
			document
				.querySelectorAll('[data-pixelate]')
				.forEach((el) => (el.style.filter = ''));
		};
	});
</script>

<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">
	<filter id="pixelate-scroll" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
		<feFlood bind:this={flood} x="14" y="14" width="1" height="1" />
		<feComposite bind:this={tile} width="28" height="28" />
		<feTile result="grid" />
		<feComposite in="SourceGraphic" in2="grid" operator="in" />
		<feMorphology bind:this={morph} operator="dilate" radius="14" />
	</filter>
</svg>
