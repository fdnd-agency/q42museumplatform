<script>
	import HeroText from '../molecules/HeroText.svelte';
	import Image from '../atoms/HeroImage.svelte';
</script>

<section data-pixelate>
	<div class="hero-layout">
		<HeroText />
		<Image />
	</div>
</section>

<style>
	section {
		container-name: hero;
		container-type: inline-size;
		margin-top: 50px;
		color: var(--color-text);
		font-family: Larken, Arial, Helvetica, sans-serif;
		padding: 1rem clamp(1.5rem, 25vw - 10.5rem, 10rem);

        @media (prefers-color-scheme: light) {
            color: var(--color-primary);
        }
	}

	/* Standaard onder elkaar */
	.hero-layout {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2rem;

		/* Naast elkaar als de hero genoeg ruimte heeft */
		@container hero (width > 40rem) {
			flex-direction: row;
			justify-content: space-between;
		}
	}
</style>