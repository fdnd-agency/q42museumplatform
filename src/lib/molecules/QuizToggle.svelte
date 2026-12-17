<script>
    let { open = false, children } = $props();
</script>

<details {open}>
    <summary>
        <svg
            aria-hidden="true"
            width="15"
            height="15"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M9.75 1.5L3 10.5H8.25L7.5 16.5L14.25 7.5H9L9.75 1.5Z"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke="currentColor"
            />
        </svg>

        Test jezelf
    </summary>
    {@render children()}
</details>

<style>
    details {
        /* colors for dark mode */
        --_closed-background: var(--color-accent);
        --_closed-color: var(--color-primary);
        --_open-color: var(--color-text);
        --_focus-color: var(--color-accent);
    }

    summary {
        display: flex;
        gap: var(--spacing-xs);
        align-items: center;
        padding: var(--spacing-xs) var(--spacing-s);
        margin-inline: var(--spacing-s);
        margin-bottom: var(--spacing-s);
        border: 2px solid var(--_closed-background);
        border-radius: 100vmax;
        background: var(--_closed-background);
        color: var(--_closed-color);
        font-family: inter, sans-serif;
        font-weight: 700;
        cursor: pointer;
        list-style: none;

        /* Hides the default triangle in Safari */
        &::-webkit-details-marker {
            display: none;
        }

        /* Shows an arrow on the right that screen readers skip */
        &::after {
            content: "▼" / "";
            margin-inline-start: auto;
        }

        &:focus-visible {
            outline: 3px solid var(--_focus-color);
            outline-offset: 2px;
        }
    }

    /* Turns the button into an outline and flips the arrow when the quiz is open */
    details[open] summary {
        background: transparent;
        border-color: var(--_open-color);
        color: var(--_open-color);

        &::after {
            rotate: 180deg;
        }
    }

    /* colors for light mode */
    @media (prefers-color-scheme: light) {
        details {
            --_open-color: var(--color-primary);
            --_focus-color: var(--color-primary);
        }
    }

    /* Removes the closed quiz on mobile, so the animation of the answers starts again every time it opens */
    @media (max-width: 56rem) {
        details:not([open])::details-content {
            display: none;
        }
    }

    /* Keeps the quiz open on desktop and hides the button, only in browsers that support ::details-content */
    @supports selector(::details-content) {
        @media (width > 56rem) {
            details::details-content {
                content-visibility: visible;
            }

            summary {
                display: none;
            }
        }
    }
</style>
