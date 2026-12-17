<script>
    import Year from "$lib/atoms/Year.svelte";
    import EraCard from "$lib/organisms/EraCard.svelte";
    import { QuizQuestion } from "$lib/index.js";
    import { QuizToggle } from "$lib/index.js";
    let { eras, checkedAnswer, onAnswerChange } = $props();
</script>

<main>
    <ol>
        {#each eras as era, index}
            <li>
                <div class="era">
                    <EraCard {era} />
                </div>
                <div class="timeline">
                    <Year year={era.start_year} />
                </div>
                <!-- Shows the question only if this era has one -->
                {#if era.question}
                    <div class="quiz">
                        <QuizToggle
                            open={checkedAnswer?.questionId === era.question.id}
                        >
                            <QuizQuestion
                                question={era.question}
                                number={index + 1}
                                {onAnswerChange}
                                // Passes the checked answer only to the question it belongs to
                                checkedKey={checkedAnswer?.questionId ===
                                era.question.id
                                    ? checkedAnswer.chosenKey
                                    : ""}
                            />
                        </QuizToggle>
                    </div>
                {/if}
            </li>
        {/each}
    </ol>
</main>

<style>
    ol {
        --_line-color: var(--color-border);
        display: grid;
        grid-template-columns: 1fr 5rem 1fr;
        margin: var(--spacing-l);
        list-style: none;
    }

    li {
        display: grid;
        grid-template-columns: subgrid;
        grid-column: 1 /-1;
        list-style: none;
        color: var(--color-text);
        border-top: 1px solid var(--_line-color);
    }

    .era {
        grid-column: 1;
        grid-row: 1;
        width: 100%;
    }

    .timeline {
        grid-column: 2;
        grid-row: 1;
        background-color: var(--color-text);
    }

    .quiz {
        grid-column: 3;
        grid-row: 1;
        width: 100%;
    }

    /* Swaps the era and the quiz on every second row, only when they are next to each other */
    @media (width > 56rem) {
        li:nth-child(even) .era {
            grid-column: 3;
        }

        li:nth-child(even) .quiz {
            grid-column: 1;
        }
    }

    @media (max-width: 56rem) {
        ol {
            grid-template-columns: 3.5rem minmax(0, 1fr);
            margin: 0;
        }

        .timeline {
            grid-column: 1;
            grid-row: 1 / span 2;
        }

        .era,
        .quiz {
            grid-column: 2;
            max-width: 40rem;
            margin-inline: auto;
        }

        /* Puts the quiz below the era */
        .quiz {
            grid-row: 2;
        }
    }

    @media (prefers-color-scheme: light) {
        ol {
            --_line-color: hsl(var(--text-h), var(--text-s), 67%);
        }

        .timeline {
            background-color: var(--color-primary);
        }
    }
</style>
