<script>
    let { era } = $props();
</script>

<article>
    <h2>
        <span class="visually-hidden">{era.start_year}: </span>
        {era.title}
    </h2>
    <details>
        <summary>{era.summary}</summary>
        <p>{era.content_blocks[0].text}</p>
    </details>
    <blockquote>{era.content_blocks[1].text}</blockquote>
    <picture>
        <source
            srcset={`https://fdnd-agency.directus.app/assets/${era.cover}?width=1000&height=800&format=avif`}
            type="image/avif"
        />
        <source
            srcset={`https://fdnd-agency.directus.app/assets/${era.cover}?width=1000&height=800&format=webp`}
            type="image/webp"
        />
        <img
            src={`https://fdnd-agency.directus.app/assets/${era.cover}?width=1000&height=800&`}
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

    p,
    details {
        line-height: 1.4;
        font-size: var(--body-body);
        color: var(--color-text);
        margin-block: 1lh;
        font-family: inter;
    }

    details > summary {
        list-style: none;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1em;
    }

    details > summary::-webkit-details-marker {
        display: none;
    }

    details > summary::after {
        content: "";
        flex: none;
        width: var(--marker-size, 0.75em);
        height: var(--marker-size, 0.75em);
        background:
            linear-gradient(currentColor, currentColor) center / 100%
                var(--marker-weight, 1px) no-repeat,
            linear-gradient(currentColor, currentColor) center /
                var(--marker-weight, 1px) 100% no-repeat;
        transition: transform 150ms;
    }

    details[open] > summary::after {
        transform: rotate(180deg);
        background: linear-gradient(currentColor, currentColor) center / 100%
            var(--marker-weight, 1px) no-repeat;
    }

    article {
        margin: var(--spacing-s);
    }

    /* Keeps the lines readable, while the photo fills the whole column */
    details,
    blockquote {
        max-width: 75ch;
    }

    blockquote {
        margin-block: var(--spacing-m);
        font-size: var(--heading-quote);
        color: var(--color-text);
        font-family: larken;
        font-style: italic;
    }

    img {
        object-fit: cover;
        width: 100%;
        block-size: auto;
    }

    /* Keeps long words inside the column when the era and the quiz are next to each other */
    @media (width > 56rem) {
        article {
            margin: 0 0 var(--spacing-s);
            padding: var(--spacing-content) var(--spacing-content) 0;
        }

        h2 {
            font-size: clamp(2rem, 4.7vw - 0.6rem, var(--heading-h2));
        }

        p {
            overflow-wrap: anywhere;
        }
    }

    @media (prefers-color-scheme: light) {
        h2,
        summary,
        p,
        blockquote {
            color: var(--color-primary);
        }
    }
</style>
