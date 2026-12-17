<script>
    let { year } = $props();
</script>

<p aria-hidden="true"><time>{year}</time></p>

<style>
    p {
        font-size: var(--heading-year);
        background-color: transparent;
        font-family: larken;
    }

    @media (max-width: 56rem) {
        p {
            font-size: var(--heading-h3);
        }
    }

    time {
        display: block;
        width: 2ch;
        margin-inline: auto;
        text-align: center;
        overflow-wrap: anywhere;
        line-height: 0.9;
        color: var(--color-primary);
        background-color: transparent;
        margin-top: var(--spacing-xs);
    }

    @media (width > 56rem) {
        time {
            margin-top: var(--spacing-l);
        }
    }

    @media (prefers-color-scheme: light) {
        time {
            color: var(--color-text);
        }
    }
</style>
