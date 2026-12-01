<div>
	<h1>Grote Elektriseermachine met Leidse Flessen</h1>
	<p>Lees links het verhaal, test jezelf rechts. Volg de tijdlijn van 1745 tot nu.</p>
	<p class="mobile-link">Tijdlijn · Elektriciteit</p>
</div>

<style>
    h1 {
        max-width: 400px;
        font-size: clamp(1.75rem, 8cqw, var(--heading-display));
    }

	p {
		display: none;
		max-width: 400px;

		&.mobile-link {
			display: block;
			text-transform: uppercase;
			font-family: Inter, Arial, Helvetica, sans-serif;
			font-weight: 700;
			color: var(--color-accent);
		}

		@container hero (width > 40rem) {
			display: block;

			&.mobile-link {
				display: none;
			}
		}
	}
</style>
