# Q42 Museumplatform – Teylers quiz

Context voor het bouwen van het quizcomponent. Bijgewerkt op 25-10-2026.

## Over mij en hoe je me helpt

- Ik ben Yassine, 2e-jaars student Frontend Design & Development (FDND). Dit is een schoolproject voor een echte opdrachtgever.
- Ik wil leren, niet alleen code krijgen. Leg uit wat je doet en waarom, in simpele taal. Ik ben de Svelte-structuur deels vergeten.
- Werk in kleine stappen. Bouw één onderdeel, laat het me checken en ga dan verder.
- Volg de FDND-conventies hieronder strikt. Twijfel je, vraag het dan in plaats van te gokken.
- Vraag het eerst voordat je bestanden van teamgenoten aanpast.

## Het project

- **Opdrachtgever:** Q42, voor het multi-tenant museumplatform. Het eerste museum is Teylers Museum in Haarlem.
- **Wat we bouwen:** een tijdlijn over de Grote Elektriseermachine, plus een quiz over de onderdelen van die tijdlijn.
- **Doelgroep:** kinderen en jonge bezoekers. Teksten en interactie moeten simpel en toegankelijk zijn.
- **Herbruikbaar:** componenten mogen geen hard-coded content bevatten. Ze moeten ook werken voor andere exhibits en andere musea.
- **Q42 zelf** bouwt in Next.js met Tailwind. Wij bouwen onze eigen versie in SvelteKit, zonder CSS-framework.
- **Team:**
  - Yassine (yassineAk1): quiz
  - Oumaima (meemo99): tijdlijn en data voor de tijdlijn
  - Tom (TZGaming): header, hero en styleguide
- **Repo:** https://github.com/fdnd-agency/q42museumplatform. De werkbranch is `dev`.
design C:\Users\yassine\Downloads\680493741-4d5c8f15-7c2b-4470-9e10-39a076b1ae6d.png
![design](image.png)

## Mijn taken

### #21 [TASK]: quizvragen ophalen uit Directus

- Haal de quizvragen op in `src/routes/+page.server.js`.
- Voeg de fetch toe aan de bestaande `load`-functie van Oumaima. Maak geen tweede `load` aan.
- Gebruik `Promise.all`, zodat beide fetches tegelijk lopen.
- Vraag alleen de velden op die je nodig hebt.
- Zorg dat de pagina niet crasht als Directus niet reageert.
- Branch: `feat/issue-21-fetch-quiz-data`

### #24 [FEATURE]: quizcomponent

- Toon elke vraag met de antwoordopties.
- De bezoeker kiest een antwoord en ziet direct of het goed of fout is, zonder te laden. Gebruik daarvoor de data die al op de pagina staat, zonder extra request.
- Toon daarna `explanation_correct` of `explanation_wrong`.
- Responsive voor mobiel en desktop.
- Toegankelijk:
  - werkt met alleen het toetsenbord;
  - de feedback wordt voorgelezen door een screenreader;
  - goed of fout is niet alleen aan kleur te zien.
- Optioneel: checken werkt ook zonder JavaScript, via een form action. Dit is progressive enhancement.
- Branch: `feat/issue-24-quiz-component`

### Niet mijn taak

- De header en hero zijn van Tom, in branch `feat/issue-23-header`.
- De tijdlijn is van Oumaima (#18, #19).

## Tech stack

- SvelteKit 2, Svelte 5 en Vite 8, met `@sveltejs/adapter-auto`.
- Gewoon JavaScript, geen TypeScript.
- Runes mode staat geforceerd aan in `vite.config.js`. Gebruik dus alleen Svelte 5-syntax: `$props()`, `$state()`, `$derived()` en `onclick`, niet `export let` of `on:click`.
- Er is geen `svelte.config.js`. De config staat in `vite.config.js`.
- Opstarten met `npm install` en daarna `npm run dev`.

## Huidige stand van `dev`

```
src/
├── app.html
├── lib/
│   ├── assets/
│   │   ├── favicon.svg
│   │   └── fonts/          (Inter Regular en Bold, Larken Regular en Bold, als woff2)
│   ├── index.js            (leeg)
│   └── style.css           (design tokens en @font-face)
└── routes/
    ├── +layout.svelte      (alleen favicon en {@render children()})
    ├── +page.server.js     (haalt de tijdlijn-sections op)
    └── +page.svelte        (nog de standaard SvelteKit-welkomsttekst)
```

Zo staat `src/routes/+page.server.js` er nu, geschreven door Oumaima:

```js
const endpointBase = "https://fdnd-agency.directus.app";

export async function load() {
    const url = `${endpointBase}/items/teylers_museum_exhibits_sections`;
    const res = await fetch(url);

    const { data } = await res.json();
    console.log(data)

    return { eras: data }
}
```

Dit bestand volgt de conventies nog niet: het heeft dubbele quotes, puntkomma's, 4 spaties in plaats van tabs, en een `console.log`. Ruim dat op als je het aanraakt (Girl/Boy Scout Rule). `eras` moet blijven heten zoals het heet, want de tijdlijn gebruikt het.

**Let op:** mijn branches `feat/issue-21-fetch-quiz-data` en `feat/issue-24-quiz-component` zijn aangemaakt vóórdat PR #28 (styleguide) en PR #30 (fetch) in `dev` zijn gemerged. Werk ze dus eerst bij:

```
git checkout feat/issue-21-fetch-quiz-data
git merge origin/dev
```

## Directus-data

- **Base URL:** `https://fdnd-agency.directus.app`
- **Openbaar:** er is geen token nodig.
- **Afbeeldingen:** `https://fdnd-agency.directus.app/assets/{cover-id}`. Je kunt er `?width=...` achter zetten.

### `teylers_museum_quiz_questions` (6 items)

```json
{
	"id": 4,
	"exhibit": 1,
	"exhibit_section": 2,
	"exhibit_section_id": 2,
	"question": "Waarvoor werd de Leidse fles gebruikt?",
	"options": [
		{ "key": "A", "answer": "Om water in te bewaren" },
		{ "key": "B", "answer": "Om elektriciteit in op te slaan", "is_correct": true },
		{ "key": "C", "answer": "Om geluid harder te maken" },
		{ "key": "D", "answer": "Om licht te maken" }
	],
	"explanation_correct": "Klopt! De Leidse fles is eigenlijk een vroege soort batterij...",
	"explanation_wrong": "Niet helemaal. De Leidse fles is geen gewone fles..."
}
```

Belangrijk om te weten over deze data:

- `is_correct` staat alleen bij het goede antwoord. Bij de foute antwoorden ontbreekt het veld, het is daar niet `false`. Check dus met `option.is_correct === true` of `!!option.is_correct`.
- Een vraag heeft 3 of 4 opties, met keys A tot en met D.
- **Datafout:** vraag `id: 1` heeft `exhibit_section: 2` maar `exhibit_section_id: null`. Hij staat ook niet in de `questions`-lijst van section 2. Het lijkt een oude of dubbele vraag, want vraag 7 is bijna dezelfde. Bij het groeperen per section gaat het met deze vraag mis.

### `teylers_museum_exhibits_sections` (5 items, de tijdlijn)

Velden: `id`, `title`, `slug`, `era` ("Bouw", "Werking", "Educatie" of `null`), `start_year`, `end_year`, `summary`, `content_blocks` en `cover`.

- `content_blocks` is een lijst met `{ block_type: 'paragraph' | 'quote', text }`.
- `questions` is een lijst met vraag-id's.

Elke section heeft precies één vraag (`questions: [4]`, `[5]`, `[6]`, `[7]` en `[8]`).

Directus kan de vragen meteen meegeven in de sections, met geneste velden:

```
/items/teylers_museum_exhibits_sections?fields=id,title,start_year,questions.id,questions.question,questions.options,questions.explanation_correct,questions.explanation_wrong&sort=start_year
```

Dat is een alternatief voor een losse fetch. Je krijgt dan per section de info en de bijbehorende vraag, wat past bij epic #9: "inhoudsopgave + info + vragen naast elkaar". Deze keuze moet ik nog met het team maken. Standaard doe ik voor #21 een losse fetch op `teylers_museum_quiz_questions`.

### `teylers_museum_exhibits` (1 item)

Dit is de Grote Elektriseermachine met Leidse Flessen. Velden: `title`, `subtitle`, `period`, `short_description`, `content_blocks`, `cover`, `slug` en `location`.

## Design en feedback

- **Final design:** issue #27. Ik geef je de afbeeldingen los mee.
- **Design review (#16):** geen progress bar in de quiz.
- **Sprint review (#17):**
  - het kleurverschil tussen tekst en achtergrond van de quiz moet groter;
  - antwoorden krijgen een andere kleur, een aangepaste tekst en een dikkere border;
  - geen afgeronde hoeken op de quiz-cards (die passen niet bij de huisstijl van Teylers), wel op het "test jezelf"-gedeelte;
  - meer witruimte aan de zijkanten op mobiel;
  - er moet meer kleurverschil komen tussen de quiz en de tijdlijn.
- **Epic #9:** in eerdere prototypes van studenten had het checken van een antwoord een te lange laadtijd. Dat mag hier niet.
- **Kleurenschema's (#26):** er is een light en een dark mode via `prefers-color-scheme`. De quiz-tokens hebben daarom `-dark`- en `-light`-varianten.

Quiz-tokens uit `src/lib/style.css`:

```css
--color-quiz-card-dark / --color-quiz-card-light
--color-quiz-answer-border-dark / --color-quiz-answer-border-light
--color-quiz-answer-unselected-border-dark
--color-quiz-answer-selected-inner-dark
--color-correct-dark / --color-correct-light
--color-incorrect-dark / --color-incorrect-light
```

Algemene tokens: `--color-primary`, `--color-accent`, `--color-text`, `--color-text-muted`, `--color-border` en `--color-border-button`. Daarnaast de fontgroottes `--heading-*` en `--body-*`.

Fonts: "Inter" (400 en 700) en "Larken" (400 en 700).

`style.css` wordt nog nergens geïmporteerd. Het moet in `+layout.svelte` met `import '$lib/style.css'`. Check met het team of dat al ergens gebeurt (bijvoorbeeld in Toms branch), anders krijg je dubbel werk.

## FDND-conventies (verplicht)

Bron: https://docs.fdnd.nl/conventies.html

### Algemene naamgeving

- Namen zijn altijd betekenisvol en in het Engels, zonder afkortingen. Dus `button` en niet `btn`.
- kebab-case voor classes, id's en CSS-variabelen.
- camelCase voor JS-variabelen en functies.
- PascalCase voor Svelte-componenten, zoals `QuizQuestion.svelte`.

### HTML

- Gebruik semantische HTML en maak gebruik van ingebouwde HTML-features, zoals `form`, `fieldset`, `legend`, `input type="radio"` en `label`.
- Nest niet onnodig diep.
- 1 tab inspringen, dubbele quotes bij attributen.

### CSS

- 1 tab inspringen.
- Volg de volgorde van de HTML, en werk van algemeen naar specifiek.
- Gebruik de cascade en inheritance, en houd het DRY.
- Gebruik HSL in plaats van hex.
- Gebruik pseudo-private custom properties, zoals `--_bg-color`, voor de varianten van een component.
- Container queries voor het responsive maken van componenten.
- Media queries voor gebruikersvoorkeuren, zoals `prefers-color-scheme` en `prefers-reduced-motion`.
- Vermijd `:global`.
- **CSS nesting** mag volgens de conventie alleen met PostCSS. Dat is niet ingesteld, dus gebruik geen nesting tenzij we PostCSS toevoegen.
- **Leesbaarheid:**
  - minimaal 16px tekst en `line-height` 1.5;
  - 55 tot 75 tekens per regel (`max-width: 75ch`);
  - in dark mode een iets hogere `line-height`.

### JavaScript

- 1 tab inspringen, single quotes, **geen puntkomma's**.
- `const`, tenzij je opnieuw moet toewijzen, dan `let`. Nooit `var`.
- Template literals in plaats van `+`.
- Object destructuring.
- Arrow functions: `const checkAnswer = () => {}`.
- Volgorde per scope: eerst de variabelen, dan de logica, dan de functies.
- Zet comments bij ingewikkelde code.

### SvelteKit

- Data **altijd** ophalen in `+page.server.js`, en waar mogelijk op de server bewerken.
- `+page.svelte` bevat **alleen componenten**, geen losse HTML. Het haalt data binnen en geeft die door:

```svelte
<script>
	import { Quiz } from '$lib/index.js'

	let { data } = $props()
	const { questions } = data
</script>

<Quiz {questions} />
```

- Geef alleen de data door die een component nodig heeft.
- Gebruik destructuring, zodat de templates schoon blijven.
- Nest componenten maximaal 3 niveaus diep.

### Atomic Design

| Niveau | Map | Voorbeeld voor de quiz |
|---|---|---|
| Atoms | `src/lib/atoms` | `AnswerOption.svelte` (radio met label) |
| Molecules | `src/lib/molecules` | `QuizQuestion.svelte` (fieldset met vraag en opties) |
| Organisms | `src/lib/organisms` | `Quiz.svelte` (alle vragen) |
| Template | `+layout.svelte` | header, `<main>` en footer |
| Page | `+page.svelte` | vult alles met data |

- Je importeert alleen van een lager niveau: een atom importeert nooit een molecule of organism.
- Atoms halen nooit data op.
- Exporteer componenten via `src/lib/index.js`:

```js
export { default as Quiz } from './organisms/Quiz.svelte'
```

- Tom gebruikt in zijn branch `src/lib/components/atoms/hero/...`, dus met een extra map `components/` en submappen per onderdeel. Volgens de conventie is het `src/lib/atoms` zonder submappen per onderdeel. Dit moet nog met het team afgestemd worden. Ik ga uit van de conventie.

### Git

- **Branches** hebben de vorm `type/issue-nummer-beschrijving`, zoals `feat/issue-24-quiz-component`.
  - Types: `feat`, `fix`, `hotfix`, `release` en `chore`.
  - Alles in kleine letters, in het Engels, met streepjes.
  - Branchen vanuit `dev`.
- **Commits** hebben de vorm `type: beschrijving #issuenummer`, zoals `feat: antwoord checken zonder extra request #24`.
  - Types: `feat`, `fix`, `docs`, `refactor`, `style`, `perf`, `test`, `build`, `ci` en `chore`.
  - Het type met een kleine letter. Het issuenummer is verplicht.
  - `style:` is alleen voor opmaak (tabs, witregels), **niet voor CSS**. Nieuwe CSS is `feat:`.
- **PR's** zijn klein en gaan naar `dev`. Gebruik de FDND PR-template: wat verandert er, hoe is het getest, en hoe review je het.
- Commit geen `console.log`.

## Openstaande punten

- **Komt de quiz op dezelfde pagina als de tijdlijn?** Zo ja, dan staat hij in dezelfde `+page.server.js` en `+page.svelte`. Zo nee, dan krijgt hij een eigen route, bijvoorbeeld `src/routes/quiz/`. Dit staat nog niet vast.
- **Een losse fetch of geneste `questions.*` in de sections?** Zie het stuk over Directus hierboven.
- **De mappenstructuur** met of zonder `components/`. Zie het stuk over Atomic Design.
- **Andere dingen in de code die niet bij mijn taak horen, maar wel opvielen:**
  - In `style.css` gebruikt de `LarkenItalic` font-face het bestand `LarkenRegular.woff2`.
  - `--body-small` is 0.85rem, dus onder de 16px.
  - `style.css` springt in met spaties.
