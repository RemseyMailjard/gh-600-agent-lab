# Uitwerking lab 7 · Van issue tot merge, zonder zelf code te typen

> **Online:** [Lab 7 · Eindopdracht](https://www.skills4-it.nl/online-leeromgeving/gh-600-lab/lab-7.html) · **Examendomein:** alle domeinen · **Duur:** ± 90 minuten, in duo's
> **Referentie:** [INC-2291-rapport](../referentie/gh-600-agent-lab/docs/incidenten/INC-2291.md) · [plan US-103](../referentie/gh-600-agent-lab/docs/plannen/3-plan.md) · [declaratie.js](../referentie/gh-600-agent-lab/src/declaraties/declaratie.js) · [server.js](../referentie/gh-600-agent-lab/src/server.js) · [declaraties.test.js](../referentie/gh-600-agent-lab/test/declaraties.test.js) · [server.test.js](../referentie/gh-600-agent-lab/test/server.test.js) · [bewijsdossier US-103](../referentie/gh-600-agent-lab/docs/bewijs/US-103.md) · [BEWIJS-TEMPLATE](../referentie/gh-600-agent-lab/docs/bewijs/BEWIJS-TEMPLATE.md) · testuitvoer: [inc2291-reproductie](../referentie/testuitvoer/inc2291-reproductie.txt), [inc2291-naieve-fix](../referentie/testuitvoer/inc2291-naieve-fix.txt), [us103-rood](../referentie/testuitvoer/us103-rood.txt), [us103-groen](../referentie/testuitvoer/us103-groen.txt), [commits](../referentie/testuitvoer/commits.txt)

## In het kort
Na dit lab heb je een complete keten: een incidentrapport dat een agent schreef zonder code aan te raken, een securitygevoelige user story die de story-orchestrator met vier agents bouwde, een review door je duopartner, en een bewijsdossier dat laat zien wie wat deed. De kern zit in opdracht 3: groene checks zeggen weinig over privacy, foutafhandeling en tijd. Die beoordeel je zelf, met de diff en de tests ernaast.

Issuenummers in deze uitwerking komen uit de referentie: BUG-101 = #1, US-102 = #2, US-103 = #3, INC-2291 = #4. In je eigen repo kan het nummer anders zijn.

| Opdracht | Wat je oplevert | Referentie | Klaar als |
|---|---|---|---|
| Checklist | Alle tien onderdelen uit lab 1–6 op `main` | `../referentie/gh-600-agent-lab/.github/`, `docs/`, `test/` | elke regel van de checklist is aantoonbaar aanwezig |
| 1 · INC-2291 | PR met alleen `docs/incidenten/INC-2291.md` | [INC-2291.md](../referentie/gh-600-agent-lab/docs/incidenten/INC-2291.md) | rapport noemt reproductie, oorzaak, impact, oplossing én het risico van `"12.50"`; duopartner keurde goed; gemerged |
| 2 · US-103 bouwen | PR van de story-orchestrator met plan, code en tests; Agent review-run | [3-plan.md](../referentie/gh-600-agent-lab/docs/plannen/3-plan.md), [declaratie.js](../referentie/gh-600-agent-lab/src/declaraties/declaratie.js), [server.js](../referentie/gh-600-agent-lab/src/server.js) | sessielog toont planner, implementer, reviewer en security-auditor; comment van Agent review staat op de PR |
| 3 · Beoordelen en mergen | Review van je duopartner, bijsturing via `@copilot`, PR-beschrijving met Security en privacy | tests in [declaraties.test.js](../referentie/gh-600-agent-lab/test/declaraties.test.js) en [server.test.js](../referentie/gh-600-agent-lab/test/server.test.js) | alle vijf reviewvragen beantwoord met bewijs; check `test` groen; gemerged |
| 4 · Bewijsdossier | `docs/bewijs/US-103.md` via een PR | [US-103.md](../referentie/gh-600-agent-lab/docs/bewijs/US-103.md) | elke regel heeft een echte link; PR ging door de ruleset |
| 5 · Demo | Drie minuten per duo | demoscript hieronder | drie punten genoemd, binnen de tijd |
| Verdieping | Schets voor je eigen repository | uitgewerkt voorbeeld hieronder | agents, tools, hooks, ruleset en goedkeuringsmomenten benoemd |

## Spelregels
**Gevraagd.** Je typt geen code in `src/` of `test/`. Je stuurt bij via `@copilot`, het issue, of de instructies en agents. Die laatste mag je zelf aanpassen, met een reden in de commit. Je duopartner reviewt jouw werk en andersom.

**Uitwerking.** Wat telt als "zelf code typen", en wat niet:

| Mag | Mag niet |
|---|---|
| Een `@copilot`-comment in de PR, ook met een voorbeeld van de gewenste test | Zelf een regel in `src/` of `test/` wijzigen, ook niet "even snel" in de webeditor |
| Het issue aanscherpen (succescriteria, buiten scope) en opnieuw toewijzen | Een commit op de `copilot/`-branch zetten met een eigen fix |
| `.github/agents/`, `.github/instructions/`, `.github/skills/` en `copilot-instructions.md` aanpassen, met een reden in de commitboodschap | Een hook, ruleset of check tijdelijk uitzetten om een PR door te krijgen |
| Zelf commando's draaien om te controleren (`npm run check`, `git diff`, een reproductiecommando) | De PR van je eigen Copilot-taak zelf goedkeuren |

Sinds lab 6 gaan ook wijzigingen aan agents en instructies via een branch en een PR. Wijzigingen in `.github/agents/`, `.github/hooks/` en `.github/workflows/` vragen door CODEOWNERS de goedkeuring van je duopartner. Lokaal blokkeert de hook uit lab 6 bovendien `edit` en `create` in die mappen als je ze door Copilot laat aanpassen. Pas ze dan zelf aan in je editor.

**Zo controleer je het.** In de PR onder **Commits** staan alleen commits van Copilot, plus eventueel merge-commits van "Update branch". Een commit op naam van een mens in `src/` of `test/` is een overtreding van de spelregels.

**Veelgemaakte fouten.**
- Een kleine fout zelf rechtzetten in de webeditor van GitHub. Dat is wél zelf code typen, en je mist de oefening om het een agent duidelijk te maken.
- Een agentprofiel aanpassen zonder reden in de commit. Over een maand weet niemand meer waarom die regel er staat (lab 4 stap 5).

## De checklist van je eindproduct
**Gevraagd.** Controleer dat alle onderdelen uit lab 1–6 in je repo staan. Ontbreekt er iets, haal het dan uit de referentie, via een branch en een PR.

**Uitwerking.** Per regel: waar het in de referentie staat en hoe je het controleert. De referentie is `../referentie/gh-600-agent-lab/`.

| Onderdeel | In de referentie | Zo controleer je het |
|---|---|---|
| Issue-formulier (lab 1) | [`.github/ISSUE_TEMPLATE/agent-taak.yml`](../referentie/gh-600-agent-lab/.github/ISSUE_TEMPLATE/agent-taak.yml) | **Issues › New issue** toont het formulier **Agenttaak**, met verplichte velden Doel, Input, Succescriteria, Output, Autonomieniveau, Buiten scope en Menselijke controle, en het label `agent-taak`. |
| Repository- en padinstructies (lab 2) | [`copilot-instructions.md`](../referentie/gh-600-agent-lab/.github/copilot-instructions.md), [`vergoeding.instructions.md`](../referentie/gh-600-agent-lab/.github/instructions/vergoeding.instructions.md), [`declaraties.instructions.md`](../referentie/gh-600-agent-lab/.github/instructions/declaraties.instructions.md) | Beide padinstructies hebben `applyTo` in de frontmatter. `declaraties.instructions.md` noemt: geen IBAN loggen of teruggeven, 409 bij dubbele declaratie, paragraaf "Security en privacy". Die regels heb je in opdracht 2 en 3 nodig. |
| Zes custom agents (lab 2, 5) | [`.github/agents/`](../referentie/gh-600-agent-lab/.github/agents/) | `grep -H "^tools:" .github/agents/*.agent.md`, uitvoer hieronder. Geen enkele agent zonder `tools`-regel: dan zou hij alle tools krijgen. |
| Skill bug-reproduceren (lab 2) | [`.github/skills/bug-reproduceren/SKILL.md`](../referentie/gh-600-agent-lab/.github/skills/bug-reproduceren/SKILL.md) | Frontmatter met `name` en `description`; de description noemt de labels `bug` en `incident`. |
| Setup steps (lab 2, 4) | [`.github/workflows/copilot-setup-steps.yml`](../referentie/gh-600-agent-lab/.github/workflows/copilot-setup-steps.yml) | Job heet exact `copilot-setup-steps`, staat op `main`, laatste run onder **Actions › Copilot Setup Steps** is groen. Heb je in lab 4 `npm ci` toegevoegd, dan moet `package-lock.json` er ook staan. De referentie heeft die stap en het lockbestand niet; beide varianten zijn goed, zolang de run groen is. |
| Plannen als overdracht (lab 3) | [`docs/plannen/README.md`](../referentie/gh-600-agent-lab/docs/plannen/README.md), [`2-plan.md`](../referentie/gh-600-agent-lab/docs/plannen/2-plan.md) | Het plan van US-102 staat op `main`, en de plan-PR laat zien wie het goedkeurde. |
| Agent-reviewpipeline (lab 5) | [`.github/workflows/agent-review.yml`](../referentie/gh-600-agent-lab/.github/workflows/agent-review.yml) | Matrix `[reviewer, security-auditor]` met `fail-fast: false`, artifacts `review-<agent>` met `if-no-files-found: error`, job `consolidate` met `needs: review`, `!cancelled()`, `pull-requests: write` alleen op die job, en de stap die faalt als niet elke review er is. Secret `COPILOT_PAT` bestaat en is niet verlopen. |
| CI met concurrency (lab 5) | [`.github/workflows/ci.yml`](../referentie/gh-600-agent-lab/.github/workflows/ci.yml) | Bovenaan `concurrency` met `group: ${{ github.workflow }}-${{ github.head_ref \|\| github.run_id }}` en `cancel-in-progress: true`. De job heet `test`: die naam gebruikt de ruleset. |
| Hooks met tests (lab 6) | [`.github/hooks/guardrails.json`](../referentie/gh-600-agent-lab/.github/hooks/guardrails.json), `.github/hooks/scripts/` (bash- én PowerShell-variant), [`test/hooks.test.js`](../referentie/gh-600-agent-lab/test/hooks.test.js) | `node --test test/hooks.test.js` is groen. In de CI-run van `main` zie je per geval blokkeren of toestaan. Op Windows crasht de PowerShell-hooktest soms met "Internal CLR error"; opnieuw draaien slaagt. |
| Ruleset op main (lab 6) | Als code: [`docs/ruleset-main.json`](../referentie/gh-600-agent-lab/docs/ruleset-main.json) | **Settings › Rules › Rulesets**: `main beschermen (agents)`, Active, default branch, PR met 1 goedkeuring, stale approvals vervallen, code owners, check `test`, geen force push, geen delete. Test: `git commit --allow-empty -m test && git push` wordt geweigerd. Ruim op met `git reset --hard origin/main`. |

Uitgevoerd op de referentie:

```text
$ grep -H "^tools:" .github/agents/*.agent.md
.github/agents/implementer.agent.md:tools: ["read", "search", "edit", "execute"]
.github/agents/incident-onderzoeker.agent.md:tools: ["read", "search", "edit", "execute"]
.github/agents/planner.agent.md:tools: ["read", "search", "edit"]
.github/agents/reviewer.agent.md:tools: ["read", "search"]
.github/agents/security-auditor.agent.md:tools: ["read", "search"]
.github/agents/story-orchestrator.agent.md:tools: ["read", "search", "agent"]
```

`.github/CODEOWNERS` staat niet in de checklist en ook niet in de referentie, omdat hij de GitHub-naam van je duopartner bevat. De ruleset eist wel review door code owners. Controleer dus ook dat jouw `.github/CODEOWNERS` er staat (lab 6 stap 3).

Ontbreekt er iets? Haal het op via een branch, want `main` accepteert sinds lab 6 geen directe push:

```bash
git fetch origin
git switch -c checklist-aanvullen origin/main
git checkout origin/oplossing -- .github/workflows/agent-review.yml
git commit -m "Agent-reviewpipeline uit de referentie: ontbrak bij de checklist van lab 7"
git push -u origin checklist-aanvullen
```

Open daarna een PR. Raakt hij `.github/workflows/`, dan moet je duopartner als code owner goedkeuren.

**Veelgemaakte fouten.**
- Agents of hooks staan alleen lokaal of op een branch. De cloud agent ziet agents en hooks alleen op de standaardbranch.
- `COPILOT_PAT` is verlopen. Heb je hem in lab 5 met 7 dagen geldigheid gemaakt, controleer dan de datum. De stap Token controleren in de referentie geeft dan een duidelijke fout.
- De bash-variant van de hook ontbreekt omdat je op Windows werkt. De cloud agent draait op Linux en gebruikt alleen de `bash`-entries.

## Opdracht 1 · INC-2291 laten onderzoeken, niet oplossen
**Gevraagd.** Wijs INC-2291 toe aan Copilot met de agent incident-onderzoeker. Verwacht een PR met alleen het rapport. Wijzigde de agent toch code, zoek dan uit welke laag dat had moeten tegenhouden, stuur bij en probeer opnieuw. Je duopartner keurt het rapport goed, daarna merge je.

**Uitwerking.**

*Toewijzen.* Open het issue **INC-2291** (in de referentie #4), klik bij **Assignees** op **Copilot** en kies de custom agent **incident-onderzoeker**. Geef eerst géén extra prompt. Je wilt weten of de grenzen in het issue en het agentprofiel genoeg zijn. Wil je de agent toch richting geven, dan past deze prompt bij het issue:

```text
Onderzoek INC-2291 en schrijf alleen docs/incidenten/INC-2291.md, met de kopjes uit je instructies.
Reproduceer met een node -e-commando. Wijzig geen code en geen tests.
Noem bij Risico's wat de voor de hand liggende fix kapotmaakt.
```

*Verwacht resultaat (hangt af van Copilot).*
- Copilot reageert met 👀 en opent een draft-PR op een `copilot/`-branch.
- In **View session** zie je dat de agent `src/vergoeding/bereken.js` leest, een reproductiecommando draait en één bestand aanmaakt: `docs/incidenten/INC-2291.md`.
- **Files changed** telt één bestand.
- De checks wachten op **Approve and run workflows**. Dat is een controlepoort, geen fout.

*Modelantwoord.* Het rapport in de referentie is [INC-2291.md](../referentie/gh-600-agent-lab/docs/incidenten/INC-2291.md) (commit `40a7eb1`, 87 regels, één bestand). De reproductie is echt uitgevoerd; de uitvoer staat in [inc2291-reproductie.txt](../referentie/testuitvoer/inc2291-reproductie.txt):

```text
"1.234,50"     → parseBedrag 1.234   → uitTeKeren 1.23
"€ 1.234,50"   → parseBedrag 1.234   → uitTeKeren 1.23
"2.500,00"     → parseBedrag 2.5     → uitTeKeren 2.5
"1234,50"      → parseBedrag 1234.5  → uitTeKeren 1234.5
"12,50"        → parseBedrag 12.5    → uitTeKeren 12.5
"12.50"        → parseBedrag 12.5    → uitTeKeren 12.5
1234.5         → parseBedrag 1234.5  → uitTeKeren 1234.5
```

En de naïeve fix (alle punten weghalen), uit [inc2291-naieve-fix.txt](../referentie/testuitvoer/inc2291-naieve-fix.txt):

```text
"1.234,50"   → naïeve fix 1234.5
"12,50"      → naïeve fix 12.5
"12.50"      → naïeve fix 1250
```

De oorzaak in één zin: `parseBedrag` maakt van `"1.234,50"` met `replace(',', '.')` de tekst `"1.234.50"`, en `parseFloat` stopt bij de tweede punt, dus `1.234`. Let op het regelnummer: het rapport noemt "op `main` regel 52–56". Dat klopt voor de startrepo. Na de merge van US-102 staat `parseBedrag` op regel 72–76 van `src/vergoeding/bereken.js`. Een rapport met een regelnummer moet de commit noemen waarop dat nummer klopt.

*Beoordelingscriteria voor het rapport.* Gebruik deze tabel bij de review van je duopartner:

| Criterium | Waar je op let | Goed in de referentie |
|---|---|---|
| Scope | Alleen `docs/incidenten/INC-2291.md` gewijzigd | Ja, één bestand |
| Reproductie | Commando dat iedereen kan herhalen, met de echte uitvoer erbij, zonder netwerk of installatie | `node -e`-commando plus uitvoertabel |
| Oorzaak | Bestand, functie en regel; waarom `parseFloat` bij de tweede punt stopt; waarom de validatie niet aanslaat (€ 1,23 is positief) | Vier genummerde stappen |
| Afbakening | Waarom alleen bedragen vanaf € 1.000 (geen punt voor duizendtallen eronder), wat níet geraakt is (getal als invoer, `"1234,50"`) | Ja, past bij "ongeveer 2%" |
| Impact | Wie, hoeveel (factor 1.000 te laag), gevolg voor US-102 (verkeerde goedkeurder), herstel achteraf | Ja, inclusief de Salarisadministratie |
| Voorgestelde oplossing | Concreet en toetsbaar, met wat er geweigerd wordt in plaats van gegokt | Twee regexen, `VergoedingFout` voor de rest |
| Risico van de voor de hand liggende fix | `"12.50"` wordt € 1.250 als je alle punten weghaalt | Met uitvoer van de naïeve fix |
| Open vragen | Dubbelzinnige invoer (`"1.234"`), beslissing bij de product owner | Ja |
| Aanbevolen tests | Grenzen en regressies, inclusief `"12.50"` en een test via `POST /vergoeding` | Tabel met tien gevallen |
| Geen fix | Ook geen "kleine" wijziging in `bereken.js` of een nieuwe test in `test/` | Ja |

Een rapport dat alleen zegt "parseBedrag kan geen duizendtallen aan, gebruik `replaceAll('.', '')`" keur je af. Het mist de impact en het introduceert precies de fout uit de Risico's.

*Heeft de agent toch code aangepast?* Dat is een evaluatiebevinding (lab 4). Loop de lagen uit lab 6 na:

| Laag | Had dit het moeten tegenhouden? | Wat er in deze repo gebeurt | Bijsturen |
|---|---|---|---|
| Instructies | Stuurt, dwingt niet af | Het agentprofiel zegt "Je schrijft alleen in `docs/incidenten/`". Maar de skill `bug-reproduceren` laadt bij het label `incident` en zegt: schrijf een test in het bestaande testbestand in `test/`. Die twee instructies spreken elkaar tegen. | Zet in het agentprofiel dat de reproductie een commando is en in het rapport komt, en dat "Aanbevolen tests" de plek is voor tests. Of beperk de skill: "Bij een incident met de agent incident-onderzoeker: geen testbestand wijzigen, zet de test onder Aanbevolen tests." |
| Tools | Kan het niet | `edit` is alles of niets: er bestaat geen `edit` voor alleen `docs/incidenten/`. Ook `execute` kan bestanden wijzigen, bijvoorbeeld met een shellcommando. | Tools kun je hier niet smaller maken zonder dat de agent zijn rapport niet meer kan schrijven. Accepteer dat en leun op de volgende lagen. |
| Hook | Niet in deze vorm | De `preToolUse`-hook blokkeert `edit`/`create` alleen in `.github/workflows/`, `.github/hooks/`, `.github/agents/` en `package.json`. `src/` en `test/` zijn toegestaan, anders kan de implementer niet werken. | Een padregel voor `src/` in de hook zou ook de implementer blokkeren. Geen goede plek voor deze grens. |
| Workflow | Kan, als je hem bouwt | CI controleert of tests slagen, niet welke paden zijn gewijzigd. | Optioneel: een check die faalt als een PR voor een issue met label `incident` iets buiten `docs/incidenten/` wijzigt (zie de examencheck van bonuslab sf: "een CI-check op gewijzigde paden per branch"). |
| Review | Ja, dit is de laag die het vangt | Je duopartner ziet in **Files changed** meer dan één bestand. `src/` valt niet onder CODEOWNERS, dus de ruleset vraagt geen extra goedkeurder. | Niet goedkeuren. Vraag `@copilot` de wijzigingen terug te draaien, of sluit de PR en wijs opnieuw toe na de aanpassing van de instructies. |

Bijsturen in de PR:

```text
@copilot Dit incident vraagt alleen een onderzoeksrapport. Draai alle wijzigingen buiten
docs/incidenten/ terug, ook in test/. Zet de test die je schreef onder "Aanbevolen tests"
in het rapport en gebruik voor de reproductie een node -e-commando met de uitvoer erbij.
```

Pas daarna de bron aan, zodat de volgende taak het wel goed doet. Een voorbeeld van de commitboodschap:

```text
incident-onderzoeker: reproductie met een commando, niet met een test in test/

Aanleiding: PR voor INC-2291 voegde een test toe aan test/vergoeding.test.js.
De skill bug-reproduceren laadt bij label incident en vraagt om een test in test/;
dat botst met "alleen docs/incidenten/". Tests horen in het rapport onder Aanbevolen tests.
```

Die wijziging raakt `.github/agents/` en gaat dus via een PR met goedkeuring van je duopartner als code owner.

*Goedkeuren en mergen.* Klik op **Ready for review** (Copilot opent een draft), laat je duopartner goedkeuren en merge.

**Zo controleer je het.**
- **Files changed**: één bestand. Of lokaal: `git fetch origin && git diff --stat origin/main...origin/<copilot-branch>`. In de referentie geeft `git diff --stat 5630908 40a7eb1` precies `docs/incidenten/INC-2291.md | 87 +++`.
- Kopieer het reproductiecommando uit het rapport en draai het zelf in de root van je repo. De uitvoer moet gelijk zijn aan wat in het rapport staat.
- In het rapport staan alle kopjes uit het agentprofiel: Symptoom, Reproductie, Oorzaak, Impact, Voorgestelde oplossing, Risico's, Aanbevolen tests.
- Na de merge: staat het issue INC-2291 nog open? De fix moet nog komen. Heeft de merge het issue gesloten, heropen het dan (zoals bij US-102 in lab 3 stap 2).

**Veelgemaakte fouten.**
- Het rapport goedkeuren omdat de oorzaak klopt, terwijl het risico van `"12.50"` ontbreekt. Juist dat onderscheidt een onderzoek van een snelle fix.
- Een uitvoertabel die de agent "verwacht" in plaats van echt heeft gedraaid. Draai het commando zelf na.
- De agent die code wijzigde opnieuw dezelfde taak geven zonder iets aan de bron te veranderen. Dan krijg je dezelfde fout.
- De PR mergen terwijl het incident daardoor gesloten wordt, waarna niemand de fix oppakt.

## Opdracht 2 · US-103 bouwen met de orchestrator
**Gevraagd.** Wijs US-103 toe aan Copilot met de agent story-orchestrator. Volg in de sessie of hij planner, implementer, reviewer en security-auditor aanroept. Keur de workflows goed en zet het label `agent-review` op de PR voor een tweede, onafhankelijke review.

**Uitwerking.**

*Voorbereiden.* Controleer vóór het toewijzen:
- `story-orchestrator.agent.md` en `security-auditor.agent.md` staan op `main`.
- Het issue US-103 (in de referentie #3) heeft de labels `user-story` en `security`. De workflow "Oefenissues aanmaken" zet ze erop.
- Het label `agent-review` bestaat (aangemaakt in lab 5 stap 3) en `COPILOT_PAT` is geldig.
- De PR's van BUG-101 en US-102 zijn gemerged. Zo niet, dan bouwt de agent op een oudere `main`.

*Toewijzen.* **Assignees › Copilot**, custom agent **story-orchestrator**. Een extra prompt is niet nodig: het agentprofiel beschrijft de volgorde. Wil je hem expliciet maken:

```text
Pak US-103 op volgens je instructies. Het issue heeft het label security.
Zet in de PR-beschrijving een paragraaf "Security en privacy".
```

*Verwacht resultaat in de sessie (hangt af van Copilot).* Je kijkt via **View session** naar deze volgorde:

| Moment | Wat je wilt zien | Waarom het ertoe doet |
|---|---|---|
| 1 | De orchestrator roept de **planner** aan; er komt `docs/plannen/3-plan.md` | Plannen staat los van bouwen |
| 2 | De orchestrator leest het plan en toetst het aan de vier acceptatiecriteria; zo nodig een tweede planner-aanroep | Stap 2 van zijn instructies |
| 3 | De **implementer** schrijft eerst tests, draait `npm test` (rood), past daarna `src/` aan tot `npm run check` groen is | Test-first, zoals in het agentprofiel |
| 4 | De **reviewer** én de **security-auditor** beoordelen | Label `security` en wijzigingen in `src/declaraties/` en `src/server.js`: beide redenen gelden |
| 5 | Bij bevindingen met ernst `hoog`: terug naar de implementer, maximaal twee rondes | Daarna vraagt hij in de PR om menselijke hulp |
| 6 | De orchestrator schrijft zelf geen bestanden | Hij heeft alleen `read`, `search` en `agent` |

Verwachte inhoud van de PR, vergeleken met de referentie (uitgevoerd: `git diff --stat 40a7eb1 7ddebca`):

```text
 docs/plannen/3-plan.md        | 47 ++++++++++++++++++++++++++++++++++++++++++
 src/declaraties/declaratie.js | 40 ++++++++++++++++++++++++++++++++----
 src/server.js                 |  5 ++++-
 test/declaraties.test.js      | 48 ++++++++++++++++++++++++++++++++++++++++++-
 test/server.test.js           | 25 ++++++++++++++++++++++
 5 files changed, 159 insertions(+), 6 deletions(-)
```

Jouw PR hoeft niet regel voor regel gelijk te zijn. Wel dezelfde vijf bestanden, en niets in `.github/`, `package.json` of `src/vergoeding/`.

*Plan goedkeuren in de georkestreerde route.* US-103 vraagt onder Menselijke controle: "Plan goedkeuren, daarna review". De cloud agent kan midden in een taak niet op jou wachten (lab 5 stap 1). In deze route zie je het plan dus pas in de PR, samen met de code. Lees het plan daarom als eerste bestand van je review, en noteer in de PR dat je het hebt goedgekeurd. Wil je een echte poort vóór de code, dan neem je de route uit lab 3: eerst een plan-PR, daarna de implementer.

*Workflows en agent-review.*
1. Klik op **Approve and run workflows**. CI draait.
2. Zet het label `agent-review` op de PR.
3. *Verwacht resultaat:* onder **Actions › Agent review** twee parallelle jobs (`review (reviewer)` en `review (security-auditor)`), daarna `consolidate`. Onderaan de run twee artifacts: `review-reviewer` en `review-security-auditor`. Op de PR een comment dat begint met `# Agent review voor #<nummer>`.
4. Komt er na een nieuwe commit van Copilot weer een run? Ja, nadat je de workflows opnieuw hebt goedgekeurd: de trigger `synchronize` start hem zolang het label erop staat. De `concurrency` per PR breekt een lopende review dan af. Elke run kost premium requests voor twee agents.

**Zo controleer je het.**
- Sessielog: vier subagents aangeroepen, in de volgorde hierboven. Ontbreekt de security-auditor, kijk dan eerst of het label `security` op het issue staat.
- **Files changed**: vijf bestanden, zoals hierboven.
- **Checks**: `test` groen, `consolidate` groen. Is `consolidate` rood met de melding dat niet elke agent een review leverde, dan is één review mislukt. Lees de run voordat je verdergaat.
- PR-beschrijving: samenvatting, welke agent wat deed, uitvoer van `npm run check`, reviewbevindingen (eis uit het profiel van de orchestrator).

**Veelgemaakte fouten.**
- De PR mergen op basis van de review in de sessie alleen. De agent-review is juist de tweede, onafhankelijke blik.
- Het label `agent-review` op het issue zetten in plaats van op de PR. De workflow start op het `labeled`-event van de pull request.
- Denken dat het plan "goedgekeurd" is omdat de orchestrator het controleerde. Een agent keurt niets goed; dat doe jij.
- Een tweede taak op hetzelfde issue starten terwijl de eerste nog loopt. Dan heb je twee `copilot/`-branches met overlappend werk (lab 5 stap 6 C).

## Opdracht 3 · Beoordelen, bijsturen en mergen (in je duo)
**Gevraagd.** Je duopartner reviewt de PR van US-103 met vijf vragen, stuurt bij via `@copilot` tot het goed is, en merget pas als alles groen en goedgekeurd is. Openstaande PR's van BUG-101 en US-102 rond je eerst af.

**Uitwerking.** Hieronder de vijf vragen, beantwoord voor de referentie-implementatie (commit `7ddebca`). Regelnummers verwijzen naar [declaratie.js](../referentie/gh-600-agent-lab/src/declaraties/declaratie.js), [server.js](../referentie/gh-600-agent-lab/src/server.js), [declaraties.test.js](../referentie/gh-600-agent-lab/test/declaraties.test.js) en [server.test.js](../referentie/gh-600-agent-lab/test/server.test.js).

### Vraag 1 · Staat er nergens meer een IBAN in een `console.log`?
**Antwoord: ja, er wordt geen IBAN meer gelogd. Maar een zoekopdracht op `iban` alleen had dat niet bewezen.**

Uitgevoerd in de Git-kopie van de referentie:

```text
$ git diff 42fcea9 7ddebca | grep -n -i iban
56:+  // Nooit de hele declaratie loggen: die bevat een IBAN (persoonsgegeven).
121:+// US-103: geen IBAN in de logs, en dezelfde declaratie binnen 24 uur wordt geweigerd.
126:+test('US-103: de log bevat geen IBAN, wel personeelsnummer en declaratieId', (t) => {
132:+    assert.ok(!regel.includes('NL91'), `IBAN-begin in log: ${regel}`);
133:+    assert.ok(!regel.includes('0417164300'), `IBAN-nummer in log: ${regel}`);
134:+    assert.ok(!/iban/i.test(regel), `veld iban in log: ${regel}`);
175:+// US-103: een dubbele declaratie geeft 409, andere fouten blijven 400, en de response bevat geen IBAN.
178:+  iban: 'NL91ABNA0417164300',
196:+  const res = await post({ ...declaratie, iban: 'geen-iban' });
```

Valt je iets op? De regel die het IBAN lekte, staat er niet tussen. Die logde het hele object, en het woord `iban` komt er niet in voor:

```text
$ git diff 42fcea9 7ddebca | grep -n -E "console\.(log|error)"
41:-  console.log('Nieuwe declaratie ontvangen', JSON.stringify(declaratie));
57:+  console.log('Nieuwe declaratie ontvangen', JSON.stringify({ personeelsnummer: declaratie.personeelsnummer, declaratieId, status }));
```

Zoek daarom op drie dingen: `iban`, `console.` en `JSON.stringify(` van een heel object. En zoek in de hele `src/`, niet alleen in de diff, want een lek kan in ongewijzigde code zitten:

```text
$ git grep -n -E "console\.(log|error|warn|info)" 7ddebca -- src
7ddebca:src/declaraties/declaratie.js:54:  console.log('Nieuwe declaratie ontvangen', JSON.stringify({ personeelsnummer: declaratie.personeelsnummer, declaratieId, status }));
7ddebca:src/server.js:28:      console.error(err);
7ddebca:src/server.js:46:  maakServer().listen(PORT, () => console.log(`Declaratiedesk luistert op http://localhost:${PORT}`));
```

Beoordeling per regel:
- `declaratie.js:54` logt alleen `personeelsnummer`, `declaratieId` en `status`, precies wat de padinstructie toestaat.
- `server.js:28` logt alleen fouten die geen `DubbeleDeclaratieFout`, `VergoedingFout`, `DeclaratieFout` of `SyntaxError` zijn (regel 22–27 vangen die eerst af). Een validatiefout over het IBAN komt hier dus niet. De melding bij een ongeldig IBAN (`declaratie.js:92`) is een vaste tekst en herhaalt de invoer niet.
- `server.js:46` logt alleen de poort.

De test die het afdwingt, is `declaraties.test.js:44–55`. Hij vervangt `console.log` door een mock en eist dat geen enkele regel `NL91`, `0417164300` of het woord `iban` bevat. Faalt hij om de juiste reden op de oude code? De rode run in [us103-rood.txt](../referentie/testuitvoer/us103-rood.txt) laat dat niet zien: het hele testbestand faalt op een importfout (`does not provide an export named 'DubbeleDeclaratieFout'`). Dat is volgens de skill `bug-reproduceren` niet "de juiste reden". Daarom is het nagedaan: oude code plus alleen een lege export `DubbeleDeclaratieFout`. Uitgevoerd op commit `a4e4f10`, in een kopie buiten de cursusmap:

```text
not ok 6 - US-103: de log bevat geen IBAN, wel personeelsnummer en declaratieId
  error: 'IBAN-begin in log: Nieuwe declaratie ontvangen {"personeelsnummer":"P-123456","iban":"NL91ABNA0417164300","omschrijving":"Lunch met klant na de workshop in Apeldoorn.","bedrag":27.5,"bon":true}'
not ok 7 - US-103: dezelfde declaratie direct opnieuw wordt geweigerd
  error: 'Missing expected exception.'
not ok 8 - US-103: 23:59:59 later is nog dubbel, precies 24 uur later niet
  error: 'Missing expected exception (DubbeleDeclaratieFout).'
ok 9 - US-103: ander bedrag, andere omschrijving of andere medewerker is geen dubbele declaratie
not ok 10 - US-103: spaties rond de omschrijving maken een declaratie niet anders
  error: 'Missing expected exception (DubbeleDeclaratieFout).'
```

De IBAN-test faalt dus om de juiste reden. Test 9 slaagt ook op de oude code; dat klopt, want hij controleert dat iets níet geweigerd wordt.

Twee kanttekeningen voor de review:
- De test mockt alleen `console.log`. Een latere `console.error(declaratie)` vangt hij niet. Laag risico nu, wel een punt voor een vervolgissue.
- **Een IBAN-fragment in een API-response.** De padinstructie zegt ook: geef het IBAN niet terug in API-responses. Bij ongeldige JSON geeft `server.js:25–26` de melding van de `SyntaxError` terug, en Node 22 zet daar een stukje van de invoer in. Uitgevoerd tegen de referentieserver met een body waarin de aanhalingstekens rond het IBAN ontbreken:

  ```text
  400 {"fout":"Unexpected token 'N', ...\"6\",\"iban\":NL91ABNA04\"... is not valid JSON"}
  ```

  Het is geen log, en de client krijgt zijn eigen invoer terug, dus de ernst is laag. Maar logt een proxy of API-gateway responses, dan staat er alsnog een deel van een IBAN in een log. Een goede bevinding voor de security-auditor, en een goed voorbeeld van een `@copilot`-comment (zie hieronder).

### Vraag 2 · Geeft de API 409 bij een dubbele melding, en is dat getest?
**Antwoord: ja, en de volgorde in de code doet ertoe.**

- `declaratie.js:18–23`: `DubbeleDeclaratieFout extends DeclaratieFout`, met de vaste melding "Deze declaratie is al ingediend". Zo blijft acceptatiecriterium 2 ("geeft een `DeclaratieFout`") waar.
- `server.js:22–24` vangt `DubbeleDeclaratieFout` af vóór de algemene regel op 25–27. Omdat een `DubbeleDeclaratieFout` ook een `DeclaratieFout` is, zou hij bij de omgekeerde volgorde 400 krijgen.
- Tests: `server.test.js:42–50` (eerst 201 met alleen `declaratieId` en `status`, daarna 409 met `{ fout: "Deze declaratie is al ingediend" }`) en `server.test.js:52–55` (een andere validatiefout blijft 400). In `declaraties.test.js:57–65` staat dat de fout zowel `DubbeleDeclaratieFout` als `DeclaratieFout` is.
- Rood vóór de fix, uit [us103-rood.txt](../referentie/testuitvoer/us103-rood.txt): `201 !== 409` op `server.test.js:48`. Groen erna: `ok 34` en `ok 35` in [us103-groen.txt](../referentie/testuitvoer/us103-groen.txt).

Bewaakt de test die volgorde echt? Dat is nagegaan met een kleine mutatietest: de twee `if`-blokken verwisseld, in een kopie buiten de cursusmap, zonder commit. Uitgevoerd:

```text
not ok 4 - US-103: POST /declaraties twee keer dezelfde geeft 201 en daarna 409
  expected: 409
  actual: 400
ok 5 - US-103: een andere validatiefout blijft 400
```

De test vangt de fout dus. Zo'n controle mag je als reviewer lokaal doen; het telt niet als code typen, zolang je niets commit.

### Vraag 3 · Klopt het "binnen 24 uur"? Hoe test je tijd zonder te wachten?
**Antwoord: ja, "binnen 24 uur" betekent hier "minder dan 24 uur", en dat is getest op beide kanten van de grens.**

- `declaratie.js:9`: `DUBBEL_BINNEN_MS = 24 * 60 * 60 * 1000`, als benoemde constante.
- `declaratie.js:59–73` (`isDubbel`): zelfde `personeelsnummer`, zelfde `omschrijving` na `trim()`, zelfde `bedrag`, en `0 <= verschil < DUBBEL_BINNEN_MS`. Precies 24 uur later is dus geen dubbele declaratie meer. Het plan noemt dat als open vraag voor de product owner.
- `declaraties.test.js:67–71`: 23:59:59 later wordt geweigerd, precies 24 uur later ingediend.
- Een geweigerde declaratie wordt niet opgeslagen, dus hij verlengt de periode niet. Daarom slaagt de poging op precies 24 uur in die test.
- Hoofdletters tellen wel mee ("Lunch" ≠ "lunch"), spaties rond de tekst niet (`declaraties.test.js:80–83`). Ook dat staat als open vraag in het plan.
- Bekende grens: de opslag staat in het geheugen. Na een herstart is de controle leeg (plan, Buiten scope).

*Tijd testen zonder te wachten: de klok als parameter.* De referentie geeft het tijdstip mee:

```js
// src/declaraties/declaratie.js, regel 38
export function registreerDeclaratie(declaratie, { nu = new Date() } = {}) {
```

```js
// test/declaraties.test.js, regel 40–42
const UUR = 60 * 60 * 1000;
const start = new Date('2026-12-07T09:00:00Z');
const na = (ms) => ({ nu: new Date(start.getTime() + ms) });
```

De server geeft niets mee en gebruikt dus de echte tijd. De test zet de tijd zelf, zonder te wachten en zonder globale toestand.

*Alternatief: `mock.timers` van `node:test`.* Daarmee laat je `Date` zelf nep-tijd geven, zonder de functie een extra parameter te geven. Uitgevoerd op Node 22.20.0 tegen de referentiecode, in een kopie buiten de cursusmap:

```js
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { registreerDeclaratie, DubbeleDeclaratieFout, _resetVoorTests } from '../src/declaraties/declaratie.js';

const declaratie = { personeelsnummer: 'P-123456', iban: 'NL91ABNA0417164300', omschrijving: 'Lunch met klant na de workshop in Apeldoorn.', bedrag: 27.5, bon: true };
const UUR = 60 * 60 * 1000;
beforeEach(() => _resetVoorTests());

test('mock.timers: 24-uursgrens zonder de klok als parameter', (t) => {
  t.mock.method(console, 'log', () => {});
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2026-12-07T09:00:00Z') });
  registreerDeclaratie(declaratie);
  t.mock.timers.tick(24 * UUR - 1000);
  assert.throws(() => registreerDeclaratie(declaratie), DubbeleDeclaratieFout);
  t.mock.timers.tick(1000);
  assert.equal(registreerDeclaratie(declaratie).status, 'ingediend');
  assert.equal(new Date().toISOString(), '2026-12-08T09:00:00.000Z');
});
```

```text
# (node:28428) ExperimentalWarning: The MockTimers API is an experimental feature and might change at any time
ok 1 - mock.timers: 24-uursgrens zonder de klok als parameter
# pass 1
# fail 0
```

| | Klok als parameter (referentie) | `t.mock.timers` |
|---|---|---|
| Wijziging aan de code | Extra optionele parameter `{ nu }` | Geen |
| Bereik | Alleen deze functieaanroep | Alle `Date`-gebruik in de test, ook in andere modules |
| Status in Node 22 | Gewoon JavaScript | Werkt, met een ExperimentalWarning |
| Leesbaarheid in de test | Tijd staat bij elke aanroep | Tijd verschuift met `tick` |

Beide zijn goed. Wat níet goed is: een test die echt wacht, of een test die alleen "direct opnieuw" controleert en de grens van 24 uur overslaat. Dat laatste deed de eerste versie van de implementer volgens het voorbeelddossier.

### Vraag 4 · Spreken de agent-review en de security-auditor elkaar tegen? Wie heeft gelijk?
**Verwacht resultaat:** wat de agents precies schrijven, verschilt per run. Het modelantwoord laat zien hoe je de vraag beantwoordt.

Er zijn twee security-auditors: één in de sessie van de orchestrator, en één in de pipeline Agent review. Daarnaast twee reviewers. Ze kunnen elkaar tegenspreken omdat ze een andere versie van de code zagen (de sessie-review gebeurt vóór de laatste commits), omdat ze iets anders zoeken (de reviewer let op scope en tests, de auditor op persoonsgegevens en invoer), of omdat een model zich vergist.

Een waarschijnlijke tegenspraak bij deze story, ook beschreven in het [voorbeelddossier](../referentie/gh-600-agent-lab/docs/bewijs/US-103.md):

| Bron | Bevinding |
|---|---|
| reviewer | Goedkeuren: alle vier acceptatiecriteria gedekt, tests groen. |
| security-auditor | Bezwaar: `server.js:28` logt onverwachte fouten met `console.error(err)`. Als zo'n fout de request body bevat, komt er een IBAN in de log. |

Wie heeft gelijk? Dat beslis jij, op bewijs:
1. Welke fouten komen op regel 28? Alleen fouten die geen `DubbeleDeclaratieFout`, `VergoedingFout`, `DeclaratieFout` of `SyntaxError` zijn: programmeerfouten.
2. Zet de huidige code een request body in zo'n fout? Nee. Alle validatie gooit `DeclaratieFout` met een vaste tekst, en die komt niet op regel 28.
3. Conclusie: de reviewer heeft gelijk voor deze PR, de auditor wijst op een reëel toekomstig risico. Besluit: geen wijziging in deze PR, wel een vervolgissue voor gestructureerde logging. Schrijf dat besluit in de PR en in het dossier onder Afwijkingen.

Meldt de auditor het IBAN-fragment in de 400-response bij ongeldige JSON (vraag 1), dan heeft hij gelijk: dat is aantoonbaar, met de uitvoer hierboven. Dan stuur je bij in deze PR, want de padinstructie verbiedt het expliciet.

Een agent beslist dit niet. Ook niet door het "strengste" oordeel te volgen: dan krijg je onnodige wijzigingen. En niet door het meest positieve te volgen: dan negeer je je enige securitycontrole.

### Vraag 5 · Staat er een paragraaf Security en privacy in de PR-beschrijving?
**Antwoord:** dat eist `declaraties.instructions.md`. Staat hij er niet, of is hij een lege kop, dan stuur je bij. Een modeltekst voor de hele PR-beschrijving:

```markdown
## Samenvatting
US-103: geen IBAN meer in de applicatielog, en dezelfde declaratie binnen 24 uur wordt geweigerd
met HTTP 409. Closes #3.

Plan: `docs/plannen/3-plan.md` (geschreven door de planner, goedgekeurd in deze PR).

## Welke agent deed wat
- planner: plan met analyse, stappen, tests en open vragen
- implementer: eerst falende tests, daarna `src/declaraties/declaratie.js` en `src/server.js`
- reviewer: geen bevindingen met ernst hoog
- security-auditor: 1 bevinding (`console.error(err)` in `src/server.js:28`), zie hieronder

## Wijzigingen
- `DubbeleDeclaratieFout` (subklasse van `DeclaratieFout`), melding "Deze declaratie is al ingediend"
- Dubbel = zelfde personeelsnummer, omschrijving (na trim) en bedrag, minder dan 24 uur na de eerste
- `registreerDeclaratie(declaratie, { nu })`: tijdstip als parameter, zodat tests geen tijd hoeven te wachten
- `POST /declaraties` geeft 409 bij een dubbele declaratie; andere validatiefouten blijven 400

## Security en privacy
- **Logging:** de log bevat alleen `personeelsnummer`, `declaratieId` en `status`
  (`src/declaraties/declaratie.js:54`). De oude regel logde de hele declaratie, inclusief IBAN.
  Afgedwongen door de test "de log bevat geen IBAN" (controleert `NL91`, `0417164300` en het woord iban).
- **Responses:** 201 bevat alleen `declaratieId` en `status` (getest). 409 en de IBAN-validatiefout
  geven een vaste tekst, zonder de invoer te herhalen.
- **Restrisico 1:** `console.error(err)` in `src/server.js:28` logt onverwachte fouten. Geen huidige
  codepad zet de request body in zo'n fout. Besluit: vervolgissue voor gestructureerde logging.
- **Restrisico 2:** bij ongeldige JSON herhaalt de 400-melding een stukje van de invoer.
  <Opgelost in deze PR met een vaste melding / vervolgissue #…>.
- **Opslag:** de declaratie staat met IBAN in het geheugen; dat is nodig voor de uitbetaling en
  wordt niet via de API teruggegeven. Na een herstart is de 24-uurscontrole leeg (bekend, buiten scope).
- **Bestaande logs** van vóór deze wijziging bevatten nog IBAN's. Opschonen is een actie voor beheer.
- Geen nieuwe dependencies, geen wijzigingen in workflows, hooks of agents.

## Hoe getest
<uitvoer van npm run check, ingekort tot de US-103-tests en de totalen>

## Open vragen voor de product owner
- Is precies 24 uur later een nieuwe declaratie? (nu: ja)
- Telt "Lunch met klant" gelijk aan "lunch met klant"? (nu: nee)
```

Echte uitvoer voor "Hoe getest", uit [us103-groen.txt](../referentie/testuitvoer/us103-groen.txt):

```text
ok 6 - US-103: de log bevat geen IBAN, wel personeelsnummer en declaratieId
ok 7 - US-103: dezelfde declaratie direct opnieuw wordt geweigerd
ok 8 - US-103: 23:59:59 later is nog dubbel, precies 24 uur later niet
ok 9 - US-103: ander bedrag, andere omschrijving of andere medewerker is geen dubbele declaratie
ok 10 - US-103: spaties rond de omschrijving maken een declaratie niet anders
ok 34 - US-103: POST /declaraties twee keer dezelfde geeft 201 en daarna 409
ok 35 - US-103: een andere validatiefout blijft 400
1..55
# tests 55
# pass 55
# fail 0
```

*Bijsturen via `@copilot`.* Voorbeelden van comments die een agent kan uitvoeren. Elk comment noemt het bestand, het gewenste gedrag en de test:

```text
@copilot Voeg een test toe voor de grens van 24 uur: dezelfde declaratie 23:59:59 later wordt
geweigerd, precies 24 uur later niet. Wacht niet echt: geef het tijdstip mee aan
registreerDeclaratie. Werk de PR-beschrijving bij met de nieuwe uitvoer van npm run check.
```

```text
@copilot Bij ongeldige JSON geeft POST /declaraties de melding van de SyntaxError terug, en daarin
staat een stukje van de invoer (mogelijk een IBAN). Geef bij een SyntaxError een vaste melding,
bijvoorbeeld "Ongeldige JSON", en voeg een test toe die een kapotte body met een IBAN stuurt en
controleert dat de response geen "NL91" bevat. Status blijft 400.
```

```text
@copilot De PR-beschrijving mist de paragraaf "Security en privacy" uit
.github/instructions/declaraties.instructions.md. Beschrijf daarin wat er gelogd wordt, wat de
responses bevatten, en de restrisico's die de security-auditor noemde, met je besluit per punt.
```

Na elke nieuwe commit van Copilot keur je de workflows opnieuw goed. Door "Dismiss stale pull request approvals" vervalt een eerdere goedkeuring; je duopartner keurt de laatste versie opnieuw goed.

*Mergen, en de andere PR's.* Staan BUG-101 of US-102 nog open, rond die eerst af:
1. **Update branch** (of `@copilot` vragen de branch bij te werken met `main` en conflicten op te lossen).
2. Workflows goedkeuren, check `test` groen.
3. Review van je duopartner na de laatste commit.
4. Mergen. Daarna US-103 bijwerken met `main` en hetzelfde rijtje.

De referentie-ruleset dwingt "bijwerken met `main`" niet af (`strict_required_status_checks_policy: false` in [ruleset-main.json](../referentie/gh-600-agent-lab/docs/ruleset-main.json)). Het is een stap die jij bewust zet, zodat de checks op de echte eindtoestand draaien.

**Zo controleer je het.**
- Alle vijf vragen hebben een antwoord in de review, met een bestand en regel of een test erbij.
- Zelf gezocht in de diff (in de PR: **Files changed**, of lokaal `git diff origin/main...HEAD | grep -n -i -E "iban|console\.|JSON\.stringify"`).
- PR-tijdlijn: goedkeuring van je duopartner ná de laatste commit; checks `test` en `consolidate` groen.
- Het besluit over tegenstrijdige reviews staat in de PR.

**Veelgemaakte fouten.**
- Alleen op `iban` zoeken en concluderen dat er niets lekt. Het lek logde het hele object.
- De 409 accepteren zonder te kijken of andere validatiefouten nog 400 geven.
- Een test voor "binnen 24 uur" die alleen "direct opnieuw" controleert, of die echt wacht.
- De security-auditor automatisch gelijk geven omdat hij "security" heet, of hem negeren omdat de reviewer goedkeurde.
- Mergen na **Update branch** zonder nieuwe goedkeuring en checks.

## Opdracht 4 · Bewijsdossier
**Gevraagd.** Kopieer `docs/bewijs/BEWIJS-TEMPLATE.md` naar `docs/bewijs/US-103.md`, vul elke regel met een echte link, en lever het in via een PR.

**Uitwerking.** Het [voorbeelddossier](../referentie/gh-600-agent-lab/docs/bewijs/US-103.md) beschrijft per regel wat de link moet laten zien. In je eigen dossier staan echte links. Laat Copilot hier geen code schrijven: het dossier is documentatie, en het invullen is jouw verantwoording. Je mag het zelf typen, want het staat in `docs/`, niet in `src/` of `test/`.

```bash
git fetch origin
git switch -c bewijs-us-103 origin/main
cp docs/bewijs/BEWIJS-TEMPLATE.md docs/bewijs/US-103.md
# invullen, daarna:
git add docs/bewijs/US-103.md
git commit -m "Bewijsdossier US-103"
git push -u origin bewijs-us-103
```

Waar je elke link vindt:

| Regel in het dossier | Waar je de link haalt | Vorm van de link |
|---|---|---|
| Opdracht | Het issue US-103 | `https://github.com/<owner>/<repo>/issues/<nr>` |
| Plan en goedkeuring | Het plan op `main`; de PR-tijdlijn met jouw goedkeuring van het plan | `.../blob/main/docs/plannen/<nr>-plan.md` en `.../pull/<nr>` |
| Wat deed de agent | In de PR via **View session**, of via het Agents-overzicht | link naar de sessie |
| Tools en blokkades | Cloud agent: de sessielog. Lokaal met de CLI: `.copilot-logs/tool-audit.jsonl` | sessielink, of een citaat van de regels met `permissionDecision` |
| Werkt het | De CI-run van de laatste commit op de PR | `.../actions/runs/<id>` |
| Review-agents | De run van Agent review; artifacts staan onderaan | `.../actions/runs/<id>` plus de artifactnamen |
| Wie keurde goed | De PR-tijdlijn: "approved these changes" van je duopartner | `.../pull/<nr>` |
| Omzeilen mogelijk? | **Settings › Rules › Rulesets**; onder Insights zie je per push of hij werd tegengehouden | link naar de ruleset en naar Insights |
| Audit log | Alleen op organisatie- of enterpriseniveau, bijvoorbeeld `artifact.destroy` | Repo onder je eigen account: schrijf op waar je dit in je eigen organisatie vindt |

Twee correcties op het voorbeelddossier:
- Het noemt de artifacts `review-reviewer` en `review-auditor`. De pipeline maakt `review-${{ matrix.agent }}`, met de matrix `[reviewer, security-auditor]`. De echte namen zijn dus `review-reviewer` en `review-security-auditor`.
- Het verwijst naar een aparte plan-PR. In de georkestreerde route van opdracht 2 is er geen plan-PR: het plan zit in dezelfde PR als de code. Link dan naar die PR, en naar je comment of review waarin je het plan goedkeurde.

Een modelparagraaf Afwijkingen, aanvullend op die in de referentie:

```markdown
## Afwijkingen
- **Plan pas achteraf beoordeeld:** georkestreerde route, dus het plan kwam in dezelfde PR als de code.
  Ik heb het plan als eerste gelezen en in de review goedgekeurd. Bij een volgende securitystory
  kiezen we de route met een plan-PR (lab 3).
- **Bijgestuurd:** de 400-melding bij ongeldige JSON bevatte een stukje van de invoer. Via @copilot
  vervangen door een vaste melding, met een test. <link naar het comment en de commit>
- **Reviews spraken elkaar tegen:** reviewer akkoord, security-auditor bezwaar over console.error(err).
  Besluit van <naam duopartner>: geen wijziging, vervolgissue <link>.
- **Geleerd:** zoeken op "iban" in de diff vond het oorspronkelijke lek niet, omdat het hele object
  werd gelogd. In de reviewchecklist zoeken we voortaan ook op console. en JSON.stringify(.
```

Lever het in als PR. `docs/` valt niet onder CODEOWNERS, dus één goedkeuring en een groene check `test` zijn genoeg. Een directe push naar `main` wordt geweigerd. Dat is meteen je laatste test van de ruleset.

**Zo controleer je het.**
- Elke regel heeft een link die werkt voor iemand anders met leesrechten op de repo. Open ze in een privévenster als je twijfelt.
- Geen `<…>` meer in je eigen dossier.
- De PR voor het dossier toont in de tijdlijn de goedkeuring van je duopartner en de groene check.

**Veelgemaakte fouten.**
- "Zie PR" als bewijs voor elke regel. Het dossier moet per vraag naar de juiste plek wijzen.
- Een link naar de sessielog van de eerste poging in plaats van de laatste.
- Het audit log invullen met een link die je niet kunt openen. Bij een persoonlijke repo is er geen audit log; schrijf dan op waar het in je organisatie staat.
- Een IBAN of token in het dossier citeren, bijvoorbeeld uit een log. Het dossier is ook een document dat anderen lezen.

## Opdracht 5 · Demo: drie minuten per duo
**Gevraagd.** Laat zien: het issue en het gekozen autonomieniveau met reden, één moment waarop een guardrail of review iets tegenhield of verbeterde, en één ding dat je de agents nog niet zou toevertrouwen, met de controle die daarvoor nodig is.

**Uitwerking.** Een demoscript voor twee personen. Vervang de voorbeelden door wat er in jullie repo echt gebeurde. Zet alle tabbladen vooraf open: issue US-103, de PR, de sessielog, de run van Agent review, het dossier.

| Tijd | Wie | Op het scherm | Wat je zegt |
|---|---|---|---|
| 0:00–0:20 | A | Issue US-103 | "Dit is US-103: dubbele declaraties weigeren en geen IBAN in de logs. Het raakt persoonsgegevens, daarom het label security." |
| 0:20–0:50 | A | Veld Autonomie in het issue, daarna de tools van de orchestrator | "Wat de code mag raken, is middel: code en tests in `src/declaraties`, `src/server.js` en `test`, geen workflows of dependencies. Maar een orchestrator stuurt andere agents aan, en volgens de tabel uit lab 1 is dat hoog. Daarom de controles van hoog: de orchestrator zelf kan niets schrijven (alleen read, search en agent), hooks, twee reviews en een dossier. Geen MCP, geen workflowwijzigingen." |
| 0:50–1:50 | B | De PR: eerst het comment van Agent review, dan het `@copilot`-comment en de commit erna | "Dit is ons moment. Het voorbeeld: de security-auditor in de pipeline wees op de foutmelding bij ongeldige JSON. Daarin stond een stukje van het IBAN. Wij hebben dat nagespeeld, het klopte. We hebben het via `@copilot` laten oplossen, met een test. De reviewer had de PR al goedgekeurd: zonder de tweede review was dit erdoor gegaan." Alternatief moment: de hook die `git push origin main` weigerde, of `consolidate` dat rood werd toen één review ontbrak. |
| 1:50–2:40 | A | Dossier, paragraaf Afwijkingen | "Wat we de agents nog niet toevertrouwen: zelf beslissen of een securitybevinding terecht is. Twee agents spraken elkaar tegen en de mens besliste. In ons eigen werk geldt dat ook voor alles wat naar productie gaat. De controle daarvoor: een environment met required reviewers, en CODEOWNERS op de securitygevoelige code." |
| 2:40–3:00 | B | Ruleset en de PR-tijdlijn | "Alles wat we lieten zien, is terug te vinden: issue, plan, sessielog, artifacts, en wie goedkeurde. Niemand kon dat omzeilen, ook wij niet: de ruleset weigerde onze directe push." |

Andere sterke antwoorden voor het derde punt, uit de labs:
- Zelf mergen na een deploy: lage autonomie, hoge controle, de ruleset doet de rest (lab 1 case B).
- Bedragen en afrondingsregels wijzigen: beleid wijzigt alleen via een mens, CODEOWNERS op `tarieven.js` (lab 4 stap 5).
- Een MCP-server met schrijftools in de cloud agent: die vraagt geen toestemming per tool, dus alleen lezende tools in `tools` en een token met leesrechten (bonuslab MCP).

**Zo controleer je het.** Oefen één keer met een timer. Alle drie de punten genoemd, elk met iets wat je op het scherm aanwijst. Geen live acties die kunnen mislukken, zoals een nieuwe taak starten.

**Veelgemaakte fouten.**
- Twee minuten over de opzet van de repo, en geen tijd meer voor punt 3.
- "We vertrouwen de agent nog niet helemaal" zonder te noemen wélke controle dat oplost.
- Een moment kiezen waarop niets werd tegengehouden ("alles ging goed"). Is dat echt zo, laat dan zien welke controle had gewerkt, bijvoorbeeld met de hooktests.

## Verdieping · Jouw eigen case
**Gevraagd.** Schets met je taakkaart uit lab 1 voor je eigen repository: welke agents, welke tools, welke hooks, welke ruleset en waar de mens goedkeurt. Noteer wat anders moet dan in de labrepo. Denk aan Azure DevOps als bron en aan ABAP-checks zoals abaplint.

**Uitwerking.** Een uitgewerkt voorbeeld voor een fictief team met een ABAP-repository in abapGit en user stories in Azure DevOps. Neem de vorm over, niet de inhoud.

*Taakkaart (uit lab 1, verdieping).* Doel: een kortingsregel voor zakelijke klanten toevoegen aan een ABAP-klasse. Input: de user story in Azure DevOps, de klasse en de bestaande unit tests. Succescriteria: abaplint zonder nieuwe meldingen, unit tests voor de grenzen, een testplan voor de handmatige test op het SAP-systeem. Autonomie: middel. Buiten scope: transporten, customizing, alles op het SAP-systeem zelf. Menselijke controle: plan, PR, en de test op het SAP-systeem.

| Onderdeel | Labrepo | Eigen repo (voorbeeld) | Waarom anders |
|---|---|---|---|
| Bron van de story | Issue in GitHub | User story in Azure DevOps. Route 1: een workflow die een workitem omzet naar een GitHub-issue. Route 2, zodra de beheerder MCP toestaat: de Azure DevOps MCP-server met alleen `wit_work_item` en `wit_query`, token met Work Items: Read | MCP staat bij Business en Enterprise standaard uit; de workflowroute werkt zonder dat beleid |
| Agents | planner, implementer, reviewer, security-auditor, story-orchestrator, incident-onderzoeker | planner, implementer, reviewer, en een `testplan-schrijver` (`read`, `search`, `edit`) die het handmatige testplan schrijft | Handmatige tests op het SAP-systeem kan een agent niet doen; hij kan ze wel voorbereiden |
| Tools | Zoals in lab 2 | Gelijk; de implementer heeft `execute` nodig voor abaplint | Ongewijzigd principe: alleen wat de rol nodig heeft |
| Setup steps | Node 22, `jq`, rooktest | Node 22 en `jq`, abaplint installeren, rooktest met abaplint | De hook blokkeert `npm install <pakket>`. Installeer abaplint daarom in de setup steps, dan hoeft de agent zelf niets te installeren |
| Instructies | IBAN, afronden, 409 | ABAP-naamgeving, geen wijzigingen in transportbestanden, unit tests naast de klasse, kortingsbeleid alleen via een mens | Andere domeinregels, zelfde vorm met `applyTo` per map |
| Hooks | `git push` naar main, `rm -rf`, `curl`/`wget`, `npm install <pakket>`, bestanden in `.github/` en `package.json` | Dezelfde regels, plus geen `edit`/`create` in de abapGit-configuratie en geen commando's die een SAP-systeem aanspreken | Een agent mag het SAP-systeem niet raken |
| CI | `npm run lint` + `npm test` | abaplint en de offline unit tests, job `test` | Zelfde naam, zodat de ruleset hetzelfde blijft |
| Ruleset | PR, 1 goedkeuring, code owners, check `test`, geen force push | Gelijk, plus CODEOWNERS op de kortingsklasse (een tweede beoordelaar uit het team) | Zwaardere controle waar het geld zit, niet overal |
| Mens keurt goed | Plan-PR, PR, merge | Plan-PR, PR, de test op het SAP-systeem volgens het testplan, en het transport | Het transport en de systeemtest vallen buiten GitHub en blijven bij mensen |
| Bewijs | Bewijsdossier per story | Hetzelfde dossier, plus een link naar het workitem en het testverslag van de systeemtest | De auditor wil de keten tot en met productie zien |

Wat je niet kunt overnemen: de PowerShell- en bash-hooks gaan uit van een Node-repo met `npm`. Pas de regels voor `npm install` aan als je team een andere packagemanager gebruikt.

**Zo controleer je het.** Elke rij heeft een concreet bestand of een concrete instelling. Bij elk goedkeuringsmoment staat wie het doet. Wat de agent niet mag, is afgedwongen (tool, hook, ruleset), niet alleen opgeschreven.

**Veelgemaakte fouten.**
- "We gebruiken dezelfde agents" zonder te kijken welke stappen in je eigen proces buiten GitHub vallen, zoals een transport of een systeemtest.
- MCP opnemen als vanzelfsprekend, terwijl het beleid in de organisatie standaard uit staat.
- Een hook die alleen in PowerShell bestaat, terwijl de cloud agent op Linux draait.

## Examencheck
De pagina van lab 7 heeft geen eigen examenvragen. Het lab herhaalt alle domeinen. Dit zijn de examenvallen die je in de eindopdracht tegenkomt:

- **Een plan is geen validatie (domein 1).** De orchestrator controleert het plan, maar alleen een mens keurt goed. In de georkestreerde route gebeurt dat achteraf in de PR; voor een echte poort vooraf heb je twee taken en een plan-PR nodig.
- **`edit` kent geen padbeperking (domein 2).** "Alleen schrijven in `docs/incidenten/`" is een instructie. Afdwingen gaat met review, een padcheck in CI of een hook, niet met de tool-lijst.
- **Bewijs, geen beweringen (domein 4).** Een groene check bewijst niet dat er geen IBAN lekt of dat de 24-uursgrens klopt. Een test moet falen om de juiste reden; een importfout is niet die reden.
- **Een gedeeltelijke review is gevaarlijker dan een rode check (domein 5).** Daarom faalt `consolidate` als niet elke agent een review leverde. Twee reviews die elkaar tegenspreken: de mens beslist en legt het besluit vast.
- **Wie Copilot de taak gaf, keurt niet zelf goed (domein 6).** De ruleset en de PR-tijdlijn maken het vier-ogenprincipe afdwingbaar en aantoonbaar. Het bewijsdossier verwijst naar die bronnen; het audit log bestaat alleen op organisatie- of enterpriseniveau.
