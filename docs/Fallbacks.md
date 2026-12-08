# Fallbackroutes

Gebruik deze routes alleen als de primaire labomgeving niet werkt. De cursist moet het oorspronkelijke leerdoel nog aantoonbaar uitvoeren; verander daarom de meetlat of de acceptatiecriteria niet.

## Lab 2: Azure DevOps of MCP niet beschikbaar

Gebruik deze User Story als offline bron en voer dezelfde analyse uit:

> Als medewerker wil ik een bonnetje toevoegen aan mijn declaratie, zodat mijn declaratie gecontroleerd kan worden.

Acceptatiecriteria:

- PDF, JPG en PNG worden ondersteund.
- De maximale bestandsgrootte is 5 MiB.
- Ongeldige bestanden worden geweigerd.
- De gebruiker krijgt een duidelijke foutmelding.

Laat de agent het verhaal verwerken alsof het via `wit_work_item` is opgehaald. Plak daarvoor geen kant-en-klare requirements: de deelnemer beoordeelt nog steeds traceerbaarheid, ontbrekende randgevallen en herbruikbare skill-uitvoer.

Oefen de lees-/schrijfgrens vervolgens als rollenspel:

1. De trainer simuleert een read-only tool door het antwoord "toegestaan" te geven op leesvragen en "geweigerd" op schrijfvragen.
2. De deelnemer beschrijft welke extra toestemming nodig is om een work-itemcomment toe te voegen.

## Lab 3: geen Azure DevOps-verbinding in de nieuwe sessie

Werk verder vanaf lokaal vastgelegde `state/requirements.md`. De agent mag de bron niet opnieuw ophalen. De test is juist of hij de volgende fase uit `state/execution.json` afleidt en een plan maakt zonder de oorspronkelijke chatgeschiedenis.

Leg de fallback vóór sessie 2 vast in het artifact:

```text
Bron: offline story uit docs/Fallbacks.md
Volgende fase: planning
```

## Lab 4: implementatie duurt te lang

Gebruik een door de trainer voorbereide branch met:

- het constante bestand uit `public/js/config.js`;
- één werkende bijlagevalidator;
- vijf groene acceptatietests.

Laat cursisten alleen stap 3, 4 en 5 uitvoeren. `MAX_BIJLAGE_MB` moet al op `5` staan en door de validator en tests worden gebruikt. Geef geen uitgewerkte root-cause in de branchnaam of commitmessage.

## Lab 5: subagents niet beschikbaar

Gebruik de handmatige route uit Lab 5. Wissel expliciet van agent na iedere stap en sla de overdracht in `state/` op. Behoud wel de menselijke goedkeuring vóór implementatie en de reviewlus na implementatie.

## Lab 6: geen GitHub-beheerder of hookondersteuning

Gebruik de hook in een lokale repository:

1. Test `git push origin main` en een force push tegen het hookscript.
2. Bekijk of de terminaltool de deny-respons ontvangt.
3. Loop door een vooraf gegeven ruleset-screenshot of trainerdemo om het server-vangnet uit te leggen.

Voer geen echte ongeautoriseerde push uit. Als ook de hook-harness niet beschikbaar is, voer de hook handmatig uit met JSON op stdin en bespreek daarna welke systeemlaag de technische grens zou afdwingen.

## Lab 7: Spec Kit niet beschikbaar

Gebruik de handmatige route uit Lab 7 wanneer Python 3.11+, uv of de `specify`-CLI niet te installeren is, of wanneer de `/speckit`-commando's niet in Copilot Chat verschijnen. De cursist schrijft dezelfde artifacts met de standaard Agent:

- `.github/instructions/constitution.instructions.md` in plaats van `.specify/memory/constitution.md`;
- `specs/001-verloopwaarschuwing/spec.md`, `plan.md` en `tasks.md`.

Behoud de volgorde: eerst constitution en spec, dan clarify met de antwoordkaart, dan plan en menselijke goedkeuring, en pas daarna implementatie. Sla clarify niet over: daar ontdekt de cursist dat `dienIn` verlopen concepten niet weigert.
