<script>
    import { AnswerOption } from "$lib/index.js";
    import { tick } from "svelte";

    // Receives one question with its answers and explanation, the question number, and the letter that was checked without JavaScript
    let { question, number, checkedKey = "", onAnswerChange } = $props();

    // Keeps track of the chosen letter, starts with the letter from the server and changes when you click Controleer with JavaScript
    let chosenKey = $derived(checkedKey);

    // Remembers the output element so it can scroll to it later
    let output;

    // Finds the letter of the correct answer, only that answer has is_correct
    const correctKey = $derived(
        question.options.find((option) => option.is_correct).key,
    );
    // Keeps track of whether Controleer has been clicked, which is true as soon as chosenKey is no longer empty
    const isAnswered = $derived(chosenKey !== "");
    // Keeps track of whether the answer is correct, which is true when chosenKey equals correctKey
    const isCorrect = $derived(chosenKey === correctKey);

    // Picks the status in the top right of the card
    const status = $derived.by(() => {
        if (!isAnswered) return "Nog niet beantwoord";
        if (isCorrect) return "Goed beantwoord";
        return "Fout, probeer het nog eens";
    });

    // Remembers which answer is checked when you click Controleer
    const checkAnswer = async (event) => {
        // Prevents the page from reloading
        event.preventDefault();

        chosenKey = new FormData(event.currentTarget).get(
            `question-${question.id}`,
        );
        onAnswerChange(question.id, chosenKey === correctKey);

        // Waits until the explanation is on the screen
        await tick();
        // Scrolls to the output
        output.scrollIntoView({ behavior: "smooth", block: "nearest" });
    };

    // Returns for each answer whether it is correct or incorrect, only for the letter you checked
    const getResult = (key) => {
        if (key !== chosenKey) return "";
        if (isCorrect) return "correct";
        return "incorrect";
    };
</script>

<form method="POST" action="?/checkAnswer" onsubmit={checkAnswer}>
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
        /* Colors for dark mode */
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

    /* Gets the same space as the article next to it */
    @media (width > 56rem) {
        form {
            margin: 0 0 var(--spacing-s);
            padding: var(--spacing-content) var(--spacing-content) 0;
        }
    }

    header {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1rem;
        font-weight: 700;
        color: var(--_muted-color);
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

    /* Colors for light mode */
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
