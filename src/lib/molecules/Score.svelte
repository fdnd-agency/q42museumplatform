<script>
    let { score = 0, total = 0 } = $props();
    let flashing = $state(false);
    let previousScore;
    let flashTimeout;

    $effect(() => {
        if (score > previousScore) {
            flashing = true;
            clearTimeout(flashTimeout);
            flashTimeout = setTimeout(() => {
                flashing = false;
            }, 1000);
        }

        previousScore = score;
    });
</script>

<div class="score" class:score-flash={flashing}>
    <p>Score</p>
    <p>{score}/{total}</p>
</div>

<style>
    div {
        display: flex;
        flex-direction: row;
        gap: 0.4rem;
        outline : 1.5px solid var(--color-border-button);
        width: max-content;
        padding: 1rem 1rem 1rem 1rem;
        border-radius: 0.3rem;

        @media (prefers-color-scheme: light) {
            outline : 1.5px solid var(--color-quiz-answer-border-dark);
        }
    }

    .score-flash {
        animation: score-border-flash 1s ease-in-out;
    }

    @keyframes score-border-flash {
        0% {
            box-shadow: 0px 0px 5px 5px rgba(0,0,0,0);
        }

        25% {
            box-shadow: 0px 0px 5px 5px var(--color-accent);
        }

        50% {
            box-shadow: 0px 0px 5px 5px rgba(0,0,0,0);
        }

        75% {
            box-shadow: 0px 0px 5px 5px var(--color-accent);
        }

        100% {
            box-shadow: 0px 0px 5px 5px rgba(0,0,0,0);
        }
    }

    p {
        font-family: Inter, Arial, Helvetica, sans-serif;
        font-size: var(--body-button);
        font-weight: 400;
        color: var(--color-text);
        margin: 0;
        width: max-content;

        @media (prefers-color-scheme: light) {
            color: var(--color-primary);
        }
    }

    p:nth-of-type(2) {
        font-weight: 700;
        color: var(--color-accent);

        @media (prefers-color-scheme: light) {
            color: var(--color-primary);
        }
    }
</style>