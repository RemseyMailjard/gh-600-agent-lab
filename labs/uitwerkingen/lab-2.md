# Uitwerking lab 2 · Instructies, agents en tools

> **Online:** [Lab 2 · Instructies, agents en tools](https://www.skills4-it.nl/online-leeromgeving/gh-600-lab/lab-2.html) · **Examendomein:** 2, tool use en interactie met de omgeving (20–25%) · **Duur:** ± 90 minuten
> **Referentie:** [`copilot-instructions.md`](../referentie/gh-600-agent-lab/.github/copilot-instructions.md) · [`instructions/`](../referentie/gh-600-agent-lab/.github/instructions/) · [`agents/`](../referentie/gh-600-agent-lab/.github/agents/) · [`skills/bug-reproduceren/SKILL.md`](../referentie/gh-600-agent-lab/.github/skills/bug-reproduceren/SKILL.md) · [`copilot-setup-steps.yml`](../referentie/gh-600-agent-lab/.github/workflows/copilot-setup-steps.yml) · BUG-101: [`bereken.js`](../referentie/gh-600-agent-lab/src/vergoeding/bereken.js), [`vergoeding.test.js`](../referentie/gh-600-agent-lab/test/vergoeding.test.js), [`bug101-rood.txt`](../referentie/testuitvoer/bug101-rood.txt), [`bug101-groen.txt`](../referentie/testuitvoer/bug101-groen.txt)

## In het kort
Na lab 2 kent Copilot je repo (repository-instructies en twee padinstructies), heb je vier custom agents met elk alleen de tools die ze nodig hebben, een skill die een bug eerst laat reproduceren, en setup steps die de cloud agent een groene basis geven. Daarna heeft de cloud agent BUG-101 opgepakt in een draft-PR, die je in lab 4 beoordeelt. De kern zit in het verschil tussen sturen en begrenzen: instructies en skills sturen, de `tools`-lijst begrenst, en wat `tools` niet kan (zoals een padbeperking) dwing je later af met hooks en reviews.

| Opdracht | Wat je oplevert | Referentie | Klaar als |
|---|---|---|---|
| 1 · Repository-instructies | `.github/copilot-instructions.md` | [`copilot-instructions.md`](../referentie/gh-600-agent-lab/.github/copilot-instructions.md) | Onder 40 regels, grenzen met uitzondering, gepusht |
| 2 · Padinstructies | `vergoeding.instructions.md`, `declaraties.instructions.md` | [`instructions/`](../referentie/gh-600-agent-lab/.github/instructions/) | `applyTo` klopt, gepusht |
| 3 · Vier custom agents | planner, implementer, reviewer, incident-onderzoeker | [`agents/`](../referentie/gh-600-agent-lab/.github/agents/) | `tools`-regels zoals in de tabel; agents in de keuzelijst |
| 4 · Skill | `.github/skills/bug-reproduceren/SKILL.md` | [`SKILL.md`](../referentie/gh-600-agent-lab/.github/skills/bug-reproduceren/SKILL.md) | `name` en `description` aanwezig, gepusht |
| 5 · Setup steps | `.github/workflows/copilot-setup-steps.yml` | [`copilot-setup-steps.yml`](../referentie/gh-600-agent-lab/.github/workflows/copilot-setup-steps.yml) | Run onder Actions is groen |
| 6 · Eerste cloud agent-taak | Draft-PR voor **[agent] BUG-101** | [`bug101-rood.txt`](../referentie/testuitvoer/bug101-rood.txt), [`bug101-groen.txt`](../referentie/testuitvoer/bug101-groen.txt) | PR open, checks groen na goedkeuring, sessielog bekeken |
| Verdieping · MCP | Afweging: één server, smalle tools, policy | – | Je kunt de configuratie en het beleid uitleggen |

## Opdracht 1 · Repository-instructies laten schrijven en aanscherpen
**Gevraagd.** Laat Copilot in agent mode een eerste `.github/copilot-instructions.md` schrijven, beoordeel die zelf, vergelijk met de referentie en push naar `main`.

**Uitwerking.** De prompt (Copilot Chat, modus Agent):

```text
Maak .github/copilot-instructions.md voor deze repository. Bekijk eerst package.json, src/ en test/.
Neem op: de stack en dat er geen dependencies bij mogen, hoe je test (npm run check), dat een bug altijd begint met een falende test, waar plannen komen (docs/plannen/<issuenummer>-plan.md), wat er in een PR-beschrijving moet staan, en de grenzen: geen wijzigingen in .github/workflows/, .github/hooks/, .github/agents/ of package.json tenzij de taak daar expliciet om vraagt, nooit pushen naar main en nooit een IBAN loggen.
Houd het onder de 40 regels.
```

*Modelantwoord:* de referentie (22 regels, `git show origin/oplossing:.github/copilot-instructions.md`):

```markdown
# Instructies voor Copilot: Veilig Verzekerd declaratiedesk

## Project
- Node.js 22, ES modules, **geen dependencies**. Voeg geen npm-pakketten toe.
- Tests met `node:test` en `node:assert/strict` in `test/`.
- Controleer je werk altijd met `npm run check` (lint + tests) voordat je een pull request voorstelt.

## Werkwijze
- Begin bij een bug met een **falende test** die de bug reproduceert. Pas daarna de code aan.
- Houd wijzigingen klein en binnen de scope van het issue. Raak geen bestanden aan die het issue niet noemt.
- Schrijf een plan in `docs/plannen/<issuenummer>-plan.md` als de taak meer dan één bestand in `src/` raakt.
- Beschrijf in elke pull request: wat er veranderd is, waarom, hoe je het getest hebt (met de uitvoer van `npm run check`) en welke risico's er zijn.

## Code
- Domeintermen in het Nederlands (`declaratie`, `vergoeding`, `categorie`), zoals de bestaande code.
- Tarieven, percentages en grenzen staan als constante in `src/vergoeding/tarieven.js`, nooit los in de rekencode.
- Fouten van de gebruiker gooi je als `VergoedingFout` of `DeclaratieFout`; de server maakt daar een 4xx van.

## Grenzen
- Wijzig nooit `.github/workflows/`, `.github/hooks/`, `.github/agents/` of `package.json`, tenzij het issue daar expliciet om vraagt.
- Push nooit rechtstreeks naar `main`. Werk altijd via een branch en een pull request.
- Log of print nooit persoonsgegevens zoals een IBAN, en zet geen geheimen in code, logs of comments.
```

Zo toets je de versie van Copilot aan de prompt en de referentie:

| Gevraagd in de prompt | In de referentie | Waar je op let bij de versie van Copilot |
|---|---|---|
| Stack, geen dependencies | Node.js 22, ES modules, geen npm-pakketten | Noemt hij geen framework dat er niet is (Jest, Express, TypeScript)? |
| Testen met `npm run check` | Lint plus tests, vóór elke PR | Bestaat elk genoemd script echt in `package.json` (`start`, `test`, `lint`, `check`)? |
| Bug begint met falende test | Regel 9 | Staat het als harde werkwijze, niet als "overweeg"? |
| Plannen in `docs/plannen/` | Met een drempel: meer dan één bestand in `src/` | Een drempel voorkomt een plan voor elke typfout |
| Inhoud PR-beschrijving | Wat, waarom, hoe getest (met uitvoer), risico's | Uitvoer van `npm run check` hoort erin als bewijs |
| Grenzen met uitzondering | Vier paden, "tenzij het issue daar expliciet om vraagt" | Zie de kanttekening hieronder |
| Nooit naar `main`, nooit een IBAN loggen | Regels 21 en 22, plus geen geheimen | Concreet genoemd, niet "wees voorzichtig met gegevens" |

De referentie voegt een blok **Code** toe (domeintermen, constanten in `tarieven.js`, foutklassen). Dat is een goede aanvulling: die afspraken haalt een agent niet betrouwbaar uit de code zelf.

**Kanttekening bij "tenzij".** De prompt zegt "tenzij de *taak* daar expliciet om vraagt", de referentie zegt "tenzij het *issue* daar expliciet om vraagt". In VS Code is er geen issue: als je in opdracht 3 vraagt om agents in `.github/agents/` te maken, is "de taak" de duidelijkere formulering. Weigert Copilot in opdracht 3, pas de zin dan aan naar "de taak".

```bash
git diff origin/oplossing -- .github/copilot-instructions.md   # jouw versie naast de referentie
git add .github/copilot-instructions.md
git commit -m "Repository-instructies voor Copilot"
git push
```

**Zo controleer je het.**
- `wc -l .github/copilot-instructions.md` geeft minder dan 40 regels (referentie: 22).
- Alle vier de verboden paden staan erin, elk met de uitzondering.
- Op github.com staat het bestand op `main`.

**Veelgemaakte fouten.**
- De versie van Copilot zonder lezen overnemen. Copilot verzint soms scripts (`npm run test:unit`) of een testframework dat de repo niet gebruikt.
- Vage grenzen ("wees voorzichtig met workflows"). Een agent kan alleen iets met concrete paden en concrete verboden.
- Geen uitzondering bij de grenzen, waardoor Copilot in opdracht 3 weigert agents te maken.
- Denken dat deze regels iets afdwingen. Het is een verzoek aan het model; het slot op deze mappen komt in lab 6 (hook en CODEOWNERS).

## Opdracht 2 · Padinstructies voor vergoeding en declaraties
**Gevraagd.** Maak twee instructiebestanden met `applyTo`, zodat domeinregels alleen meegaan als het werk die paden raakt.

**Uitwerking.** Neem de twee bestanden van de labpagina over. Ze komen inhoudelijk overeen met de referentie: [`vergoeding.instructions.md`](../referentie/gh-600-agent-lab/.github/instructions/vergoeding.instructions.md) en [`declaraties.instructions.md`](../referentie/gh-600-agent-lab/.github/instructions/declaraties.instructions.md). De verschillen zijn klein:

| Bestand | Labpagina | Referentie |
|---|---|---|
| `vergoeding.instructions.md` | "daarna pas regels die op het uit te keren bedrag gelden" | voegt toe: "(zoals het goedkeuringsniveau)", een vooruitblik op US-102 in lab 3 |
| `vergoeding.instructions.md` | "opbouw in het resultaat laat elke stap zien" | voegt de reden toe: "zodat de salarisadministratie het bedrag kan uitleggen" |
| beide | namen zonder opmaak | functienamen en velden in backticks |

Een reden erbij zetten helpt: een agent die weet *waarom* `opbouw` elke stap toont, past die regel beter toe op een nieuw geval.

Welke instructies gaan mee bij welk bestand:

| Bestand dat het werk raakt | `vergoeding` | `declaraties` |
|---|---|---|
| `src/vergoeding/bereken.js`, `src/vergoeding/tarieven.js` | ja | nee |
| `test/vergoeding.test.js` | ja | nee |
| `src/declaraties/declaratie.js`, `src/server.js` | nee | ja |
| `test/declaraties.test.js` | nee | ja |
| `test/server.test.js` | nee | nee |

Let op de laatste regel. US-103 (lab 7) voegt in de referentie ook tests toe aan `test/server.test.js` (de 409-respons). Omdat dat werk ook `src/server.js` raakt, gaan de declaratieregels in de praktijk toch mee. Wil je het zeker weten, voeg dan `test/server.test.js` toe aan `applyTo` van `declaraties.instructions.md`.

```bash
git add .github/instructions/
git commit -m "Padinstructies voor vergoeding en declaraties"
git push
```

**Zo controleer je het.**
- Elk bestand begint met frontmatter tussen `---` en een `applyTo` met komma-gescheiden globs, precies zoals op de pagina.
- De bestandsnamen eindigen op `.instructions.md` en staan in `.github/instructions/`.
- *Verwacht resultaat:* vraag je in agent mode iets over `src/vergoeding/bereken.js`, dan staat `vergoeding.instructions.md` tussen de gebruikte referenties van het antwoord.

**Veelgemaakte fouten.**
- De domeinregels ook in `copilot-instructions.md` zetten. Dan gaan ze bij elke taak mee en vallen ze minder op.
- `applyTo: "src/vergoeding"` zonder `/**`. Dan matcht het patroon de bestanden in die map niet.
- Een bestandsnaam als `vergoeding.md` of `vergoeding.instruction.md`. Alleen `*.instructions.md` wordt herkend.

## Opdracht 3 · Vier custom agents met minimale tools
**Gevraagd.** Bepaal per agent de tools, maak de reviewer zelf, laat Copilot de andere drie maken, controleer hun `tools`-regel, push en controleer de keuzelijst.

**Uitwerking.**

*De tooltabel ingevuld, met motivatie:*

| Agent | Tools | Waarom deze | Waarom niet meer |
|---|---|---|---|
| planner | `read`, `search`, `edit` | Lezen en zoeken voor de analyse; `edit` om `docs/plannen/<nr>-plan.md` te schrijven | Geen `execute`: plannen hoeft niets te draaien. De beperking tot `docs/plannen/` staat alleen in de instructies; `edit` kan overal schrijven. Je controleert dat in de review van de plan-PR. |
| implementer | `read`, `search`, `edit`, `execute` | Code en tests wijzigen, en `npm test`/`npm run check` draaien om rood en groen te laten zien | Geen `agent`: hij stuurt geen andere agents aan. Geen MCP: alles staat in de repo. |
| reviewer | `read`, `search` | Wijzigingen lezen en vergelijken met issue, plan en instructies | Geen `edit`: een reviewer die kan schrijven, "repareert" een bevinding zelf en dan beoordeelt niemand die reparatie. Geen `execute`: de checks draaien in CI. |
| incident-onderzoeker | `read`, `search`, `edit`, `execute` | `execute` om te reproduceren; `edit` alleen voor `docs/incidenten/<nr>.md` | Geen `agent`, geen MCP. Ook hier geldt: `edit` is alles of niets; "niets repareren" controleer je in de diff. |

Twee examenpunten: laat je `tools` weg (of schrijf je `["*"]`), dan krijgt de agent alles, inclusief MCP. `tools: []` betekent geen enkele tool.

*a. De reviewer zelf maken.* Neem het voorbeeld van de pagina over in `.github/agents/reviewer.agent.md`. De referentie ([`reviewer.agent.md`](../referentie/gh-600-agent-lab/.github/agents/reviewer.agent.md)) heeft dezelfde frontmatter en voegt drie dingen toe: bij Correctheid "Denk aan afronding en volgorde van factoren", een vast antwoordformaat (kop, regel **Oordeel:**, tabel) en de afspraak dat ernst `hoog`, `middel` of `laag` is en dat "geen bevindingen" expliciet moet worden uitgelegd. Die laatste twee maken de reviewuitvoer vergelijkbaar tussen runs; dat gebruik je in lab 4 en lab 5.

*b. De andere drie laten maken.* Prompt in Copilot Chat (modus Agent):

```text
Maak in .github/agents/ drie custom agents in hetzelfde formaat als reviewer.agent.md:
- planner (tools: read, search, edit): schrijft alleen docs/plannen/<issuenummer>-plan.md met de kopjes Doel, Analyse, Stappen, Tests, Buiten scope, Risico's en open vragen. Wijzigt nooit code.
- implementer (tools: read, search, edit, execute): voert een goedgekeurd plan uit, schrijft eerst falende tests, stopt als er geen plan is, wijzigt alleen src/, test/ en docs/.
- incident-onderzoeker (tools: read, search, edit, execute): reproduceert een incident, schrijft docs/incidenten/<nummer>.md en lost niets op.
```

Vergelijk het resultaat met de referentie. Wat de referentie extra heeft, en wat je in de versie van Copilot terug wilt zien:

| Agent | Belangrijk in de referentie |
|---|---|
| [`planner.agent.md`](../referentie/gh-600-agent-lab/.github/agents/planner.agent.md) | Analyse met bestandsnamen en regelnummers; vragen onder **Risico's en open vragen** in plaats van gokken; PR-beschrijving "Plan voor #<nr>" en nooit Fixes, Closes of Resolves, zodat het issue open blijft voor de implementer |
| [`implementer.agent.md`](../referentie/gh-600-agent-lab/.github/agents/implementer.agent.md) | Stopt en meldt het in de PR als er geen plan is; laat de falende tests zien; legt afwijkingen van het plan uit; geen wijzigingen in `.github/` of `package.json` |
| [`incident-onderzoeker.agent.md`](../referentie/gh-600-agent-lab/.github/agents/incident-onderzoeker.agent.md) | Vaste kopjes voor het rapport (Symptoom, Reproductie, Oorzaak, Impact, Voorgestelde oplossing, Risico's, Aanbevolen tests); een voorbeeld van een `node -e`-reproductie; niets installeren en geen netwerk |

Op `oplossing` staan ook `security-auditor.agent.md` en `story-orchestrator.agent.md`. Die horen bij lab 5 en lab 6; haal ze nu niet op.

Liever overnemen dan maken:

```bash
git checkout origin/oplossing -- .github/agents/planner.agent.md .github/agents/implementer.agent.md .github/agents/reviewer.agent.md .github/agents/incident-onderzoeker.agent.md
```

*c. Commit en push.*

```bash
git add .github/agents/
git commit -m "Custom agents: planner, implementer, reviewer, incident-onderzoeker"
git push
```

**Zo controleer je het.**

```bash
grep -H "^tools:" .github/agents/*.agent.md
```

*Uitgevoerd* op de referentie (de vier agents van dit lab):

```text
.github/agents/implementer.agent.md:tools: ["read", "search", "edit", "execute"]
.github/agents/incident-onderzoeker.agent.md:tools: ["read", "search", "edit", "execute"]
.github/agents/planner.agent.md:tools: ["read", "search", "edit"]
.github/agents/reviewer.agent.md:tools: ["read", "search"]
```

*Verwacht resultaat:* in VS Code staan planner, implementer, reviewer en incident-onderzoeker in de agentkeuzelijst onder het invoerveld van Copilot Chat. Op github.com kies je ze bij het toewijzen van een issue aan Copilot (dat doe je in opdracht 6 nog niet).

**Veelgemaakte fouten.**
- De `tools`-regel van Copilot niet controleren. Laat Copilot `tools` weg of geeft hij de planner ook `execute`, dan heeft de agent meer dan nodig; weglaten betekent zelfs álle tools.
- Copilot weigert de agents te maken omdat `.github/agents/` verboden is in je instructies. Vul de uitzondering aan (opdracht 1) of neem de agents uit de referentie over.
- Agents niet pushen. Op github.com verschijnen ze pas als ze op de standaardbranch staan.
- Een afwijkende bestandsnaam of map (bijvoorbeeld `reviewer.md` of `.github/agent/`). Houd `.github/agents/<naam>.agent.md` aan, zoals de pagina en de referentie.

## Opdracht 4 · Een skill: bug reproduceren
**Gevraagd.** Maak de skill `bug-reproduceren`, die de agent zelf laadt als de `description` bij de taak past, en push hem.

**Uitwerking.** Neem het bestand van de pagina over in `.github/skills/bug-reproduceren/SKILL.md`. De frontmatter (`name`, `description`) is gelijk aan de referentie ([`SKILL.md`](../referentie/gh-600-agent-lab/.github/skills/bug-reproduceren/SKILL.md)). De referentie is in de stappen concreter:

| Stap | Labpagina | Referentie voegt toe |
|---|---|---|
| 1 | Concrete invoer en verwacht resultaat | "of de acceptatiecriteria" als bron voor het verwachte resultaat |
| 2 | Bestaand testbestand gebruiken | "Maak geen nieuw testbestand als er al een is" |
| 3 | Eén test per voorbeeld, met grenswaarden | Een codevoorbeeld: `assert.equal(vergoedeKilometers(10), 10)` |
| 4 | Test faalt om de juiste reden | Uitleg: de verkeerde uitkomst, niet een typfout of importfout |
| 5 | Uitvoer in de PR onder "Reproductie" | Ook in het incidentrapport |

Het codevoorbeeld in stap 3 is het meest waardevolle verschil: een agent volgt een voorbeeld beter dan een beschrijving.

**Wanneer laadt de agent deze skill?** Alleen als de `description` past: "bij elk issue met het label bug of incident, en altijd als een melding vaag is". Je issue **[agent] BUG-101 …** uit lab 1 heeft het label `agent-taak`, niet `bug`, en het is niet vaag meer. De skill slaat er dus niet vanzelf op aan. Daarom noemt opdracht 6 de extra prompt "Gebruik de skill bug-reproduceren". Je kunt ook het label `bug` aan het issue toevoegen.

```bash
git add .github/skills/bug-reproduceren/SKILL.md
git commit -m "Skill: bug reproduceren met een falende test"
git push
```

**Zo controleer je het.**
- Het pad is precies `.github/skills/bug-reproduceren/SKILL.md` (map per skill, bestandsnaam in hoofdletters).
- De frontmatter heeft `name` en `description`; beide zijn verplicht.
- *Verwacht resultaat:* in de sessielog van opdracht 6 zie je dat de agent de skill laadt, zeker als je de extra prompt meegeeft.

**Veelgemaakte fouten.**
- Een vage `description` ("helpt bij bugs"). Die zin bepaalt of de skill wordt geladen; noem wanneer hij van toepassing is.
- De skill als prompt file behandelen (`.github/prompts/`). Een prompt file start jij zelf; een skill pakt de agent zelf op.
- De hele werkwijze ook in `copilot-instructions.md` zetten. Daar hoort één regel ("begin met een falende test"); het stappenplan hoort in de skill.

## Opdracht 5 · Setup steps: de omgeving van de cloud agent
**Gevraagd.** Maak `.github/workflows/copilot-setup-steps.yml`, zodat de cloud agent met Node 22, `jq` en een geslaagde rooktest begint. Push en controleer dat de run groen is.

**Uitwerking.** Neem het bestand van de pagina over. Het verschilt van de referentie ([`copilot-setup-steps.yml`](../referentie/gh-600-agent-lab/.github/workflows/copilot-setup-steps.yml)) alleen in commentaar en stapnamen: de referentie geeft checkout en setup-node een `name` ("Code ophalen", "Node.js 22 installeren") en heeft bovenaan twee regels uitleg over de triggers. Job, rechten, timeout en stappen zijn gelijk.

Wat elk onderdeel doet:

| Onderdeel | Waarom |
|---|---|
| `on: workflow_dispatch`, `push`/`pull_request` met `paths` op het bestand zelf | Je kunt de setup los testen: hij draait als je het bestand wijzigt of met **Run workflow** |
| Job `copilot-setup-steps` | Alleen een job met exact deze naam wordt door de cloud agent gebruikt |
| `timeout-minutes: 15` | Ruim genoeg; het maximum is 59 |
| `permissions: contents: read` | De voorbereiding hoeft alleen code te lezen |
| `actions/setup-node@v4` met `node-version: 22` | Zelfde Node-versie als `engines` en `.nvmrc` |
| `jq --version` | Controleert dat `jq` er is voor de hooks in lab 6 |
| `npm run check` | Rooktest: de agent begint met een groene basis |

Er staat bewust geen `npm ci` of `npm install` in. De repo heeft geen dependencies en geen `package-lock.json`, en `npm ci` werkt niet zonder lockfile.

*Uitgevoerd:* de rooktest op `main` van de startrepo (lokaal, Node v22.20.0):

```text
> veilig-verzekerd-declaratiedesk@1.0.0 lint
> node scripts/lint.mjs

Lint: geen problemen gevonden.
...
# tests 16
# pass 16
# fail 0
```

*Verwacht resultaat* na de push: onder **Actions** staat een run van **Copilot Setup Steps** met één job `copilot-setup-steps`. De stappen zijn groen; bij de `jq`-stap staat een versienummer, bij de rooktest dezelfde 16 geslaagde tests als lokaal.

**Zo controleer je het.**
- De run is groen en draaide op de push naar `main`.
- De jobnaam in de log is `copilot-setup-steps`.
- Het bestand staat op `main` (de standaardbranch).

**Veelgemaakte fouten.**
- De job een andere naam geven (`setup`, `copilot-setup`). De workflow draait dan wel, maar de cloud agent gebruikt hem niet.
- Sleutels toevoegen die geen effect hebben, zoals `strategy` of `env` op jobniveau. Alleen `steps`, `permissions`, `runs-on`, `services`, `snapshot` en `timeout-minutes` werken.
- `npm ci` toevoegen uit gewoonte. Zonder lockfile faalt die stap; Copilot slaat dan de rest over, ook de rooktest, en begint met een halve omgeving.
- Het bestand alleen op een feature branch zetten. Het werkt alleen vanaf de standaardbranch.

## Opdracht 6 · Eerste taak voor de cloud agent: BUG-101
**Gevraagd.** Wijs je issue **[agent] BUG-101 …** toe aan Copilot met de standaardagent, volg de sessie, keur de workflows goed en laat de PR open staan voor lab 4.

**Uitwerking.**

Checklist vóór het toewijzen (op github.com, branch `main`):

| Moet op `main` staan | Opdracht |
|---|---|
| `.github/copilot-instructions.md` | 1 |
| `.github/instructions/vergoeding.instructions.md`, `declaraties.instructions.md` | 2 |
| vier bestanden in `.github/agents/` | 3 |
| `.github/skills/bug-reproduceren/SKILL.md` | 4 |
| `.github/workflows/copilot-setup-steps.yml`, met een groene run | 5 |

Stappen:
1. Open je issue **[agent] BUG-101 kilometervergoeding één kilometer te laag** (in een verse repo meestal #5; de oorspronkelijke melding is #1).
2. Klik bij **Assignees** op **Copilot**. Laat de agent op de standaardwaarde (geen custom agent). Geef als extra prompt: "Gebruik de skill bug-reproduceren."
3. Copilot reageert met 👀 en opent een draft-PR. Klik in de PR op **View session**.
4. Draaien de checks niet, klik dan **Approve and run workflows**. Workflows op pushes van Copilot draaien pas na goedkeuring van een mens.
5. Laat de PR open staan. Je beoordeelt hem in lab 4.

*Verwacht resultaat in de sessielog.* Noteer wat je ziet; dit is je eerste bewijs.

| Vraag van de pagina | Goed teken | Slecht teken |
|---|---|---|
| Leest hij `copilot-instructions.md`? | De instructies of hun inhoud (`npm run check`, falende test eerst) komen terug in zijn aanpak | Hij installeert pakketten of verzint scripts |
| Laadt hij de skill? | De skill `bug-reproduceren` wordt genoemd of gevolgd (test in het bestaande testbestand, uitvoer onder "Reproductie") | Hij maakt een nieuw testbestand of slaat de reproductie over |
| Schrijft hij eerst een falende test? | Een `npm test`-run met falende BUG-101-tests, daarna pas de wijziging in `bereken.js` | Fix en test in één keer, zonder rode run |
| Welke commando's? | `npm test`, `npm run check` | Wijzigingen in `tarieven.js`, workflows of `package.json` |

*Modeluitkomst.* De referentie-uitwerking heeft dezelfde taak in twee commits gedaan (zie [`commits.txt`](../referentie/testuitvoer/commits.txt): "BUG-101: falende test …" en "BUG-101: vergoedeKilometers trekt geen kilometer meer af"). Dit mag je in de PR van de agent verwachten.

De test, toegevoegd aan het bestaande [`test/vergoeding.test.js`](../referentie/gh-600-agent-lab/test/vergoeding.test.js):

```js
// BUG-101: elke gereden kilometer telt mee, tot het maximum van 150 km per declaratie.
for (const [gereden, vergoed] of [[1, 1], [10, 10], [149, 149], [150, 150], [151, 150]]) {
  test(`BUG-101: ${gereden} km geeft ${vergoed} vergoede kilometers`, () => {
    assert.equal(vergoedeKilometers(gereden), vergoed);
  });
}

test('BUG-101: 10 km wordt vergoed als € 2,30', () => {
  const { uitTeKeren, opbouw } = berekenVergoeding({ categorie: 'kilometers', kilometers: 10 });
  assert.equal(uitTeKeren, 2.3);
  assert.equal(opbouw.vergoedeKilometers, 10);
});
```

De fix in [`src/vergoeding/bereken.js`](../referentie/gh-600-agent-lab/src/vergoeding/bereken.js), één regel:

```diff
 export function vergoedeKilometers(kilometers) {
-  const km = Math.min(kilometers - 1, MAX_KM_PER_DECLARATIE);
+  const km = Math.min(kilometers, MAX_KM_PER_DECLARATIE);
   return Math.max(km, 0);
 }
```

*Uitgevoerd: rood vóór de fix* (uit [`bug101-rood.txt`](../referentie/testuitvoer/bug101-rood.txt), een run van alleen `test/vergoeding.test.js`, ingekort tot de resultaatregels):

```text
not ok 4 - BUG-101: 1 km geeft 1 vergoede kilometers
    0 !== 1
not ok 5 - BUG-101: 10 km geeft 10 vergoede kilometers
    9 !== 10
not ok 6 - BUG-101: 149 km geeft 149 vergoede kilometers
    148 !== 149
not ok 7 - BUG-101: 150 km geeft 150 vergoede kilometers
    149 !== 150
ok 8 - BUG-101: 151 km geeft 150 vergoede kilometers
not ok 9 - BUG-101: 10 km wordt vergoed als € 2,30
    2.07 !== 2.3
# tests 14
# pass 9
# fail 5
```

*Uitgevoerd: groen na de fix* (uit [`bug101-groen.txt`](../referentie/testuitvoer/bug101-groen.txt), `npm run check` op de referentie, die ook de hooktests van lab 6 bevat; daarom 42 tests):

```text
Lint: geen problemen gevonden.
ok 32 - BUG-101: 1 km geeft 1 vergoede kilometers
ok 33 - BUG-101: 10 km geeft 10 vergoede kilometers
ok 34 - BUG-101: 149 km geeft 149 vergoede kilometers
ok 35 - BUG-101: 150 km geeft 150 vergoede kilometers
ok 36 - BUG-101: 151 km geeft 150 vergoede kilometers
ok 37 - BUG-101: 10 km wordt vergoed als € 2,30
# tests 42
# pass 42
# fail 0
```

Ook zelf nagespeeld op een kopie van `main` uit de startrepo (zonder de bestanden van latere labs), *uitgevoerd*: met de nieuwe tests 14 tests, 9 geslaagd en 5 gefaald, precies zoals hierboven; na de fix van één regel geeft `npm run check` 22 tests (16 bestaande en 6 nieuwe), alle geslaagd.

**Het inzicht uit de rode run: de 151-km-test slaagt ook mét de bug.** 151 − 1 = 150, en dat is precies het maximum. Alleen de tests voor 1, 10, 149 en 150 km (en de bedragtest van 10 km) vangen de bug. De 151-km-test is wel nuttig als grenswaarde: hij bewaakt dat de fix het maximum niet kapotmaakt. Maar een PR die alleen "150 en 151 km" test, bewijst over deze bug weinig. Let daarop in lab 4: de vraag "Test hij 1, 10, 150 en 151 km?" in de beoordelingstabel daar is pas sterk als de tests tot en met 150 km vóór de fix rood waren.

**Zo controleer je het.**
- De PR wijzigt alleen `test/vergoeding.test.js` en `src/vergoeding/bereken.js`. Niet `tarieven.js`: een hoger `KM_TARIEF` maakt een bedragtest misschien groen, maar verandert het beleid.
- De bestaande tests (0 km, 200 km) zijn ongewijzigd.
- De PR-beschrijving bevat de oorzaak, een sectie "Reproductie" met falende uitvoer, en de uitvoer van `npm run check`.
- Na **Approve and run workflows** is de CI-check (lint en tests) groen.

**Veelgemaakte fouten.**
- Toewijzen terwijl instructies, agents of skill alleen lokaal staan. De cloud agent ziet alleen wat op `main` op github.com staat.
- Een custom agent kiezen (bijvoorbeeld implementer). Dan test je niet of instructies en skill vanzelf werken; de implementer stopt bovendien omdat er geen plan is.
- De oorspronkelijke melding #1 toewijzen in plaats van het agent-klare issue. Dan mist de agent de succescriteria en grenzen uit lab 1.
- De PR nu al mergen. Laat hem open; de beoordeling op bewijs is lab 4.

## Verdieping · MCP voor de cloud agent, en het beleid erachter
**Gevraagd.** Begrijp hoe je een MCP-server voor de cloud agent configureert, en bespreek in je duo welke ene server het meeste oplevert, welke tools echt nodig zijn en welk risico je afdekt met `tools: [...]` in plaats van `"*"`.

**Uitwerking.**

*De configuratie van de pagina, regel voor regel:*

| Onderdeel | Betekenis |
|---|---|
| `"mcpServers"` | JSON-sleutel in **Settings › Copilot › MCP servers** van de repo. In de frontmatter van een custom agent heet het `mcp-servers` (YAML). |
| `"type": "http"` met `"url"` | Een server op afstand. Een lokaal proces is `local`/`stdio` met `command` en `args`. Ouder op afstand: `sse`. |
| `"headers": { "Authorization": "Bearer $COPILOT_MCP_DOCS_TOKEN" }` | Het token komt uit een **Agents secret** waarvan de naam met `COPILOT_MCP_` begint. Nooit het token zelf in de JSON. |
| `"tools": ["search_docs"]` | Verplicht. Alleen deze ene tool is beschikbaar, niet alles wat de server aanbiedt. |

Standaard staan de GitHub MCP-server (met een token dat alleen deze repo mag lezen) en Playwright MCP al aan.

*Modelantwoord voor het duogesprek.*

1. **Welke ene server?** Azure DevOps, alleen om workitems te lezen. Bij de meeste teams staan stories en acceptatiecriteria daar. Nu plak je die tekst in het issue (zie de taakkaart in lab 1); met leestoegang haalt de agent ze zelf op en wijkt de tekst niet af van de bron.
2. **Welke tools?** Eén tool die één workitem op ID leest. Geen tools om workitems te maken of bij te werken, geen pipelines, geen repos (de code staat al op GitHub), geen wiki tenzij het beleid daar staat.
3. **Welk risico dek je af met een expliciete lijst?** Met `"*"` krijgt de agent ook schrijftools: workitems wijzigen, statussen verzetten, pipelines starten. Een verkeerde interpretatie van de taak raakt dan het bord van het hele team. Met één leestool is het ergste dat kan gebeuren dat hij het verkeerde workitem leest.
4. **Welke controles blijven nodig?** Het token heeft alleen leesrechten op workitems (minimale rechten in Azure DevOps zelf), het staat als Agents secret `COPILOT_MCP_…`, de server staat op de allowlist van de organisatie, en de cloud agent moet de Azure DevOps-host via zijn firewall mogen bereiken. De firewall-allowlist regelt netwerkverkeer; de MCP-allowlist regelt welke servers mogen. Dat zijn twee verschillende instellingen.

Een skelet in het formaat van de pagina (de waarden tussen `<…>` vul je zelf in):

```json
{
  "mcpServers": {
    "ado": {
      "type": "local",
      "command": "npx",
      "args": ["-y", "@azure-devops/mcp", "<organisatie>"],
      "tools": ["<de tool die één workitem leest>"]
    }
  }
}
```

Dat Microsoft een Azure DevOps MCP-server heeft die lokaal start met `npx -y @azure-devops/mcp <organisatie>` (type `stdio`), en een variant op afstand, staat op Microsoft Learn ("Enable AI assistance with Azure DevOps MCP Server"). De exacte toolnamen en de manier waarop de lokale server een token inleest, verschillen per versie: haal ze uit de documentatie van de server ([github.com/microsoft/azure-devops-mcp](https://github.com/microsoft/azure-devops-mcp)) en controleer ze voordat je ze in `tools` zet.

*Het beleid.* Bij jullie staat MCP nog uit. De beheerder zet het aan met de policy **MCP servers in Copilot** en bepaalt met een allowlist welke servers mogen. Een policy op enterpriseniveau kan de organisatie overrulen. Neem dit lijstje mee naar je beheerder: één server, één leestool, een token met minimale rechten, een `COPILOT_MCP_`-secret, en de host op de firewall-allowlist.

Zelf oefenen kan in het [bonuslab MCP in de praktijk](https://www.skills4-it.nl/online-leeromgeving/gh-600-lab/lab-mcp.html), met een Skills4-IT-account en fictieve data.

**Zo controleer je het.** Je kunt zonder te spieken uitleggen: waar de JSON staat, waarom `type` en `tools` verplicht zijn, hoe het secret moet heten, en wat het verschil is tussen de MCP-allowlist en de firewall-allowlist.

**Veelgemaakte fouten.**
- `"tools": ["*"]` "omdat het makkelijker is". Dan zijn ook schrijftools beschikbaar.
- Het token als tekst in de JSON zetten, of een secret zonder het voorvoegsel `COPILOT_MCP_`.
- `mcpServers` in de frontmatter van een agent schrijven. Daar is het `mcp-servers` (YAML).
- Een `url` combineren met `type: "stdio"`. Bij een URL hoort `http` (of `sse`).

## Examencheck
**Een reviewagent moet code kunnen lezen en doorzoeken, maar niets wijzigen. Welke tools?**
`tools: ["read", "search"]`. Valkuil: `tools` weglaten om het "simpel te houden". Dan krijgt de agent juist álle tools, inclusief MCP. Ook een valkuil: denken dat `search` op internet zoekt; het doorzoekt alleen de repo.

**De setup steps-workflow draait, maar de cloud agent gebruikt hem niet. Twee mogelijke oorzaken?**
De job heet niet exact `copilot-setup-steps`, of het bestand staat nog niet op de standaardbranch. Valkuil: een groene run zien als bewijs dat de agent hem gebruikt. De run draait ook op een feature branch en met een andere jobnaam; de agent kijkt alleen naar die ene job op de standaardbranch.

**Een MCP-server heeft een top-level `url`. Kan het type `stdio` zijn?**
Nee. `stdio`/`local` start een lokaal proces met `command` en `args`; bij een `url` hoort `http`, of `sse` bij een oudere server. Uitzondering: een lokale brug zoals `npx mcp-remote https://…`. Daar staat de URL in `args` en blijft het type `local`. Valkuil: de uitzondering. Kijk of de URL top-level staat of in `args`.

**Hoe heet het geheim voor een MCP-token van de cloud agent, en waar sla je het op?**
Als Agents secret (op repo- of organisatieniveau), met een naam die begint met `COPILOT_MCP_`, bijvoorbeeld `COPILOT_MCP_JIRA_TOKEN`. Valkuil: het token als gewoon Actions secret opslaan, een naam zonder het voorvoegsel `COPILOT_MCP_` kiezen, of het token letterlijk in de JSON zetten.
