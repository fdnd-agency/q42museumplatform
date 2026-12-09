<script>
    let { open = false, children } = $props();
</script>

<details {open}>
    <summary>Test jezelf</summary>
    {@render children()}
</details>

<style>
    /* Keeps the quiz open on desktop and hides the button, only in browsers that support ::details-content */
    @supports selector(::details-content) {
        @media (width > 48rem) {
            details::details-content {
                content-visibility: visible;
            }

            summary {
                display: none;
            }
        }
    }
</style>