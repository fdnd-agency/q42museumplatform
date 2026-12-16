<picture>
	<source
		srcset={`https://fdnd-agency.directus.app/assets/b1900ac6-4788-4380-b5cd-54c545fdb1b3?width=500&height=400&format=avif`}
		type="image/avif"
	/>
	<source
		srcset={`https://fdnd-agency.directus.app/assets/b1900ac6-4788-4380-b5cd-54c545fdb1b3?width=500&height=400&format=webp`}
		type="image/webp"
	/>
	<img
		src={`https://fdnd-agency.directus.app/assets/b1900ac6-4788-4380-b5cd-54c545fdb1b3?width=500&height=400`}
		width="500"
		height="400"
		alt="Grote Elektriseer Machine"
		fetchpriority="high"
	/>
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
	}
</style>