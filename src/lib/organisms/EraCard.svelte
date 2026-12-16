<script>
    let { era } = $props();
</script>

<article>
    <h2>
        <span class="visually-hidden">{era.start_year}: </span>
        {era.title}
    </h2>
    <p>{era.summary}</p>
    <p>{era.content_blocks[0].text}</p>
    <blockquote>{era.content_blocks[1].text}</blockquote>
    <picture>
        <source
            srcset={`https://fdnd-agency.directus.app/assets/${era.cover}?width=500&height=400&format=avif`}
            type="image/avif"
        />
        <source
            srcset={`https://fdnd-agency.directus.app/assets/${era.cover}?width=500&height=400&format=webp`}
            type="image/webp"
        />
        <img
            src={`https://fdnd-agency.directus.app/assets/${era.cover}?width=500&height=400&`}
            width="500"
            height="400"
            alt=""
        />
    </picture>
</article>

<style>
    h2 {
        font-size: clamp(1.5rem, 0.5rem + 5vw, var(--heading-h2));
        color: var(--color-text);
        font-family: larken;
    }

    p {
        line-height: 1.4;
        font-size: var(--body-body);
        color: var(--color-text);
        margin: 1lh;
        font-family: inter;
    }
    article {
        margin: var(--spacing-s);
        max-width: 75ch;
    }
    blockquote {
        margin: var(--spacing-m);
        font-size: var(--heading-quote);
        color: var(--color-text);
        font-family: larken;
        font-style: italic;
    }

    img {
        object-fit: cover;
        max-inline-size: 100%;
        block-size: auto;
    }

    @media (max-width: 56rem) {
    article {
        max-width: none;
    }

    p,
    blockquote {
        margin-inline: 0;
    }

    img {
        width: 100%;
    }
}

    @media (prefers-color-scheme: light) {
        h2,
        p,
        blockquote {
            color: var(--color-primary);
        }
    }
</style>
