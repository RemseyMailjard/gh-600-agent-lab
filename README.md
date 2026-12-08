# GH-600 Agent Labs

Voer de labs in volgorde uit. Iedere lab bouwt voort op de resultaten van de vorige.

Het optionele Mini-lab 0 is bedoeld voor een begeleide groepsstart. Sla dit lab over als de deelnemers al een account, eigen repo, oefenissues en werkende Copilot-omgeving hebben.

| Stap | Handout | Onderwerp |
| --- | --- | --- |
| 0 (optioneel) | [00 - Mini-lab Voorbereiding.html](00%20-%20Mini-lab%20Voorbereiding.html) | Accounts, repo, issues en tools |
| 1 | [01 - Mini-lab Custom Agent.html](01%20-%20Mini-lab%20Custom%20Agent.html) | Custom agents |
| 2 | [02 - Mini-lab Azure DevOps MCP.html](02%20-%20Mini-lab%20Azure%20DevOps%20MCP.html) | Azure DevOps MCP |
| 3 | [03 - Mini-lab Persistent Memory.html](03%20-%20Mini-lab%20Persistent%20Memory.html) | Persistent state |
| 4 | [04 - Mini-lab Self-correcting Agent.html](04%20-%20Mini-lab%20Self-correcting%20Agent.html) | Tests en zelfcorrectie |
| 5 | [05 - Mini-lab Agentic Software Factory.html](05%20-%20Mini-lab%20Agentic%20Software%20Factory.html) | Multi-agent orchestratie |
| 6 | [06 - Mini-lab Break Your Agent.html](06%20-%20Mini-lab%20Break%20Your%20Agent.html) | Guardrails en hooks |
| 7 (verdieping) | [07 - Mini-lab Spec-Driven Development.html](07%20-%20Mini-lab%20Spec-Driven%20Development.html) | Spec-Driven Development met GitHub Spec Kit |

## Benodigde materialen

- De bronwerkmap van de oefenapp staat in `mijn-declaratie/` en is ook beschikbaar als `mijn-declaratie.zip`.
- De agentbestanden voor Lab 5 staan in `starterkit-module-5.zip`.
- De beveiligingshook voor Lab 6 staat in `starterkit-module-6.zip`.
- Bewerkbare Markdownversies van de handouts staan in `docs/`.
- Trainersinformatie staat apart in [docs/Trainersnotities.md](docs/Trainersnotities.md).
- Offline en geautoriseerde alternatieven staan in [docs/Fallbacks.md](docs/Fallbacks.md).
- De gezamenlijke kwaliteitscontrole voor de hele reeks staat in [docs/Eindcheck.md](docs/Eindcheck.md).

## Voorbereiding

1. Voer het optionele Mini-lab 0 uit wanneer de deelnemers nog geen eigen GitHub-repo en oefenissues hebben.
2. Open de repo in VS Code.
3. Installeer de app-afhankelijkheden met `npm install` in `mijn-declaratie/`.
4. Controleer in `mijn-declaratie/` de configuratie in `public/js/config.js`.
5. Begin met Lab 1. Maak vooraf geen `state/requirements.md`, `state/plan.md` of `state/execution.json`; die bestanden ontstaan tijdens de labs.

Voer vóór een georganiseerde sessie de [eindcheck](docs/Eindcheck.md) uit. Gebruik [fallbacks](docs/Fallbacks.md) alleen wanneer de bedoelde service, rechtenset of previewfunctie niet beschikbaar is; het leerdoel blijft hetzelfde.

## Starterkits uitpakken

Pak een starterkit uit in de root van de lab-repo, zodat bijvoorbeeld deze structuur ontstaat:

```text
starterkit/
  module-5/
    agents/
  module-6/
    hooks/
```
