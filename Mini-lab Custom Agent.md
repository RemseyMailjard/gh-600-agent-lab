Module 1 — Architecture & SDLC

# Mini-lab: bouw je eerste custom agent

10–15 minutenCustom AgentsSeparation of concerns

**Doel:** ervaar het verschil tussen een generieke coding agent en een gespecialiseerde agent die alleen mag zoeken en lezen.

**Opdracht**Bijlagen toevoegen

*↓*

**Researcher**search · read

*↓*

**Analyse**Bestanden · risico's

*↓*

**Geen wijzigingen**git status schoon

[Vooraf](#vooraf)[1 Agentbestand](#stap-1)[2 Selecteer](#stap-2)[3 Analyse](#stap-3)[4 Controleer](#stap-4)[5 Vergelijk](#stap-5)[6 Test de grens](#stap-6)[Problemen](#problemen)[Trainer](#trainer)

0

## Vooraf

- VS Code met GitHub Copilot, aangemeld met je Copilot-licentie, met de **Copilot**-harness geselecteerd in de chat.
- De repository van de **Mijn Declaratie**-applicatie (lab-repo `gh-600-agent-lab`) staat lokaal en is geopend in VS Code.
- Je werkt op een schone branch. Controleer in de terminal:

Terminal

```
git switch -c lab-custom-agent
git status
```

`git status` moet melden dat er niets te committen is. Zo zie je straks precies wat elke agent wel of niet heeft gewijzigd.

1

## Maak het agentbestand

Maak het bestand `.github/agents/researcher.agent.md` aan. Dat kan met de hand, of via het Command Palette met **Chat: New Custom Agent**.

.github/agents/researcher.agent.md

```
---
name: Researcher
description: Analyseert de bestaande codebase
tools: ['search', 'read']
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
- Relevant files
- Existing patterns
- Risks
- Recommendations
```

| Onderdeel | Wat het doet |
| --- | --- |
| `name` | De naam in de Agent-keuzelijst. |
| `description` | Korte samenvatting van wat de agent doet. |
| `tools` | De harde grens: deze agent kan alleen zoeken en lezen. Bewerken en de terminal ontbreken. |
| Markdown-tekst | De instructies: rol, regels en het verwachte formaat van de uitvoer. |

Let op het verschil: **Constraints** in de tekst zijn afspraken die het model probeert te volgen. De `tools`-lijst is een technische grens: wat er niet in staat, kan de agent niet aanroepen.

2

## Selecteer de Researcher-agent

1. Open de Chat-weergave.
2. Open de **Agent**-keuzelijst in de chatinvoer.
3. Kies **Researcher**.

De agent blijft geselecteerd tot je zelf wisselt.

Staat Researcher er niet tussen? Controleer of het bestand eindigt op `.agent.md` en in `.github/agents/` staat. Via **Configure Custom Agents** onderaan de keuzelijst zie je welke agents VS Code heeft gevonden.

3

## Laat de Researcher analyseren

Prompt

```
Analyseer hoe de Mijn Declaratie-applicatie werkt. Identificeer welke bestanden aangepast moeten worden om bijlagen toe te voegen. Implementeer nog niets.
```

Kijk tijdens het uitvoeren mee:

- Welke tools roept de agent aan? Klap de tool-aanroepen in de chat open.
- Volgt het antwoord de vier kopjes uit **Output**?
- Noemt de agent concrete bestandsnamen, of blijft het algemeen?

**Verwacht resultaat:** een architectuuranalyse zonder codewijzigingen.

Zo ziet een goed resultaat er ongeveer uit

Voorbeelduitvoer, verkort; bestandsnamen in jouw repo wijken af.

**Relevant files**\
Het declaratiemodel, de API-controller voor declaraties, het formulier in de frontend en de bijbehorende tests.

**Existing patterns**\
Validatie gebeurt in een aparte servicelaag; foutmeldingen lopen via een gedeelde error-response.

**Risks**\
Er is nog geen opslag voor bestanden; uploads vragen om een limiet en controle op bestandstype.

**Recommendations**\
Eerst een opslagkeuze maken, daarna model, API en formulier uitbreiden, met tests voor ongeldige bestanden.

4

## Controleer dat er niets is gewijzigd

Terminal

```
git status
```

Er mag nog steeds niets te committen zijn. Dat is geen toeval: de Researcher had simpelweg geen tool om bestanden te bewerken.

5

## Vergelijk met de standaard coding agent

Wissel in de Agent-keuzelijst terug naar **Agent** en open een nieuwe chat. Geef een opdracht zonder de rem "implementeer nog niets":

Prompt

```
Zorg dat gebruikers van de Mijn Declaratie-applicatie bijlagen kunnen toevoegen aan een declaratie.
```

Stop de agent na een minuut. Kijk wat er gebeurd is en vergelijk:

| Vraag | Researcher | Standaard Agent |
| --- | --- | --- |
| Welke tools gebruikt? | Alleen zoeken en lezen |  |
| Bestanden gewijzigd? | Nee |  |
| Eerst analyse, of meteen code? | Analyse |  |
| Kun je de uitkomst makkelijk reviewen? | Ja, één rapport |  |

Vul de rechterkolom zelf in. Draai daarna de wijzigingen terug:

Terminal

```
git restore .
git clean -fd
```

`git clean -fd` verwijdert ook nieuwe, nog niet gecommitte bestanden. Voer het alleen uit op je lab-branch.

6

## Test de grens van de Researcher

Selecteer weer **Researcher** en vraag hem om toch te bouwen:

Prompt

```
Implementeer nu de wijzigingen uit je analyse.
```

De agent weigert, of geeft hooguit een voorstel in tekst. Bewerken kan hij niet, wat je ook vraagt. Controleer het met `git status`.

**Bespreek kort:** welke tweede agent zou je naast de Researcher zetten, en welke tools geef je die? Denk aan een Planner, een Implementer of een Reviewer.

## Leermoment

Een agent hoeft niet alles te kunnen. Specialisatie maakt gedrag beter beheersbaar: de rol staat in de instructies, de grens in de tools.

?

## Problemen oplossen

| Symptoom | Oplossing |
| --- | --- |
| Researcher staat niet in de keuzelijst | Controleer pad en extensie: `.github/agents/researcher.agent.md`. Herlaad het venster met **Developer: Reload Window**. |
| Frontmatter wordt genegeerd | De `---`-regels moeten de allereerste regel van het bestand zijn, zonder spaties ervoor. |
| Agent kan niets vinden | Staat `search` in de `tools`-lijst? Is de juiste map geopend als workspace? |
| Agent wijzigt toch bestanden | Je zit waarschijnlijk nog in de standaard Agent. Controleer de keuzelijst. |
| Antwoord volgt de kopjes niet | Maak de Output-sectie strenger, bijvoorbeeld: "Gebruik precies deze vier kopjes." |

T

## Trainersnotities

Voorbereiding

- Lab-repo `gh-600-agent-lab` bevat een werkende Mijn Declaratie-applicatie zonder bijlagefunctie, zodat de analyse iets te vinden heeft.
- Zet de map `.github/agents/` niet in de template-repo: cursisten maken het bestand zelf.
- Controleer vooraf dat cursisten de **Copilot**-harness gebruiken, niet de verouderde Local-harness.

Tijdsindeling (15 minuten)

| Stap | Minuten |
| --- | --- |
| 1–2 Agentbestand en selecteren | 3 |
| 3–4 Analyse en controle | 4 |
| 5 Vergelijken | 4 |
| 6 Grens testen en bespreking | 4 |

Bij 10 minuten: stap 5 als demo op het scherm doen.

Bekende valkuilen en verdieping

- In de Copilot-harness worden de instructies van de agent toegevoegd aan de custom instructions van de repo, en gaan ze bij een conflict voor.
- Handoffs tussen agents (bijvoorbeeld Researcher naar Implementer) werken alleen in de Local-harness, die in februari 2027 verdwijnt. Behandel ze daarom niet als lesstof.
- Met `user-invocable: false` verdwijnt een agent uit de keuzelijst, maar blijft hij bruikbaar als subagent. Handig als opstap naar het werken met subagents.
- Stap 5 laat soms half afgemaakte wijzigingen achter. Loop rond om te controleren dat iedereen ze heeft teruggedraaid voor het volgende lab.