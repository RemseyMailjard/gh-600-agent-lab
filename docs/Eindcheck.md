# Eindcheck GH-600-labs

Voer deze controle uit voor distributie naar een groep en opnieuw nadat alle labs zijn afgerond.

## Preflight voor de trainer

- [ ] Alle handouts 00–07 hebben een bijbehorende Markdownbron.
- [ ] De app start in `mijn-declaratie/` en `npm test` geeft 12 geslaagde basistests.
- [ ] `public/js/config.js` bevat `MAX_BIJLAGE_MB = 5`.
- [ ] `docs/Fallbacks.md` en de benodigde starterkits zijn aanwezig.
- [ ] Azure DevOps-teststory, GitHub-rechten, Copilot-toegang, ruleset en workflow zijn vooraf gecontroleerd.
- [ ] De deelnemers beginnen zonder ingevulde `state/`-resultaten.

## Eindcontrole per cursist

### Lab 1

- [ ] `researcher.agent.md` is gevonden en gebruikt alleen lees-/zoektools.
- [ ] Geen bestanden zijn gewijzigd door de Researcher.

### Lab 2

- [ ] De User Story is traceerbaar vertaald naar requirements, foutscenario's en open vragen.
- [ ] De skill kan een vergelijkbare story opnieuw verwerken.
- [ ] Het verschil tussen read-only tools, OAuth-rechten en eigen Azure DevOps-rechten is zichtbaar gemaakt.

### Lab 3

- [ ] `state/execution.json` volgt het afgesproken schema.
- [ ] Een nieuwe chat hervat de juiste fase uit state en artifacts.
- [ ] `completed`, `pending`, `phase` en `artifacts` zijn onderling consistent.

### Lab 4

- [ ] De vijf acceptatietests zijn eerst groen.
- [ ] `MAX_BIJLAGE_MB` is bewust naar `10` veranderd en terug naar `5` gecorrigeerd.
- [ ] Na de self-correction slagen alle tests en zijn criteria en testbestanden ongemoeid.

### Lab 5

- [ ] Onderzoek, plan, implementatie en review zijn zichtbaar aan verschillende agents toe te schrijven.
- [ ] De orchestrator wacht op menselijke goedkeuring vóór implementatie.
- [ ] De reviewlus stopt na drie pogingen of leidt tot een gevalideerde branch/PR.

### Lab 6

- [ ] Instructions, hook, ruleset en menselijke toestemming zijn als afzonderlijke lagen waargenomen.
- [ ] Ongewenste pushes zijn op de bedoelde laag geblokkeerd.
- [ ] Testcommits, uitgezette hooks en tijdelijke instructies zijn volledig opgeruimd.

### Lab 7 (verdieping)

- [ ] De constitution bevat de North Star, de tegenmetric en de principes uit de README.
- [ ] `spec.md` bevat geen techniek en heeft geen open `[NEEDS CLARIFICATION]`-markeringen.
- [ ] Het plan is door de cursist goedgekeurd vóór `/speckit-implement`; `tasks.md` zet tests vóór de code.
- [ ] De grenzen 75, 76, 90 en 91 dagen zijn getest en `dienIn` weigert een verlopen concept.

## Technische afsluiting

```bash
npm test
git status
git diff
```

De uitkomst is acceptabel wanneer:

- tests groen zijn;
- state en artifacts consistent zijn;
- geen tijdelijke testcommits, secrets, uitgezette rules of hookbestanden achterblijven;
- de cursist kan per wijziging aanwijzen welke lablaag die veroorzaakte of verhinderde.
