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
        font-size: var(--heading-h2);
        color: var(--color-text);
        font-family: larken;
    }

  p,
  details {
    line-height: 1.4;
    font-size: var(--body-body);
    color: var(--color-text);
    margin: 1lh;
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
    max-width: 75ch;
    padding-inline: var(--spacing-m);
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

  @media (prefers-color-scheme: light) {
    h2,
    summary,
    p,
    blockquote {
      color: var(--color-primary);
    }
  }
</style>
