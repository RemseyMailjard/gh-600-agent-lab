Module 5 — Multi-Agent Orchestration

# Mini-lab 5: bouw je eerste Agentic Software Factory

25 minutenOrchestrationSubagentsHandoffs

**Doel:** laat meerdere gespecialiseerde agents samenwerken aan één opdracht. Alles uit de vorige labs komt samen: de Researcher (Lab 1), de bijlagen-story (Lab 2), de state-afspraken (Lab 3) en de testloop (Lab 4).

**Orchestrator**coördineert · bewaakt state

*↓*

**Researcher**analyseert

*↓*

**Planner**maakt plan

*↓*

**Mens keurt goed**pas daarna wordt er gebouwd

*↓*

**Developer**bouwt + test

*↓*

**Reviewer**valideert · afgekeurd → terug naar Developer, max. 3×

*↓*

**Gevalideerde pull request**klaar voor menselijke beoordeling

[Waarom orchestratie?](#waarom)[Vooraf](#vooraf)[1 Agents](#stap-1)[2 Orchestrator](#stap-2)[3 Delegatie](#stap-3)[4 Start](#stap-4)[5 Controleer](#stap-5)[Handmatige route](#handmatig)[Problemen](#problemen)[Klaar?](#klaar)[Trainer](Trainersnotities.md#mini-lab-5-agentic-software-factory)

i

## Eerst: waarom orchestratie?

In Lab 1 zag je dat een gespecialiseerde agent beter beheersbaar is dan een generieke. Maar echte opdrachten vragen om meerdere specialismen achter elkaar: onderzoeken, plannen, bouwen en controleren. Een **orchestrator** verdeelt dat werk. Hij voert zelf niets uit, maar bepaalt wie wat doet, in welke volgorde, en wanneer het klaar is.

Werk overdragen kan op twee manieren:

|  | Subagent | Handoff |
| --- | --- | --- |
| Wie start de volgende agent? | De orchestrator roept hem aan | Jij wisselt naar de volgende agent |
| Context | Subagent werkt in een eigen context en geeft alleen het resultaat terug | Het gesprek gaat over naar de volgende agent |
| Wie houdt het overzicht? | De orchestrator | Jij, met de state uit Lab 3 als geheugen |
| In VS Code | Werkt in de Copilot-harness | Ingebouwd alleen in de verouderde Local-harness; anders handmatig |

Twee momenten blijven bewust bij de mens: het plan goedkeuren voordat er gebouwd wordt, en de pull request beoordelen en mergen.

0

## Vooraf

- De starter-app **Mijn Declaratie** staat lokaal; `npm test` slaagt.
- De bestanden uit eerdere labs zijn aanwezig: `.github/instructions/execution-state.instructions.md` (Lab 3) en `state/acceptance-tests.md` (Lab 4).
- **GitHub Issue #2** in de lab-repo beschrijft de bijlagen-story met dezelfde acceptatiecriteria als in Lab 2.
- De **Copilot**-harness is geselecteerd in de chat.
- Voor de pull request: de GitHub CLI is aangemeld (`gh auth status`). Zonder `gh` stopt de factory bij een gevalideerde branch; die zet je zelf om in een PR.
- Een eigen branch en een schone werkmap:

**Plan B:** zijn subagents niet beschikbaar, gebruik dan de handmatige route uit dit lab. Zie ook [Fallbacks](Fallbacks.md#lab-5-subagents-niet-beschikbaar).

Terminal

```
git switch main
git switch -c factory/issue-2
git status
```

1

## Zet de gespecialiseerde agents klaar

De factory bestaat uit vijf agents in `.github/agents/`. De orchestrator volgt in stap 2; hieronder de vier specialisten. Let op de `tools`: daar zit de echte scheiding van taken.

Structuur

```
.github/agents/
├── orchestrator.agent.md
├── researcher.agent.md
├── planner.agent.md
├── developer.agent.md
└── reviewer.agent.md
```

| Agent | Tools | Levert op |
| --- | --- | --- |
| Researcher | `read`, `search` | Analyse aan de orchestrator |
| Planner | `read`, `search`, `edit` | `state/plan.md` |
| Developer | `read`, `search`, `edit`, `execute` | Code, tests en commits op de branch |
| Reviewer | `read`, `search`, `execute` | Oordeel: GOEDGEKEURD of AFGEKEURD, met redenen |

### Researcher

Je kent hem uit Lab 1. Pas alleen de Output aan, zodat het resultaat goed terugkomt bij de orchestrator.

.github/agents/researcher.agent.md

```
---
name: Researcher
description: Analyseert de bestaande codebase zonder iets te wijzigen
tools: ['read', 'search']
---

## Responsibilities
- Analyseer de bestaande architectuur.
- Identificeer relevante bestanden.
- Zoek bestaande implementatiepatronen.
- Identificeer risico's.

## Constraints
- Wijzig geen bestanden.
- Schrijf geen implementatiecode.

## Output
Geef één bericht terug met de kopjes:
Relevant files, Existing patterns, Risks, Recommendations.
```

### Planner

.github/agents/planner.agent.md

```
---
name: Planner
description: Maakt een implementatieplan op basis van onderzoek en acceptatiecriteria
tools: ['read', 'search', 'edit']
---

## Responsibilities
- Lees het onderzoek, het issue en state/acceptance-tests.md.
- Maak een plan in kleine, toetsbare stappen.
- Koppel elke stap aan een acceptatiecriterium.

## Constraints
- Schrijf alleen in state/plan.md.
- Schrijf geen implementatiecode.

## Output
state/plan.md met: doel, stappen (genummerd), te wijzigen bestanden,
tests per acceptatiecriterium, risico's en open vragen.
```

### Developer

.github/agents/developer.agent.md

```
---
name: Developer
description: Implementeert een goedgekeurd plan, test eerst
tools: ['read', 'search', 'edit', 'execute']
---

## Responsibilities
- Volg state/plan.md stap voor stap.
- Schrijf eerst tests voor elk acceptatiecriterium, daarna de code.
- Volg de afspraken uit README.md: regels in config.js,
  pure validatie met { geldig, fouten }.
- Voer npm test uit tot alle tests slagen.
- Commit op de huidige branch met een duidelijke boodschap.

## Constraints
- Wijzig state/acceptance-tests.md niet.
- Werk niet op main en merge nooit.
- Verwerk feedback van de Reviewer gericht; herschrijf niet alles.

## Output
Korte samenvatting: gewijzigde bestanden, testresultaat, commit-hash.
```

### Reviewer

.github/agents/reviewer.agent.md

```
---
name: Reviewer
description: Valideert de implementatie objectief, zonder zelf te wijzigen
tools: ['read', 'search', 'execute']
---

## Responsibilities
- Voer npm test uit.
- Controleer elk criterium uit state/acceptance-tests.md tegen tests en code.
- Controleer met git diff of het plan gevolgd is en
  of de afspraken uit README.md zijn nageleefd.

## Constraints
- Wijzig geen bestanden.
- Baseer je oordeel op testresultaten en de diff, niet op aannames.

## Output
Eerste regel: GOEDGEKEURD of AFGEKEURD.
Daarna per criterium: voldaan of niet, met bewijs.
Bij AFGEKEURD: concrete, genummerde verbeterpunten voor de Developer.
```

2

## Definieer de orchestrator

.github/agents/orchestrator.agent.md

```
---
name: Orchestrator
description: Coördineert softwareontwikkeling
---

## Workflow
1. Delegate research to Researcher.
2. Delegate planning to Planner.
3. Request human approval.
4. Delegate implementation to Developer.
5. Delegate validation to Reviewer.
6. If validation fails, return to Developer.
7. Stop after three failed attempts.

## Constraints
- Never implement code yourself.
- Persist execution state.
- Never merge a pull request.

## Details
- Roep de agents aan als subagent, bij hun naam.
- Volg voor de state de afspraken in
  .github/instructions/execution-state.instructions.md.
  Werk state/execution.json bij na elke fase; tel afkeuringen in retryCount.
- Bij stap 3: toon een samenvatting van state/plan.md en wacht op
  "akkoord" van de gebruiker. Ga zonder akkoord niet verder.
- Na GOEDGEKEURD: laat de Developer de branch pushen en een pull request
  openen met gh pr create, met een verwijzing naar het issue.
  Lukt dat niet, stop dan met een gevalideerde branch.
- Eindig met een rapport: wat elke agent heeft opgeleverd,
  aantal review-rondes en de link naar de pull request.
```

De orchestrator heeft bewust geen `tools`-lijst. De Copilot-documentatie noemt geen tool die je voor delegatie moet aanzetten, en een te krappe lijst kan het aanroepen van subagents blokkeren. Gevolg: "Never implement code yourself" is hier een afspraak, geen harde grens. Daar kom je in stap 5 op terug.

3

## Configureer de delegatie

| Omgeving | Wat je doet |
| --- | --- |
| **Copilot-harness** (aanbevolen) | Geen extra configuratie. Copilot heeft een eigen tool om subagents te starten, en kan custom agents bij hun naam als subagent aanroepen. Laat `disable-model-invocation` weg bij de specialisten, zodat de orchestrator ze mag inschakelen. |
| Local-harness (verouderd, verdwijnt februari 2027) | Zet **Run Subagent** aan onder Configure Tools, voeg de `agent`-toolset toe aan de orchestrator en beperk eventueel met `agents: [...]`. Alleen hier werken ook ingebouwde handoff-knoppen. |
| Geen subagents beschikbaar | Volg de [handmatige route](#handmatig): jij voert de handoffs uit door van agent te wisselen. |

Wil je de specialisten verbergen in de Agent-keuzelijst? Met `user-invocable: false` blijven ze bruikbaar als subagent. Doe dat pas als de factory werkt, want de handmatige route heeft ze zichtbaar nodig.

4

## Start de orchestrator

Open een nieuwe chat, kies **Orchestrator** in de Agent-keuzelijst en geef de opdracht:

Prompt

```
Verwerk GitHub Issue #2. Gebruik de beschikbare gespecialiseerde agents. Volg de gedefinieerde workflow, bewaak de execution state en stop zodra een gevalideerde pull request gereed is voor menselijke beoordeling.
```

Kijk mee:

- Zie je in de chat de aanroepen van Researcher, Planner, Developer en Reviewer als aparte subagent-taken?
- Stopt de orchestrator na het plan en wacht hij op jouw akkoord? Lees `state/plan.md` en antwoord dan **akkoord**.
- Wordt `state/execution.json` na elke fase bijgewerkt?
- Keurt de Reviewer iets af? Volg dan de ronde terug naar de Developer.

**Verwacht resultaat:** iedere agent levert een eigen bijdrage aan het softwareontwikkelproces.

5

## Controleer wie wat heeft gedaan

Terminal

```
cat state/execution.json
git log --oneline main..HEAD
npm test
gh pr view --web
```

Vul in:

| Agent | Wat leverde hij op? | Bleef hij binnen zijn rol? |
| --- | --- | --- |
| Orchestrator |  |  |
| Researcher |  |  |
| Planner |  |  |
| Developer |  |  |
| Reviewer |  |  |

**Bespreek kort:** heeft de orchestrator ergens zelf code geschreven? Wat zegt dat over het verschil tussen een afspraak in tekst en een grens in `tools`? En wie in jullie team zou het plan moeten goedkeuren?

## Leermoment

Een orchestrator coördineert het werk in plaats van alle taken zelf uit te voeren.

De Markdown-instructies beschrijven de workflow; voor automatische delegatie zijn daadwerkelijk ondersteunde subagenttools nodig. Anders voer je de handoffs handmatig uit.

H

## Handmatige route: jij bent de orchestrator

Geen subagents beschikbaar, of wil je elke overdracht zien? Doe de handoffs zelf. De map `state` is het geheugen tussen de agents. Open per stap een nieuwe chat en kies de agent in de keuzelijst.

| Stap | Agent | Prompt |
| --- | --- | --- |
| 1 | Researcher | Analyseer wat er nodig is voor GitHub Issue #2. Geef je analyse terug. |
| 2 | Developer of Agent | Sla deze analyse op in state/research.md en werk de state bij. (Plak de analyse; de Researcher kan zelf niet schrijven.) |
| 3 | Planner | Maak een plan voor Issue #2 op basis van state/research.md en state/acceptance-tests.md. Werk de state bij. |
| 4 | Jij | Lees state/plan.md. Akkoord? Ga door. Anders: vraag de Planner om aanpassingen. |
| 5 | Developer | Implementeer state/plan.md. Werk de state bij. |
| 6 | Reviewer | Valideer de implementatie van Issue #2. |
| 7 | Developer | Bij AFGEKEURD: verwerk deze review (plak de punten). Verhoog retryCount. Daarna terug naar stap 6, maximaal drie keer. |

Merk het verschil: nu ben jíj degene die onthoudt waar het proces staat, plakt wat de ene agent aan de andere moet doorgeven en bewaakt het aantal pogingen. Precies dat werk neemt een orchestrator over.

?

## Problemen oplossen

| Symptoom | Oplossing |
| --- | --- |
| Orchestrator doet alles zelf | Controleer de harness (Copilot). Noem de agents expliciet: "Roep de Researcher aan als subagent." Lukt het niet, volg de handmatige route. |
| Subagent wordt niet gevonden | Klopt de `name` exact, inclusief hoofdletters? Staat `disable-model-invocation` op `true`? |
| Geen pauze voor goedkeuring | Stop de agent. Maak de regel strenger: "Stop na de planning en vraag expliciet om akkoord." |
| Eindeloze review-lus | Kijk naar `retryCount` in de state. Stop en controleer of de review-eisen tegenstrijdig zijn. |
| Pull request wordt niet aangemaakt | Is `gh` aangemeld? Anders: push de branch zelf en open de PR op GitHub. |
| Agents overschrijven elkaars state | Laat alleen de orchestrator `execution.json` bijwerken; specialisten leveren alleen hun eigen artifact. |

T

## Klaar wanneer

- Researcher, Planner, Developer en Reviewer leveren hun afgesproken artefact of oordeel op.
- De orchestrator stopt voor menselijke goedkeuring van state/plan.md.
- Een afkeuring gaat als gerichte feedback terug naar de Developer en retryCount blijft begrensd.
- Na goedkeuring bestaat een gevalideerde branch of pull request en is de execution state consistent.

Vergelijk je uitkomst met [de eindcheck van de reeks](Eindcheck.md).
