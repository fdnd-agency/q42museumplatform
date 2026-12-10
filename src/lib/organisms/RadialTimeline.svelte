<script>
    /*
     * RadialTimeline — creative coding spike 2: "insane digital dreamscape radial layout" (#63)
     *
     * De tijdperken staan in een ring rond de Grote Elektriseermachine, zoals de ronde
     * glasschijf van de machine. Bij scrollen draait de schijf. Het tijdperk bovenaan
     * licht op en zijn vraag staat naast de schijf (desktop) of achter de knop
     * "Test jezelf" (mobiel en tablet). Een goed beantwoord tijdperk krijgt een vinkje.
     *
     * De beweging is alleen CSS:
     * - sibling-index() / sibling-count(): elk tijdperk rekent zelf zijn hoek en zijn stuk van de scroll uit
     * - scroll-driven animations: view-timeline, animation-timeline, animation-range
     * - @property: geregistreerde custom properties die als waarde overerven
     * - popover + @starting-style: de vraag op mobiel, zonder JavaScript
     *
     * Progressive enhancement:
     * - Zonder sibling-index(): een gewone lijst met links naar de tijdperken
     * - Zonder scroll-driven animations of met prefers-reduced-motion: de schijf staat stil
     *   en de vragen blijven in de Timeline (QuizToggle)
     * - Zonder JavaScript werkt Controleer via de checkAnswer-action. Daarna springt de
     *   pagina terug naar het tijdperk op de schijf (de ankers hieronder)
     */
    import machine from '$lib/assets/Electriseerm_001.jpg';
    import { QuizQuestion } from '$lib/index.js';

    // De tijdperken met hun vraag (uit +page.server.js) en het antwoord dat zonder JavaScript is gecontroleerd
    let { eras, checkedAnswer } = $props();
</script>

<section class="dreamscape" aria-labelledby="dreamscape-title">
    <h2 id="dreamscape-title" class="visually-hidden">De tijdlijn in één oogopslag</h2>

    <!-- Eén anker per tijdperk, op de scrollpositie waar dat tijdperk bovenaan de schijf staat -->
    <div class="anchors" aria-hidden="true">
        {#each eras as era (era.id)}
            <span id="dial-{era.id}"></span>
        {/each}
    </div>

    <div class="stage">
        <img class="machine" src={machine} alt="" width="400" height="400" loading="lazy" decoding="async" />

        <ol class="ring">
            {#each eras as era, index (era.id)}
                <li>
                    <a class="era-link" href="#era-{era.id}">
                        <span class="label">
                            <span class="year">{era.start_year}</span>
                            <span class="title">{era.title}</span>
                        </span>
                    </a>

                    {#if era.question}
                        <!-- Mobiel en tablet: opent de vraag als popover, zonder JavaScript -->
                        <button class="test-button" type="button" popovertarget="dial-question-{era.id}">
                            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 18 18" fill="none">
                                <path
                                    d="M9.75 1.5L3 10.5H8.25L7.5 16.5L14.25 7.5H9L9.75 1.5Z"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                            Test jezelf<span class="visually-hidden"> over {era.start_year}</span>
                        </button>

                        <!-- Desktop: staat naast de schijf. Mobiel: popover over de schijf heen. -->
                        <div class="question" id="dial-question-{era.id}" popover>
                            <button
                                class="close"
                                type="button"
                                popovertarget="dial-question-{era.id}"
                                popovertargetaction="hide">Sluiten</button
                            >
                            <h3>{era.title}</h3>
                            <p class="summary">{era.summary}</p>
                            <QuizQuestion
                                question={era.question}
                                number={index + 1}
                                anchor="dial-{era.id}"
                                checkedKey={checkedAnswer?.questionId === era.question.id ? checkedAnswer.chosenKey : ''}
                            />
                        </div>
                    {/if}
                </li>
            {/each}
        </ol>
    </div>
</section>

<style>
    /* Geregistreerd, zodat de li de waarde uitrekent en de kinderen het getal of de hoek erven.
       Ongeregistreerd zou elk kind sibling-index() voor zichzelf uitrekenen. */
    @property --angle {
        syntax: "<angle>";
        inherits: true;
        initial-value: 0deg;
    }
    @property --end {
        syntax: "<angle>";
        inherits: true;
        initial-value: 0deg;
    }
    @property --at {
        syntax: "<number>";
        inherits: true;
        initial-value: 0;
    }
    @property --half {
        syntax: "<number>";
        inherits: true;
        initial-value: 0.5;
    }
    @property --lit {
        syntax: "<number>";
        inherits: true;
        initial-value: 0;
    }
    @property --hover {
        syntax: "<number>";
        inherits: true;
        initial-value: 0;
    }

    /* 1. Basis: werkt in elke browser, een lijst met links naar de tijdperken */
    .dreamscape {
        --radius: min(34vmin, 17rem);
        --bubble: clamp(3.25rem, 10vmin, 4.5rem);
        --panel: min(30rem, 38vw);
        --night: hsl(var(--primary-h) 50% 7%);
        --pink: hsl(330 100% 72%);
        --teal: hsl(172 70% 60%);
        --spark: var(--color-accent);

        position: relative;
        background: var(--night);
        color: var(--color-text);
    }

    .anchors {
        position: absolute;
        inset: 0;
        pointer-events: none;
    }

    .anchors span {
        position: absolute;
        inset-block-start: 0;
    }

    .stage {
        position: relative;
        display: grid;
        justify-items: center;
        align-content: center;
        gap: var(--spacing-l);
        min-block-size: 100svh;
        padding: var(--spacing-xxl) var(--spacing-m);
        overflow: hidden;
        isolation: isolate;
        background:
            radial-gradient(circle at 50% 50%, hsl(330 100% 72% / 0.22), transparent 40%),
            radial-gradient(circle at 15% 20%, hsl(172 70% 60% / 0.18), transparent 35%),
            radial-gradient(circle at 85% 80%, hsl(48 100% 50% / 0.14), transparent 35%);
    }

    /* Sterrenhemel van radial-gradients: lagen met verschillende maten lijken samen willekeurig */
    .stage::before {
        content: "";
        position: absolute;
        inset: -30%;
        z-index: -1;
        background-image:
            radial-gradient(1px 1px at 20% 30%, #fff, transparent),
            radial-gradient(1px 1px at 75% 85%, #fff, transparent),
            radial-gradient(1.5px 1.5px at 70% 60%, var(--pink), transparent),
            radial-gradient(1px 1px at 40% 80%, var(--teal), transparent),
            radial-gradient(1.5px 1.5px at 10% 55%, #fff, transparent),
            radial-gradient(2px 2px at 85% 15%, var(--spark), transparent);
        background-size: 11rem 13rem, 17rem 19rem, 19rem 23rem, 23rem 17rem, 29rem 31rem, 37rem 41rem;
        rotate: 9deg;
        opacity: 0.6;
    }

    .machine {
        inline-size: min(60vw, 14rem);
        block-size: auto;
        aspect-ratio: 1;
        border-radius: 50%;
        object-fit: cover;
        box-shadow:
            0 0 0 2px var(--color-text),
            0 0 2.5rem 0.5rem hsl(48 100% 50% / 0.35),
            0 0 6rem 1.5rem hsl(330 100% 72% / 0.25);
    }

    .ring {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: var(--spacing-m);
        max-inline-size: 60rem;
        padding: 0;
        list-style: none;
    }

    .ring li {
        /* 0 = rustig, 1 = licht op. --lit komt van het scrollen, --hover van muis of toetsenbord */
        --glow: max(var(--lit, 0), var(--hover, 0));

        transition: --hover 0.3s;
    }

    /* :global(), zodat ook focus in QuizQuestion meetelt (de radio's en Controleer) */
    .ring li:has(:global(:focus-visible)),
    .ring li:has(.era-link:hover) {
        --hover: 1;
    }

    .era-link {
        display: grid;
        justify-items: center;
        border-radius: 50%;
        color: inherit;
        text-decoration: none;
        font-family: Inter, sans-serif;
    }

    /* Ruime offset: het bolletje wordt groter bij focus en mag de outline niet bedekken */
    .era-link:focus-visible {
        outline: 3px solid var(--spark);
        outline-offset: 12px;
    }

    .label {
        display: grid;
        justify-items: center;
        gap: var(--spacing-xs);
    }

    .year {
        position: relative;
        display: grid;
        place-items: center;
        inline-size: var(--bubble);
        aspect-ratio: 1;
        border: 2px solid color-mix(in oklab, var(--spark) calc(var(--glow) * 100%), var(--color-text));
        border-radius: 50%;
        background: hsl(var(--primary-h) 45% 12%);
        color: color-mix(in oklab, var(--spark) calc(var(--glow) * 100%), var(--color-text));
        font-family: Larken, serif;
        font-size: calc(var(--bubble) * 0.3);
        line-height: 1;
        scale: calc(1 + var(--glow) * 0.2);
        box-shadow:
            0 0 calc(var(--glow) * 1.5rem) calc(var(--glow) * 0.3rem) hsl(48 100% 50% / 0.6),
            0 0 calc(var(--glow) * 3rem) calc(var(--glow) * 1rem) hsl(330 100% 72% / 0.35);
    }

    /* Goed beantwoord: een vinkje op het bolletje. QuizQuestion zet data-status op het formulier. */
    .ring li:has(:global(form[data-status="correct"])) .year::after {
        content: "";
        position: absolute;
        inset-block-start: -0.2rem;
        inset-inline-end: -0.2rem;
        inline-size: calc(var(--bubble) * 0.34);
        aspect-ratio: 1;
        border-radius: 50%;
        background: var(--color-correct-light)
            url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M2.5 5.2 4.3 7 7.6 3.3' fill='none' stroke='%231a3038' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
            center / 75% no-repeat;
        box-shadow: 0 0 0 2px var(--night);
    }

    .title {
        max-inline-size: 16ch;
        padding: 0.15rem 0.5rem;
        border-radius: 0.5rem;
        background: hsl(var(--primary-h) 50% 7% / 0.8);
        font-size: var(--body-small);
        line-height: 1.3;
        text-align: center;
        text-wrap: balance;
    }

    /* De vraag bij de schijf bestaat alleen in de dreamscape (deel 3). Zonder staat hij in de Timeline. */
    .test-button {
        display: none;
    }

    .question {
        /* Kleuren van het vlak waar de QuizQuestion op staat, de quiz zelf wisselt mee met light mode */
        --_panel-background: var(--color-primary);
        --_panel-text: var(--color-text);

        color: var(--_panel-text);
    }

    /* Zelfde inspringing als de inhoud van QuizQuestion (margin s + padding m) */
    .question h3 {
        margin: 0 calc(var(--spacing-s) + var(--spacing-m));
        font-family: Larken, serif;
        font-size: clamp(1.5rem, 1.1rem + 1.2vw, 2rem);
        line-height: 1.1;
    }

    .question .summary {
        margin: var(--spacing-xs) calc(var(--spacing-s) + var(--spacing-m)) 0;
        font-family: Inter, sans-serif;
        font-size: var(--body-small);
        line-height: 1.4;
    }

    .question .close {
        display: block;
        margin: 0 var(--spacing-s) var(--spacing-xs) auto;
        padding: var(--spacing-xs);
        border: 0;
        background: none;
        color: inherit;
        font: 700 1rem Inter, sans-serif;
        text-decoration: underline;
        cursor: pointer;

        &:focus-visible {
            outline: 3px solid var(--spark);
            outline-offset: 2px;
        }
    }

    @media (prefers-color-scheme: light) {
        .question {
            --_panel-background: var(--color-text);
            --_panel-text: var(--color-primary);
        }
    }

    /* 2. Radial layout: alleen als de browser sibling-index() kent */
    @supports (order: sibling-index()) {
        .stage {
            grid-template-areas: "dial";
            place-items: center;
        }

        .machine,
        .ring {
            grid-area: dial;
        }

        .machine {
            inline-size: calc(var(--radius) * 1.05);
        }

        /* De ring is het vlak waar alles op staat. De stippellijn is de baan van de tijdperken. */
        .ring {
            position: relative;
            display: block;
            inline-size: calc(var(--radius) * 2);
            aspect-ratio: 1;
            max-inline-size: none;
            border-radius: 50%;
            outline: 1px dashed hsl(var(--text-h) var(--text-s) var(--text-l) / 0.45);
            outline-offset: -1px;
            isolation: isolate;
        }

        /* Digitale ring met gekleurde segmenten, zoals in de moodboard */
        .ring::before {
            content: "";
            position: absolute;
            inset: calc(var(--bubble) * -0.9);
            z-index: -1;
            border-radius: 50%;
            background: repeating-conic-gradient(
                var(--pink) 0deg 3deg,
                transparent 3deg 11deg,
                var(--teal) 11deg 13deg,
                transparent 13deg 23deg,
                var(--spark) 23deg 24deg,
                transparent 24deg 31deg
            );
            mask: radial-gradient(
                closest-side,
                transparent calc(100% - 0.6rem),
                #000 calc(100% - 0.55rem) calc(100% - 0.1rem),
                transparent 100%
            );
            opacity: 0.7;
            pointer-events: none;
        }

        /* Elk tijdperk rekent zijn eigen hoek uit: 360° gedeeld door het aantal tijdperken */
        .ring li {
            --angle: calc(1turn / sibling-count() * (sibling-index() - 1));
        }

        /* Draai naar de hoek, schuif naar de rand, draai terug zodat het jaartal rechtop staat */
        .era-link {
            position: absolute;
            inset: 50% auto auto 50%;
            display: block;
            translate: -50% -50%;
            transform: rotate(var(--angle)) translateY(calc(var(--radius) * -1)) rotate(calc(var(--angle) * -1));
        }

        /* Het label is zo groot als het bolletje, de titel hangt eronder */
        .label {
            display: block;
            position: relative;
        }

        .title {
            position: absolute;
            inset-block-start: calc(100% + var(--spacing-xs));
            inset-inline-start: 50%;
            translate: -50% 0;
            inline-size: 16ch;
        }

        /* Op een smal scherm alleen de jaartallen. De titel blijft wel voorgelezen. */
        @media (width < 48rem) {
            .title {
                clip-path: inset(50%);
                inline-size: 1px;
                block-size: 1px;
                overflow: hidden;
                white-space: nowrap;
            }
        }
    }

    /* 3. De dreamscape: de schijf draait bij scrollen en de vragen staan bij de schijf.
          Alleen met support én als beweging oké is. */
    @media (prefers-reduced-motion: no-preference) {
        :global(html) {
            scroll-behavior: smooth;
        }

        @supports (order: sibling-index()) and (animation-timeline: view()) {
            /* Een hoge sectie geeft scrollruimte, het podium blijft ondertussen staan */
            .dreamscape {
                block-size: 400svh;
                view-timeline: --dial block;
            }

            /* Elk anker staat op de scrollpositie waar zijn tijdperk bovenaan de schijf staat */
            .anchors span {
                inset-block-start: calc((sibling-index() - 1) / (sibling-count() - 1) * (100% - 100svh));
            }

            .stage {
                position: sticky;
                inset-block-start: 0;
                block-size: 100svh;
                min-block-size: 0;
            }

            /* Pijltje bovenaan: het tijdperk eronder is aan de beurt */
            .ring::after {
                content: "";
                position: absolute;
                inset-block-start: calc(var(--bubble) * -0.5 - 1.75rem);
                inset-inline-start: 50%;
                translate: -50% 0;
                inline-size: 1rem;
                aspect-ratio: 1;
                background: var(--spark);
                clip-path: polygon(0 0, 100% 0, 50% 100%);
            }

            .ring li {
                /* Hoe ver de schijf draait: tot het laatste tijdperk bovenaan staat */
                --end: calc(-1turn * (sibling-count() - 1) / sibling-count());
                /* Waar in de scroll dit tijdperk bovenaan staat (0 = begin, 1 = eind) en een halve stap */
                --at: calc((sibling-index() - 1) / (sibling-count() - 1));
                --half: calc(0.5 / (sibling-count() - 1));

                animation: light-up linear both;
                animation-timeline: --dial;
                animation-range: contain calc((var(--at) - var(--half)) * 100%) contain calc((var(--at) + var(--half)) * 100%);
            }

            .era-link {
                animation: spin linear both, fly-out linear both;
                animation-timeline: --dial;
                animation-range: contain 0% contain 100%, entry 25% entry 100%;
            }

            .label {
                animation: stay-upright linear both;
                animation-timeline: --dial;
                animation-range: contain 0% contain 100%;
            }

            /* Alleen de titel van het actieve of aangewezen tijdperk is zichtbaar */
            .title {
                opacity: var(--glow);
            }

            .ring::before {
                animation: drift linear both;
                animation-timeline: --dial;
                animation-range: contain 0% contain 100%;
            }

            .stage::before {
                animation: drift-stars linear both;
                animation-timeline: --dial;
            }

            /* Desktop: de vraag van het tijdperk bovenaan staat naast de schijf */
            @media (width >= 64rem) {
                .dreamscape {
                    --radius: min(32vmin, 16rem, calc((100vw - var(--panel) - var(--bubble) * 2 - 6rem) / 2));
                }

                /* Ruimte rechts van de schijf voor de vraag. De machine krijgt dezelfde marge,
                   anders staat de foto niet meer in het midden van de ring. */
                .ring,
                .machine {
                    margin-inline-end: calc(var(--panel) + var(--bubble) + var(--spacing-l));
                }

                /* De popover-stijl van de browser overschrijven: hier is de vraag gewoon zichtbaar */
                .question {
                    position: absolute;
                    inset: 50% auto auto calc(100% + var(--bubble) + var(--spacing-l));
                    display: block;
                    inline-size: var(--panel);
                    max-block-size: calc(100svh - 2 * var(--spacing-l));
                    margin: 0;
                    padding: var(--spacing-s) 0;
                    overflow-y: auto;
                    translate: 0 -50%;
                    border: 0;
                    border-radius: 1rem;
                    background: var(--_panel-background);
                    animation: show linear both;
                    animation-timeline: --dial;
                    animation-range: contain calc((var(--at) - var(--half)) * 100%) contain calc((var(--at) + var(--half)) * 100%);
                }

                .question .close {
                    display: none;
                }

                /* De titel staat al in het vlak, onder het bolletje alleen bij hover of focus */
                .title {
                    opacity: var(--hover);
                }
            }

            /* Mobiel en tablet: de knop "Test jezelf" onder de schijf opent de vraag */
            @media (width < 64rem) {
                /* Ruimte onder de schijf voor de knop, ook voor de machine zodat hij in het midden blijft */
                .ring,
                .machine {
                    margin-block-end: calc(var(--bubble) * 0.9 + 4rem);
                }

                .test-button {
                    position: absolute;
                    /* Onder de gekleurde ring (die steekt 0.9 bolletje uit) */
                    inset-block-start: calc(100% + var(--bubble) * 0.9 + var(--spacing-s));
                    inset-inline-start: 50%;
                    display: inline-flex;
                    align-items: center;
                    gap: var(--spacing-xs);
                    padding: var(--spacing-xs) var(--spacing-s);
                    translate: -50% 0;
                    border: 2px solid var(--spark);
                    border-radius: 100vmax;
                    background: var(--spark);
                    color: var(--color-primary);
                    font: 700 1rem Inter, sans-serif;
                    white-space: nowrap;
                    cursor: pointer;
                    animation: show linear both;
                    animation-timeline: --dial;
                    animation-range: contain calc((var(--at) - var(--half)) * 100%) contain calc((var(--at) + var(--half)) * 100%);

                    &:focus-visible {
                        outline: 3px solid var(--color-text);
                        outline-offset: 3px;
                    }
                }

                /* De vraag schuift als een vel van onderen over de schijf. Op .question en niet op
                   :popover-open, zodat het vel tijdens het wegschuiven bij het sluiten zijn stijl houdt. */
                .question {
                    position: fixed;
                    inset: auto 0 0 0;
                    inline-size: auto;
                    max-inline-size: none;
                    max-block-size: 85svh;
                    margin: 0;
                    padding: var(--spacing-s) var(--spacing-xs) var(--spacing-l);
                    overflow-y: auto;
                    overscroll-behavior: contain;
                    border: 0;
                    border-radius: 1.5rem 1.5rem 0 0;
                    background: var(--_panel-background);
                    box-shadow: 0 -1rem 3rem hsl(0 0% 0% / 0.5);
                }

                .question {
                    translate: 0 100%;
                    transition:
                        translate 0.35s ease-out,
                        overlay 0.35s allow-discrete,
                        display 0.35s allow-discrete;
                }

                .question:popover-open {
                    translate: 0 0;
                }

                @starting-style {
                    .question:popover-open {
                        translate: 0 100%;
                    }
                }

                .question::backdrop {
                    background: hsl(var(--primary-h) 50% 4% / 0.6);
                }
            }

            /* Toetsenbord: de vraag (of knop) van het tijdperk met focus is altijd zichtbaar,
               ook als dat tijdperk niet bovenaan staat. Alleen bij :focus-visible, zodat het vlak
               na een muisklik gewoon meewisselt met scrollen.
               !important, omdat een lopende animatie anders altijd wint.
               :global(), zodat ook focus in QuizQuestion meetelt (de radio's en Controleer). */
            .ring li:has(:global(:focus-visible)) :is(.question, .test-button) {
                z-index: 2;
                opacity: 1 !important;
                pointer-events: auto !important;
            }

            .ring:has(li :global(:focus-visible)) li:not(:has(:focus-visible)) :is(.question, .test-button) {
                opacity: 0 !important;
                pointer-events: none !important;
            }
        }
    }

    @keyframes spin {
        to {
            rotate: var(--end);
        }
    }

    /* Precies tegenovergesteld aan spin, zodat de jaartallen rechtop blijven */
    @keyframes stay-upright {
        to {
            rotate: calc(var(--end) * -1);
        }
    }

    @keyframes fly-out {
        from {
            scale: 0;
            opacity: 0;
        }
    }

    @keyframes light-up {
        0%,
        100% {
            --lit: 0;
        }
        50% {
            --lit: 1;
        }
    }

    /* Zichtbaar in het midden van het eigen stuk scroll. pointer-events wisselt halverwege mee. */
    @keyframes show {
        0%,
        100% {
            opacity: 0;
            pointer-events: none;
        }
        20%,
        80% {
            opacity: 1;
            pointer-events: auto;
        }
    }

    @keyframes drift {
        to {
            rotate: 0.5turn;
        }
    }

    @keyframes drift-stars {
        to {
            rotate: 15deg;
        }
    }
</style>
