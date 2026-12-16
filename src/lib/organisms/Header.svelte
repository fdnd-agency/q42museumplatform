<script>
	import Logo from '../atoms/Logo.svelte';
	import NavLink from '../atoms/NavLink.svelte';
	import Score from '../molecules/Score.svelte';
	let { score, total } = $props();
</script>

<header>
	<Logo />
	<div>
		<NavLink />
		<Score {score} {total} />
	</div>
</header>

<style>
	header {
		container-name: header;
		container-type: inline-size;
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		padding: 1rem clamp(1.5rem, 25vw - 10.5rem, 10rem);
		position: sticky;
		top: 0;
		z-index: 100;
    	background-color: var(--color-primary);
    	border-bottom: 2px solid var(--color-border);

		div {
			display: flex;
			flex-direction: row;
			align-items: center;
			gap: 1.5rem;
		}

		@media (prefers-color-scheme: light) {
			background-color: var(--color-text);
			border-bottom: 2px solid var(--color-border-light);
		}
	}
</style>
