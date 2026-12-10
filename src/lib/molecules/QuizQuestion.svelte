<script>
    import { AnswerOption } from "$lib/index.js";
    import { tick } from "svelte";

    // Krijgt één vraag binnen, met de antwoorden en de uitleg, het nummer van de vraag, en de letter die zonder javascript is gecontroleerd
    // anchor: het id waar de pagina naartoe springt na Controleer zonder javascript
    let { question, number, checkedKey = "", anchor = "" } = $props();

    // Houdt bij welke letter er gekozen is, begint met de letter van de server en verandert als je met javascript op Controleer klikt
    let chosenKey = $derived(checkedKey);

    // Onthoudt het output element om er later naartoe te kunnen scrollen
    let output;

    // Zoekt de letter van het goede antwoord, alleen dat antwoord heeft is_correct
    const correctKey = $derived(
        question.options.find((option) => option.is_correct).key,
    );
    // Houdt bij of er al op Controleer is geklikt, dat is zo zodra chosenKey niet meer leeg is
    const isAnswered = $derived(chosenKey !== "");
    // Houdt bij of het antwoord goed is, dat is zo als chosenKey gelijk is aan correctKey
    const isCorrect = $derived(chosenKey === correctKey);

    // Status voor CSS buiten deze component, bijvoorbeeld het vinkje op de schijf van RadialTimeline
    const answerState = $derived.by(() => {
        if (!isAnswered) return "open";
        if (isCorrect) return "correct";
        return "incorrect";
    });

    // Kiest de status rechtsboven in de card
    const status = $derived.by(() => {
        if (!isAnswered) return "Nog niet beantwoord";
        if (isCorrect) return "Goed beantwoord";
        return "Fout, probeer het nog eens";
    });

    // Onthoudt welk antwoord is aangevinkt als je op Controleer klikt
    const checkAnswer = async (event) => {
        // Voorkomt dat de pagina ververst
        event.preventDefault();

        chosenKey = new FormData(event.currentTarget).get(
            `question-${question.id}`,
        );

        // wacht tot de uitleg op het scherm staat
        await tick();
        // scrollt naar de output, zonder animatie als iemand liever geen beweging ziet
        const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
        output.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
    };

    // Geeft per antwoord terug of het goed of fout is, alleen voor de letter die je hebt gecontroleerd
    const getResult = (key) => {
        if (key !== chosenKey) return "";
        if (isCorrect) return "correct";
        return "incorrect";
    };
</script>

<form
    method="POST"
    action={anchor ? `?/checkAnswer#${anchor}` : "?/checkAnswer"}
    onsubmit={checkAnswer}
    data-status={answerState}
>
    <header>
        <p>Vraag {number}</p>
        <p>{status}</p>
    </header>

    <fieldset>
        <legend>{question.question}</legend>

        {#each question.options as { key, answer }}
            <AnswerOption
                name="question-{question.id}"
                {key}
                {answer}
                result={getResult(key)}
            />
        {/each}
    </fieldset>

    <button type="submit" name="questionId" value={question.id}
        >Controleer</button
    >

    <output bind:this={output}>
        {#if isAnswered}
            {#if isCorrect}
                <p class="correct">
                    {chosenKey}
                    {question.explanation_correct}
                </p>
            {:else}
                <p class="incorrect">
                    {chosenKey}
                    {question.explanation_wrong}
                </p>
            {/if}
        {/if}
    </output>
</form>

<style>
    form {
        /*kleuren voor dark mode */
        --_text-color: var(--color-text);
        --_muted-color: var(--color-text-muted);
        --_feedback-background: var(--color-quiz-answer-selected-inner-dark);
        --_correct-color: var(--color-correct-light);
        --_incorrect-color: var(--color-incorrect-light);
        --_button-background: var(--color-text);
        --_button-color: var(--color-primary);
        --_button-active-background: var(--color-accent);
        --_focus-color: var(--color-accent);

        color: var(--_text-color);
        font-size: 1rem;
        line-height: 1.5;
        font-family: inter;
        margin: var(--spacing-s);
        padding-inline: var(--spacing-m);
    }

    header {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1rem;
        font-weight: 700;
        color: var(--_muted-color);
        /* De globale header-regel in style.css is voor de site-header. Zonder dit is de tekst in light mode donker op donker. */
        background-color: transparent;
    }

    legend {
        font-weight: 700;
        margin-bottom: 1rem;
        font-size: 1.4rem;
    }

    fieldset {
        border: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    output {
        display: block;
        scroll-margin-bottom: 2rem;
    }

    output p {
        border: 3px solid;
        padding: 1rem;
    }

    .correct {
        border-color: var(--_correct-color);
    }

    .incorrect {
        border-color: var(--_incorrect-color);
    }

    button {
        margin-block: 1rem;
        padding: 0.75rem 2rem;
        background: var(--_button-background);
        color: var(--_button-color);
        cursor: pointer;
        font-family: inter;
        font-weight: 700;
        border: 3px solid var(--_button-background);

        &:hover {
            background: transparent;
            color: var(--_text-color);
        }

        &:active {
            background: var(--_button-active-background);
            border-color: var(--_button-active-background);
            color: var(--color-primary);
        }

        &:focus-visible {
            outline: 3px solid var(--_focus-color);
            outline-offset: 2px;
        }
    }

    /*kleuren voor light mode */
    @media (prefers-color-scheme: light) {
        form {
            --_text-color: var(--color-primary);
            --_muted-color: var(--color-border);
            --_feedback-background: var(--color-primary);
            --_correct-color: var(--color-correct-light);
            --_incorrect-color: var(--color-incorrect-light);
            --_button-background: var(--color-primary);
            --_button-color: var(--color-text);
            --_focus-color: var(--color-primary);
        }
    }
</style>
