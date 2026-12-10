<script>
    import Year from "$lib/atoms/Year.svelte";
    import EraCard from "$lib/organisms/EraCard.svelte";
    import { QuizQuestion } from "$lib/index.js";
    import { QuizToggle } from "$lib/index.js";
    let { eras, checkedAnswer } = $props();
</script>

<main>
    <ol>
        {#each eras as era, index}
            <!-- id: de RadialTimeline (spike #63) linkt naar elk tijdperk -->
            <li id="era-{era.id}">
                <div class="era">
                    <EraCard {era} />
                </div>
                <div class="timeline">
                    <Year year={era.start_year} />
                </div>
                <!-- Toont de vraag alleen als dit tijdvak er een heeft -->
                {#if era.question}
                    <div class="quiz">
                        <QuizToggle open={checkedAnswer?.questionId === era.question.id}>                        <QuizQuestion
                            question={era.question}
                            number={index + 1}
                            anchor="era-{era.id}"
                            // Geeft het gecontroleerde antwoord alleen door aan de vraag waar het bij hoort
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
    li {
        display: grid;
        grid-template-columns: subgrid;
        grid-column: 1 /-1;
        list-style: none;
        color: var(--color-text);
        border-top: 1px solid var(--_line-color);
        scroll-margin-block-start: var(--spacing-l);
    }

    /* Het tijdperk waar je vanuit de RadialTimeline naartoe springt */
    li:target .era {
        outline: 2px solid var(--color-accent);
        outline-offset: var(--spacing-xs);
    }

    ol {
        --_line-color: var(--color-border);
        display: grid;
        /* minmax(0, 1fr): lange woorden of de foto mogen de kolom niet breder maken dan het scherm */
        grid-template-columns: minmax(0, 1fr) 5rem minmax(0, 1fr);
        margin: var(--spacing-l);
        list-style: none;
    }

    .timeline {
        grid-column: 2;
        background-color: var(--color-text);
    }
    .era {
        grid-column: 1;
        width: 100%;
    }

    .quiz {
        grid-column: 3;
        width: 100%;
    }

    @media (prefers-color-scheme: light) {
        ol {
            --_line-color: hsl(var(--text-h), var(--text-s), 67%);
        }
    }

@media (max-width: 48rem) {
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
    }
}
    @media (prefers-color-scheme: light) {
        .timeline {
            background-color: var(--color-primary);
        }
    }
</style>
