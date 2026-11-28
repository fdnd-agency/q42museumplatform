<script>
	import image from '$lib/assets/Electriseerm_001.jpg';
</script>

<picture>
	<img src={image} width="500" height="400" alt="Grote Elektriseer Machine">
</picture>

<style>
	picture {
		width: 100%;
		max-width: 500px;
		height: 200px;

		@container hero (width > 40rem) {
			height: 400px;
		}
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 10px;
	}
</style>