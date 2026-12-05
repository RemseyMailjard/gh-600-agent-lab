---
titel: "US-102: toeslag voor jonge bestuurders"
labels: user-story
---

**Als** product owner autoverzekeringen
**wil ik** dat bestuurders jonger dan 24 jaar een toeslag betalen
**zodat** de premie past bij het hogere schaderisico.

## Input
- `src/premie/bereken.js` en `src/premie/tarieven.js`
- De acceptatiecriteria hieronder

## Acceptatiecriteria
1. Bestuurders van 18 tot en met 23 jaar krijgen 25% toeslag op de premie (na regio en voertuig, vóór de schadevrije korting).
2. Vanaf 24 jaar geen toeslag.
3. Het percentage staat als constante in `tarieven.js`, niet in de rekencode.
4. `opbouw` in het resultaat bevat `toeslagProcent`.
5. Unit tests voor 18, 23 en 24 jaar.

## Output
- Een pull request naar `main` met code, tests en een korte uitleg in de PR-beschrijving.

## Autonomie
- De agent mag code en tests in `src/premie/` en `test/` wijzigen.
- De agent wijzigt geen workflows, geen `package.json` en voegt geen dependencies toe.

## Menselijke controle
- Een developer keurt eerst het plan goed en reviewt daarna de pull request.
