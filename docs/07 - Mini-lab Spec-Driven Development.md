Bonus — Spec-Driven Development

# Mini-lab 7 (bonus): bouw een feature vanuit een spec

45 minutenSpec-Driven DevelopmentGitHub Spec KitConstitution

**Doel:** laat Copilot een feature bouwen vanuit een vastgelegde constitution, spec, plan en takenlijst, in plaats van vanuit één prompt. Je gebruikt de app **Mijn Declaratie**, de testloop uit **Lab 4** en de menselijke goedkeuring uit **Lab 5**.

**Constitution** waarom · principes → **Specify** wat · user stories → **Clarify** open vragen dicht → **Plan + Tasks** hoe · in stappen → **Mens keurt goed** → **Implement** tests eerst · groen. Iets anders willen? Eerst de spec aanpassen.

## Eerst: waarom een spec?

Tot nu toe gaf je Copilot een opdracht in een prompt. De agent vult alles wat je niet zegt zelf in, en die aannames zie je pas terug in de code. Een volgende chat weet er niets meer van.

Bij **Spec-Driven Development** (SDD) staat de **specificatie** centraal. Je legt eerst vast wat je wilt en waarom, en pas daarna laat je de agent het hoe uitwerken. De spec is de **bron van waarheid**: de code volgt de spec, niet andersom. **GitHub Spec Kit** is een open-source toolkit die dat werk in vaste stappen giet. Elke stap is een commando in Copilot Chat:

| Stap | Wat het vastlegt | Ken je al uit |
| --- | --- | --- |
| **Constitution** | De principes die voor elke feature gelden: het waarom, de architectuur en de kwaliteitseisen | De afspraken in de README van Mijn Declaratie |
| **Specify** | Wat er gebouwd wordt en waarom: user stories, acceptatiescenario's, eisen, succescriteria. Geen techniek. | User Story en acceptatiecriteria (Lab 2) |
| **Clarify** | Open vragen in de spec dichtzetten, met jouw antwoorden | De open vragen uit Lab 2 |
| **Plan + Tasks** | Hoe het gebouwd wordt, opgeknipt in geordende taken | De Planner en de goedkeuring (Lab 5) |
| **Analyze** | Controleren of constitution, spec, plan en taken elkaar niet tegenspreken (alleen lezen) | De Reviewer (Lab 5) |
| **Implement** | De taken uitvoeren | De testloop (Lab 4) |

### Het waarom: een North Star

Een spec zegt wat je bouwt, maar niet waarom juist dit. Daarvoor zet je een **North Star** in de constitution: één meetbaar doel waar elke feature aan moet bijdragen. Voor Mijn Declaratie:

- **North Star:** het aantal declaraties per maand dat binnen 7 dagen na de uitgave compleet is ingediend.
- **Tegenmetric:** concepten die ouder worden dan 90 dagen zonder ingediend te zijn. Dat is geld dat een medewerker misloopt; dit getal moet naar nul.

De feature in dit lab werkt direct op die tegenmetric: een **verloopwaarschuwing** bij concepten die de grens van 90 dagen naderen.

> **Afspraak versus grens.** Constitution, spec en plan zijn tekst die het model probeert te volgen: afspraken. Pas tests maken er een harde grens van. Daarom staat "elke regel heeft een test" in de constitution, en controleer je in stap 5 of de takenlijst ook echt tests bevat.

## Vooraf

- Je werkt in je eigen lab-repo met **Mijn Declaratie**. `npm test` slaagt.
- In Copilot Chat staat de standaard **Agent** geselecteerd.
- **Python 3.11 of hoger** en **uv** zijn geïnstalleerd. Controleer met `python --version` en `uv --version`. Lukt dat niet, volg dan de handmatige route.
- De `specify`-CLI van Spec Kit is geïnstalleerd (zie hieronder). Vaak heeft je trainer dat al gedaan.
- Een eigen branch en een schone werkmap.

```bash
# Spec Kit installeren (eenmalig)
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
specify version
```

```bash
git switch main
git switch -c lab-sdd
git status
```

**Plan B:** lukt de installatie niet binnen vijf minuten, gebruik dan de handmatige route. Zie ook [Fallbacks](Fallbacks.md#lab-7-spec-kit-niet-beschikbaar).

## 1. Zet Spec Kit in je repo

Run in de root van je repo:

```powershell
# Windows (PowerShell)
specify init --here --force --integration copilot --script ps
```

```bash
# macOS of Linux
specify init --here --force --integration copilot --script sh
```

`--here` installeert in de huidige map. `--force` is nodig omdat de map niet leeg is; het kan bestanden vervangen op paden die Spec Kit zelf beheert. Daarom begin je met een schone werkmap.

```bash
git status
```

Kijk mee:

- Er is een map `.specify/` bijgekomen met scripts en projectbestanden van Spec Kit.
- Onder `.github/skills/` staan nieuwe mappen `speckit-…`, elk met een `SKILL.md`. Open er één: Spec Kit is vooral vakmanschap in tekst.
- Zie je bestanden uit eerdere labs als **gewijzigd**? Bekijk ze met `git diff` voordat je verdergaat.

Typ in Copilot Chat `/speckit`. Je ziet `/speckit-constitution`, `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`, `/speckit-tasks`, `/speckit-analyze` en `/speckit-implement`.

> In de documentatie van Spec Kit staan de commando's als `/speckit.specify`, met een punt. Copilot gebruikt standaard skills, en die heten `/speckit-specify`, met een streepje. Het zijn dezelfde commando's.

```bash
git add -A
git commit -m "Spec Kit toegevoegd"
```

## 2. Leg de constitution vast

```text
/speckit-constitution Mijn Declaratie is een app waarmee medewerkers onkosten vastleggen en indienen.

North Star: het aantal declaraties per maand dat binnen 7 dagen na de uitgave compleet is ingediend.
Tegenmetric: concepten die ouder worden dan 90 dagen zonder ingediend te zijn. Die moet naar nul.

Principes:
1. Bedrijfsregels (limieten, termijnen, keuzelijsten) staan alleen in public/js/config.js.
2. Validatie en rekenregels zijn pure functies zonder DOM.
3. De lagen blijven gescheiden: declaraties.js kent geen DOM, ui.js kent geen bedrijfsregels, app.js verbindt ze.
4. Elke bedrijfsregel heeft een geautomatiseerde test. Tests worden vóór de implementatie geschreven en gebruiken een vaste datum voor vandaag.
5. Geen frameworks en geen npm-dependencies: vanilla HTML, CSS en JavaScript met ES-modules.
6. Toegankelijk en in begrijpelijk Nederlands: elk veld een label, meldingen via aria-live.

Elke feature beschrijft in zijn succescriteria hoe hij bijdraagt aan de North Star of de tegenmetric.
```

Kijk mee:

- Schrijft de agent naar `.specify/memory/constitution.md`?
- Staan de North Star en de tegenmetric erin, en is principe 4 als harde eis geformuleerd?
- Heeft de constitution een versienummer en een datum gekregen?

**Verwacht resultaat:** een ingevulde `.specify/memory/constitution.md` met de zes principes, de North Star en de tegenmetric.

## 3. Specificeer de feature

Beschrijf **wat** en **waarom**, niet hoe.

```text
/speckit-specify Als medewerker wil ik bij een concept-declaratie zien hoeveel dagen ik nog heb om hem in te dienen, zodat ik geen onkosten misloop door de grens van 90 dagen. Een uitgave mag maximaal 90 dagen oud zijn.
```

Spec Kit maakt een featuremap, bijvoorbeeld `specs/001-verloopwaarschuwing/`, met `spec.md` en `checklists/requirements.md`. Kijk mee:

- User stories met prioriteit (P1, P2 …) en acceptatiescenario's als Gegeven / Als / Dan?
- Genummerde eisen (FR-001 …) en succescriteria (SC-001 …)?
- Verwijst een succescriterium naar de tegenmetric?
- Markeringen `[NEEDS CLARIFICATION: …]`? Spec Kit zet er maximaal drie.

**Verwacht resultaat:** een `spec.md` zonder techniek, met scenario's, eisen en succescriteria.

## 4. Zet open vragen dicht met clarify

```text
/speckit-clarify
```

De agent stelt maximaal vijf vragen, één tegelijk, elk met een aanbevolen antwoord. Antwoord met deze antwoordkaart:

| Gaat de vraag over … | Antwoord |
| --- | --- |
| vanaf wanneer je waarschuwt | Vanaf 14 dagen vóór de grens: de uitgave is 76 dagen of ouder. |
| waarvan je de dagen telt | Vanaf de datum van de uitgave, niet vanaf het moment van aanmaken. |
| of dag 90 nog mag | Ja. Tot en met 90 dagen mag, net als bij het aanmaken. Vanaf dag 91 is het concept verlopen. |
| een verlopen concept | Kan niet meer worden ingediend, ook niet via de gegevenslaag. Het toont "Verlopen" en kan alleen nog worden verwijderd. |
| de tekst van de melding | "Nog 14 dagen om in te dienen" … "Nog 1 dag om in te dienen"; op dag 90: "Laatste dag om in te dienen". |
| ingediende declaraties | Krijgen geen melding. |
| iets anders, zoals e-mail of notificaties | Nee, alleen een melding in de lijst. Kies anders het aanbevolen antwoord, als dat niet botst met de constitution. |

Kijk daarna in `spec.md` onder `## Clarifications`.

### Laat het verschil zien

Open `public/js/declaraties.js` en zoek `dienIn`. Controleert die de datum van de uitgave? Nee: een concept van 120 dagen oud kan vandaag gewoon worden ingediend. Een losse prompt "toon een verloopwaarschuwing" had dit gat laten zitten. De vraag "wat gebeurt er met een verlopen concept?" maakt het zichtbaar, voordat er code is geschreven.

**Verwacht resultaat:** een spec met `## Clarifications` en zonder overgebleven `[NEEDS CLARIFICATION]`.

## 5. Laat een plan en taken maken, en keur ze goed

```text
/speckit-plan Gebruik de bestaande structuur van Mijn Declaratie: vanilla JavaScript met ES-modules, geen nieuwe dependencies, tests met de ingebouwde test runner van Node via npm test. Nieuwe termijnen komen als constante in public/js/config.js. Hergebruik bestaande bestanden; maak geen nieuwe app of nieuwe map voor de code.
```

Lees `plan.md` en **keur het goed**. Controleer:

- Er komt geen npm-package bij.
- De waarschuwingstermijn (14 dagen) komt als constante in `config.js`; de 90 dagen komen uit `MAX_OUDERDOM_DAGEN`.
- De rekenregel is een pure functie zonder DOM; `ui.js` toont alleen de uitkomst.
- `dienIn` weigert een verlopen concept, en dat wordt getest.
- De "Constitution Check" is zonder overtredingen.

```text
/speckit-tasks
```

Staan de tests in `tasks.md` vóór de implementatie? Het takensjabloon van Spec Kit neemt tests alleen op als de spec of jij erom vraagt. Ontbreken ze, vraag dan: "Neem tests op vóór de implementatie, zoals principe 4 van de constitution vereist."

```text
/speckit-analyze
```

**Verwacht resultaat:** een goedgekeurd `plan.md`, een `tasks.md` met tests vóór de implementatie, en een analyse zonder bevindingen met de ernst CRITICAL.

```bash
git add -A
git commit -m "Spec, plan en taken verloopwaarschuwing"
```

## 6. Laat de agent implementeren

```text
/speckit-implement
```

Kijk mee: schrijft hij de tests eerst en falen die eerst? Werkt hij de vinkjes in `tasks.md` bij? Blijft hij binnen het plan?

```bash
npm test
npm start
```

Maak een concept met een uitgavedatum van 80 dagen geleden. **Verwacht resultaat:** alle tests zijn groen (meer dan de 12 basistests), en bij het concept staat "Nog 10 dagen om in te dienen".

> Een verlopen concept (91 dagen) kun je niet via het formulier maken: de validatie houdt het al tegen. Dat geval controleer je via de tests.

## 7. Controleer: van spec naar test

```bash
git status
git diff --stat HEAD
```

Traceer terug: zoek bij elke grenswaarde de test, en bij die test de eis in `spec.md`.

| Concept, uitgave … dagen oud | Verwacht | Test gevonden? | Eis (FR-…) |
| --- | --- | --- | --- |
| 75 | Geen melding | | |
| 76 | "Nog 14 dagen om in te dienen" | | |
| 89 | "Nog 1 dag om in te dienen" | | |
| 90 | "Laatste dag om in te dienen" | | |
| 91 | Verlopen, indienen geweigerd | | |
| Ingediend, 85 | Geen melding | | |

```bash
git add -A
git commit -m "Verloopwaarschuwing voor concepten"
```

**Bespreek kort:** de business wil voortaan al 21 dagen van tevoren waarschuwen. Wat pas je als eerste aan: `config.js` of `spec.md`? En wat gebeurt er met de spec als je alleen de code aanpast? Hoe ziet dat eruit in jouw team, waar specs vaak in Jira, Azure DevOps of Confluence staan?

## Leermoment

Bij Spec-Driven Development is de spec de bron van waarheid, niet de code. Wil je iets anders, dan pas je eerst de spec aan en laat je plan en code daaruit opnieuw afleiden.

De constitution bewaakt het waarom, de spec het wat en het plan het hoe. Alleen de tests maken er een harde grens van.

## Handmatige route: zonder Spec Kit

Doorloop dezelfde stappen met de standaard **Agent** en gewone prompts.

| Stap | Prompt |
| --- | --- |
| 2 Constitution | Maak `.github/instructions/constitution.instructions.md` met in de frontmatter `applyTo: "**"`. Schrijf daarin de constitution van dit project: [plak de tekst uit stap 2, zonder `/speckit-constitution`]. |
| 3 Specify | Schrijf `specs/001-verloopwaarschuwing/spec.md` voor deze story: [story uit stap 3]. Beschrijf alleen wat en waarom, geen techniek: user stories met prioriteit, acceptatiescenario's als Gegeven/Als/Dan, eisen FR-001 …, succescriteria SC-001 … en aannames. Markeer maximaal drie open punten als [NEEDS CLARIFICATION: …]. Schrijf geen code. |
| 4 Clarify | Lees `specs/001-verloopwaarschuwing/spec.md`. Stel mij maximaal vijf vragen over onduidelijke punten, één tegelijk, elk met een aanbevolen antwoord. Verwerk mijn antwoorden in de spec onder `## Clarifications`. |
| 5 Plan + Tasks | Maak `plan.md` en `tasks.md` in `specs/001-verloopwaarschuwing/`. [Plak de context uit stap 5.] Het plan noemt per bestand wat er verandert en controleert elk principe van de constitution. De taken zijn genummerd T001 …, met tests vóór de implementatie. Schrijf geen code. *Daarna keur je het plan zelf goed.* |
| 6 Implement | Voer de taken in `specs/001-verloopwaarschuwing/tasks.md` in volgorde uit en vink elke taak af. Schrijf eerst de tests en laat zien dat ze falen. Voer na elke fase `npm test` uit. |

Stap 7 doe je hetzelfde. Wat je merkt: Spec Kit is geen magie, maar goede sjablonen, vaste stappen en scripts. Een verschil: een `.instructions.md` met `applyTo: "**"` geldt in elke chat, terwijl de constitution van Spec Kit vooral door de `/speckit`-commando's wordt gelezen.

## Problemen oplossen

| Symptoom | Oplossing |
| --- | --- |
| `specify` wordt niet gevonden | Voer `uv tool update-shell` uit en open een nieuwe terminal. |
| `No such option: --integration` | Oude CLI-versie. Installeer opnieuw met `uv tool install specify-cli --force --from git+https://github.com/github/spec-kit.git`. |
| `/speckit`-commando's verschijnen niet | Selecteer de standaard Agent, controleer `.github/skills/speckit-…` en herlaad het venster met **Developer: Reload Window**. Anders: handmatige route. |
| Een `.ps1`-script mag niet draaien | De execution policy van PowerShell blokkeert lokale scripts. Vraag je trainer, of zet de policy voor je eigen account op `RemoteSigned`. |
| `spec.md` noemt al bestanden of frameworks | Vraag: "Haal alle techniek uit de spec; beschrijf alleen wat en waarom." |
| `tasks.md` bevat geen tests | Vraag ze expliciet, met een verwijzing naar principe 4, en voer `/speckit-tasks` opnieuw uit. |

## Klaar wanneer

- `.specify/memory/constitution.md` bevat de North Star, de tegenmetric en de zes principes.
- `spec.md` bevat geen techniek, heeft `## Clarifications` en geen open `[NEEDS CLARIFICATION]`.
- Je hebt `plan.md` goedgekeurd vóór de implementatie; `tasks.md` zet tests vóór de code.
- `npm test` is groen, met tests voor de grenzen 75, 76, 90 en 91 dagen.
- `dienIn` weigert een verlopen concept.
- Er zijn geen nieuwe dependencies bijgekomen.

Vergelijk je uitkomst met [de eindcheck van de reeks](Eindcheck.md).
