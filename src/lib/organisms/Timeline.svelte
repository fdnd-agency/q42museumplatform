<script>
    import Year from "$lib/atoms/Year.svelte";
    import EraCard from "$lib/organisms/EraCard.svelte";
    import { QuizQuestion } from "$lib/index.js";
    let { eras, checkedAnswer } = $props();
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
                        <QuizQuestion
                            question={era.question}
                            number={index + 1}
                            // Passes the checked answer only to the question it belongs to
                            checkedKey={checkedAnswer?.questionId ===
                            era.question.id
                                ? checkedAnswer.chosenKey
                                : ""}
                        />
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

    &:nth-child(even) .era {
      grid-column: 3;
    }

    &:nth-child(even) .quiz {
      grid-column: 1;
    }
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

  @media (prefers-color-scheme: light) {
    .timeline {
      background-color: var(--color-primary);
    }
  }
</style>
