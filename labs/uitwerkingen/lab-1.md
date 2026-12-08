# Uitwerking lab 1 · Van melding naar agenttaak

> **Online:** [Lab 1 · Van melding naar agenttaak](https://www.skills4-it.nl/online-leeromgeving/gh-600-lab/lab-1.html) · **Examendomein:** 1, agentarchitectuur en SDLC-processen (15–20%) · **Duur:** ± 45 minuten
> **Referentie:** [`.github/ISSUE_TEMPLATE/agent-taak.yml`](../referentie/gh-600-agent-lab/.github/ISSUE_TEMPLATE/agent-taak.yml) · [`.github/prompts/agenttaak-maken.prompt.md`](../referentie/gh-600-agent-lab/.github/prompts/agenttaak-maken.prompt.md) · [`docs/user-stories/US-101-kilometervergoeding.md`](../referentie/gh-600-agent-lab/docs/user-stories/US-101-kilometervergoeding.md) · [`src/vergoeding/bereken.js`](../referentie/gh-600-agent-lab/src/vergoeding/bereken.js) (na de fix)

## In het kort
Na lab 1 staat in je repo een issue-formulier `agent-taak.yml` en een issue **[agent] BUG-101 …** met doel, input, toetsbare succescriteria, output, autonomieniveau, grenzen en menselijke controle. De kern: een agent vraagt niet door, dus alles wat in de melding ontbreekt, vult hij zelf in. Het lastigste veld is Succescriteria: die moeten zo concreet zijn dat een test ze kan bewijzen. Het formulier helpt mensen een goede taak te schrijven; afdwingen doe je met rechten, rulesets en reviews.

| Opdracht | Wat je oplevert | Referentie | Klaar als |
|---|---|---|---|
| 1 · Wat ontbreekt er aan BUG-101? | Drie dingen die de agent moet raden, plus de analyse van Copilot | `bereken.js` regel 45 op `main` | Je kunt de oorzaak met regelnummer en de uitkomst € 2,07 bij 10 km aanwijzen |
| 2 · Issue-template | `.github/ISSUE_TEMPLATE/agent-taak.yml` op `main` | [`agent-taak.yml`](../referentie/gh-600-agent-lab/.github/ISSUE_TEMPLATE/agent-taak.yml) | **Issues › New issue** toont het formulier Agenttaak |
| 3 · BUG-101 als agenttaak | Issue **[agent] BUG-101 kilometervergoeding één kilometer te laag** | Modelissue hieronder | Alle zeven velden ingevuld, niet toegewezen |
| 4 · Autonomieniveau kiezen | Niveau en controle voor case A–E | Tabel hieronder | Per case het laagste werkbare niveau met een afdwingbare controle |
| Verdieping · Eigen taakkaart | Ingevuld formulier voor de eerste stap van je eigen case | Voorbeeldkaart hieronder | Plek van het plan en het bewijs voor de reviewer staan erin |

## Opdracht 1 · Wat ontbreekt er aan BUG-101?
**Gevraagd.** Noteer drie dingen die de cloud agent zou moeten raden als je BUG-101 zo doorgeeft. Laat daarna Copilot Chat (modus Ask) de oorzaak zoeken, vragen voor de melder bedenken en een reproductie voorstellen, zonder iets te wijzigen.

**Uitwerking.**

*Deel 1: wat de agent moet raden (modelantwoord).* De melding is: "Hij declareert elke week zijn ritten naar klanten, maar krijgt steeds net iets minder terug dan hij zelf uitrekent." De agent moet raden:

1. **Het verwachte resultaat.** Wat rekent de medewerker zelf uit, en volgens welke regel? Het beleid staat in `src/vergoeding/tarieven.js`: € 0,23 per kilometer (`KM_TARIEF`, regel 7), maximaal 150 km per declaratie (`MAX_KM_PER_DECLARATIE`, regel 8). Zonder voorbeeld weet de agent niet of "te weinig" het tarief, het maximum of de afronding is.
2. **De concrete invoer.** Om welke ritten gaat het: hoeveel kilometer, één declaratie per rit of één per week? Bij een weekdeclaratie boven de 150 km is een lagere uitkomst juist beleid en geen bug.
3. **Wat "klaar" is en wat hij mag.** Een analyse of een fix? Welke bestanden mag hij aanraken (alleen `bereken.js` en de test, of ook `tarieven.js`)? Hoe bewijst hij dat het klopt: welke test moet falen en daarna slagen?

Goede aanvullingen die je ook kunt noemen: wie de PR beoordeelt, en of bestaande tests mogen veranderen.

*Deel 2: de prompt in Copilot Chat (modus Ask).*

```text
Hier is een bugmelding van de servicedesk: "Een collega declareert elke week zijn ritten, maar krijgt steeds net iets minder terug dan hij zelf uitrekent."
Bekijk #file:src/vergoeding/bereken.js en #file:src/vergoeding/tarieven.js.
Wijzig nog niets. Geef:
1. de waarschijnlijke oorzaak, met regelnummer;
2. welke vragen je aan de melder zou stellen;
3. hoe je de bug reproduceert met een test.
```

*Modelantwoord* (wat een goed antwoord van Copilot bevat; de formulering verschilt per sessie):

1. **Oorzaak: `src/vergoeding/bereken.js`, regel 45**, in `vergoedeKilometers`:

   ```js
   export function vergoedeKilometers(kilometers) {
     const km = Math.min(kilometers - 1, MAX_KM_PER_DECLARATIE);   // regel 45
     return Math.max(km, 0);
   }
   ```

   Er gaat één kilometer af voordat het maximum wordt toegepast. `berekenVergoeding` roept deze functie aan op regel 24 en vermenigvuldigt op regel 26 met `KM_TARIEF`. Elke declaratie tot en met 150 km levert dus precies € 0,23 te weinig op. Dat past bij "steeds net iets minder". Vanaf 151 km valt de fout weg, omdat het maximum van 150 dan toch geldt.

2. **Vragen aan de melder:** Hoeveel kilometer declareert hij per keer, en declareert hij per rit of per week? Welk bedrag verwacht hij en welk bedrag kreeg hij? Kan hij een declaratienummer of voorbeeld geven? Zit hij boven de 150 km per declaratie? (Dan is het verschil groter dan € 0,23 en verklaart het maximum het, niet de bug.)

3. **Reproductie:** in het bestaande `test/vergoeding.test.js` een test toevoegen die `vergoedeKilometers(10)` vergelijkt met `10`, en `berekenVergoeding({ categorie: 'kilometers', kilometers: 10 }).uitTeKeren` met `2.3`, plus grenswaarden 1, 149, 150 en 151 km. De bestaande tests testen alleen 0 km (`vergoedeKilometers(0)` is 0, ook met de bug) en 200 km (afgetopt op 150, ook met de bug). Daarom zijn ze groen.

*Uitgevoerd:* de uitkomsten op `main` van de startrepo, met een klein script in een eigen kopie (Node v22.20.0):

```js
import { berekenVergoeding, vergoedeKilometers } from './src/vergoeding/bereken.js';
for (const km of [1, 10, 149, 150, 151, 200]) {
  const r = berekenVergoeding({ categorie: 'kilometers', kilometers: km });
  console.log(`${km} km -> vergoedeKilometers ${vergoedeKilometers(km)}, uitTeKeren ${r.uitTeKeren}`);
}
```

```text
1 km -> vergoedeKilometers 0, uitTeKeren 0
10 km -> vergoedeKilometers 9, uitTeKeren 2.07
149 km -> vergoedeKilometers 148, uitTeKeren 34.04
150 km -> vergoedeKilometers 149, uitTeKeren 34.27
151 km -> vergoedeKilometers 150, uitTeKeren 34.5
200 km -> vergoedeKilometers 150, uitTeKeren 34.5
```

10 km geeft € 2,07 in plaats van € 2,30. Let ook op 151 km: die geeft het juiste antwoord, ook mét de bug (151 − 1 = 150, en dat is het maximum). Een test op 151 km vangt deze bug dus niet; alleen waarden tot en met 150 km doen dat.

**Zo controleer je het.**
- Je antwoord noemt `bereken.js` regel 45 (`kilometers - 1`) en het bedrag € 2,07 bij 10 km.
- Je drie punten dekken verwacht resultaat, concrete invoer en scope/klaar-definitie.
- Er is niets gewijzigd: `git status` is schoon.

**Veelgemaakte fouten.**
- Copilot in de modus Agent zetten. Die gaat dan vaak direct repareren, terwijl de prompt "wijzig nog niets" vraagt en je de fout juist eerst wilt begrijpen.
- Alleen de oorzaak noteren en de vragen aan de melder overslaan. Het maximum van 150 km kan een tweede, legitieme verklaring zijn voor een lager bedrag.
- Denken dat de bestaande test op 200 km de bug zou moeten vangen. Boven 150 km verbergt het maximum de fout.

## Opdracht 2 · Leg de vorm van een agenttaak vast in een issue-template
**Gevraagd.** Maak `.github/ISSUE_TEMPLATE/agent-taak.yml`, een issue-formulier met verplichte velden voor doel, input, succescriteria, output, autonomieniveau, buiten scope en menselijke controle. Push het naar `main` en controleer dat het formulier verschijnt.

**Uitwerking.** Neem het YAML-bestand van de labpagina over, of laat Copilot in agent mode het maken met de veldenlijst uit de opdracht. Het referentiebestand is [`agent-taak.yml`](../referentie/gh-600-agent-lab/.github/ISSUE_TEMPLATE/agent-taak.yml).

*Uitgevoerd:* vergelijking van de YAML op de labpagina met `git show origin/oplossing:.github/ISSUE_TEMPLATE/agent-taak.yml`. Het resultaat van `diff`: **geen verschillen**. Het bestand op de pagina is letterlijk de referentie.

Wat het bestand doet:

| Onderdeel | Effect |
|---|---|
| `name`, `description` | Naam en uitleg in de keuzelijst bij **New issue** |
| `title: "[agent] "` | Elke titel begint met `[agent]`, zodat agenttaken herkenbaar zijn in lijsten |
| `labels: ["agent-taak"]` | Label voor nieuwe issues uit dit formulier (zie de kanttekening hieronder) |
| zes `textarea`-velden en één `dropdown`, allemaal `required: true` | Het issue kan niet worden aangemaakt zonder alle zeven onderdelen |
| `placeholder` bij Succescriteria en Buiten scope | Voorbeeld van toetsbare criteria en typische uitsluitingen |

Commit en push:

```bash
git add .github/ISSUE_TEMPLATE/agent-taak.yml
git commit -m "Issue-formulier voor agenttaken"
git push
```

**Kanttekening: het label `agent-taak` bestaat nog niet.** De workflow uit lab 0 maakt alleen `bug`, `user-story`, `security` en `incident` aan. Volgens GitHub wordt een label uit een issue-formulier niet toegevoegd als het nog niet in de repo bestaat (bron: docs.github.com, "Syntax for issue forms", top-level key `labels`: "If a label does not already exist in the repository, it will not be automatically added to the issue."). Maak het label dus zelf aan via **Issues › Labels › New label** met de naam `agent-taak`, of met GitHub CLI:

```bash
gh label create agent-taak --description "Taak voor een Copilot-agent"
```

Op `oplossing` staat ook [`.github/prompts/agenttaak-maken.prompt.md`](../referentie/gh-600-agent-lab/.github/prompts/agenttaak-maken.prompt.md): een prompt file die een vage melding omzet naar precies deze zeven velden, met de oorzaak en het regelnummer onder Input. Dit lab vraagt er niet om, maar je kunt hem in opdracht 3 gebruiken.

**Zo controleer je het.**
- *Verwacht resultaat:* op github.com toont **Issues › New issue** een keuze met **Agenttaak** en de beschrijving "Een taak die een Copilot-agent kan uitvoeren, met grenzen en succescriteria."
- Het formulier heeft zeven velden met een rood sterretje (verplicht); de titel begint met `[agent] `.
- Na het aanmaken van een testissue staat het label `agent-taak` erop. Staat het er niet op, dan bestaat het label nog niet.

**Veelgemaakte fouten.**
- Het bestand in de verkeerde map zetten (`.github/ISSUE_TEMPLATES/` of `.github/issue_template/`). De map heet exact `.github/ISSUE_TEMPLATE/`.
- Inspringfouten in de YAML, vooral bij `placeholder: |` en de `options` van de dropdown. GitHub toont het formulier dan niet in de keuzelijst.
- Alleen lokaal committen. GitHub toont het formulier pas als het op de standaardbranch staat.
- Denken dat het formulier de agent begrenst. Het verplicht mensen velden in te vullen; wat de agent kan, bepalen tools, rechten, hooks en rulesets.

## Opdracht 3 · Herschrijf BUG-101 als agenttaak
**Gevraagd.** Maak met het nieuwe formulier het issue **[agent] BUG-101 kilometervergoeding één kilometer te laag**, met wat je in opdracht 1 vond. Wijs het nog niet toe aan Copilot.

**Uitwerking.** Een volledig ingevuld modelissue. De referentie op de pagina is kort; hieronder staat elk veld uitgeschreven zoals je het in het formulier plakt.

**Titel:** `[agent] BUG-101 kilometervergoeding één kilometer te laag`

**Doel**
```text
De kilometervergoeding is één kilometer te laag. Bij N gereden kilometers horen N vergoede kilometers × € 0,23, met een maximum van 150 km per declaratie. Melding: #1 (BUG-101).
```

**Input**
```text
- src/vergoeding/bereken.js, functie vergoedeKilometers (regel 45: Math.min(kilometers - 1, MAX_KM_PER_DECLARATIE))
- src/vergoeding/tarieven.js: KM_TARIEF = 0.23, MAX_KM_PER_DECLARATIE = 150 (dit is het beleid, niet wijzigen)
- test/vergoeding.test.js: bestaande tests op 0 en 200 km
- Voorbeeld: 10 km geeft nu € 2,07, verwacht € 2,30
```

**Succescriteria**
```text
- Eerst een nieuwe test in test/vergoeding.test.js voor 1, 10, 149 en 150 km (verwacht 1, 10, 149 en 150 vergoede kilometers). Deze tests falen vóór de fix.
- Een test voor 151 km (verwacht 150) als grenswaarde. Let op: die slaagt al vóór de fix en moet blijven slagen.
- Een test dat berekenVergoeding voor 10 km € 2,30 uitkeert.
- Na de fix is npm run check groen.
- Bestaande tests blijven ongewijzigd.
```

**Output**
```text
Een draft-PR met de test en de fix. In de beschrijving: de oorzaak (bestand en regel), de uitvoer van de falende test onder "Reproductie" en de uitvoer van npm run check na de fix.
```

**Autonomieniveau:** `Middel: code en tests wijzigen, PR openen`

**Buiten scope**
```text
Geen wijzigingen in src/vergoeding/tarieven.js, .github/workflows/, package.json of dependencies. Geen andere functies in bereken.js aanpassen.
```

**Menselijke controle**
```text
Een developer reviewt de PR (test eerst rood, daarna groen) voordat hij naar main gaat. Workflows op pushes van Copilot draaien pas na goedkeuring.
```

Twee bewuste aanvullingen ten opzichte van de referentie op de pagina:
- **149 km in plaats van alleen 151 km.** De pagina noemt "1, 10, 150 en 151 km". Met de bug geeft 151 km al 150 vergoede kilometers, dus die test faalt niet vóór de fix. Wil je de grens rond het maximum toetsen, dan zijn 149 en 150 km de waarden die de bug vangen. Zo staat het ook in de echte referentietest (zie lab 2, opdracht 6, en [`bug101-rood.txt`](../referentie/testuitvoer/bug101-rood.txt)).
- **Verwijzing naar #1.** Het nieuwe issue krijgt een eigen nummer (in een verse repo meestal #5, omdat #1 tot en met #4 de oefenissues zijn). Met `#1` in de tekst blijft het verband met de oorspronkelijke melding zichtbaar. Je eigen nummers kunnen verschillen.

Wil je dat de skill uit lab 2 (die reageert op issues "met het label bug of incident") ook op dit issue aanslaat, zet dan naast `agent-taak` ook het label `bug` op het issue.

**Zo controleer je het.**
- Het issue staat onder **Issues**, met titel `[agent] BUG-101 …`, label `agent-taak` (als je het label hebt aangemaakt) en geen assignee.
- Elk succescriterium kun je met een test of commando nagaan. "De bug is opgelost" komt er niet in voor.
- Buiten scope noemt `tarieven.js`: het tarief is beleid, de fout zit in de rekencode.

**Veelgemaakte fouten.**
- Succescriteria die niet toetsbaar zijn ("de vergoeding klopt weer").
- Alleen 151 km als grenswaarde. Die test is al groen met de bug en bewijst niets over de fix.
- Het issue nu al aan Copilot toewijzen. Dat gebeurt in lab 2, opdracht 6, als de instructies, agents en skill er zijn.
- De oorspronkelijke melding #1 sluiten of overschrijven. Laat hem staan en verwijs ernaar.

## Opdracht 4 · Kies het autonomieniveau: cases uit jullie intakes
**Gevraagd.** Bepaal voor vijf taken het autonomieniveau en de belangrijkste controle.

**Uitwerking.** De toelichting op de pagina klopt. Hieronder per case ook de tools en de reden, en wat de controle afdwingbaar maakt.

| # | Taak | Niveau | Tools | Belangrijkste controle | Waarom |
|---|---|---|---|---|---|
| A | Incident onderzoeken, rapport als bijlage | Laag, met één smal schrijfpad | `read`, `search`, `execute` (reproduceren), `edit` alleen voor het rapport | Rapport in een PR, review vóór het naar het incidentenbord gaat | Onderzoek verandert niets. Het risico is dat de agent "even" de fix meeneemt; dat zie je in de diff van de PR. |
| B | Na een deploy feature branch en DEV-branch automatisch mergen | Lage autonomie, hoge controle | Hooguit `read`, `search`; de agent bereidt een merge-PR voor | Ruleset met required checks en review; geen mergerecht voor de agent | Mergen verandert gedeelde branches en is lastig terug te draaien. Laat je de agent zelf mergen, dan keurt hij zijn eigen werk goed. |
| C | Word-document van SharePoint ophalen en implementatieplan maken | Laag tot middel | `read`, `search`, één MCP-tool die alleen dat document leest, `edit` alleen voor het plan | Plan goedgekeurd door een mens; MCP-server en tool op de allowlist van de organisatie | Externe data via MCP is extra toegang. Met `tools: [...]` in plaats van `"*"` beperk je die tot lezen. |
| D | Featurewijziging in een tool, PR naar dev, met offline lint en unit tests | Middel | `read`, `search`, `edit`, `execute` | Plan-eerst, daarna required checks (lint, unit tests) en review vóór de merge naar dev | De agent moet code en tests wijzigen en ze draaien. Mergen blijft bij een mens. |
| E | Bug reproduceren en oplossing voorstellen, niet doorvoeren | Laag tot middel | `read`, `search`, `execute`, `edit` alleen in het testbestand of rapport | Output is een rapport of een PR met alleen een falende test; review controleert dat er geen fix in zit | `execute` is nodig om te bewijzen dat de bug bestaat. Een fix hoort er niet bij. |

Twee dingen die bij elke case gelden:
- **Kies het laagste niveau waarmee de taak lukt.** Niet het niveau dat het snelst werkt.
- **`edit` kent geen padbeperking.** "Alleen het rapport" of "alleen het testbestand" staat in de instructies. Afdwingen doe je met een review van de diff, en vanaf lab 6 met hooks en CODEOWNERS.

Bij case A staat op de pagina "Dat is US-104 in dit lab". Het bijbehorende issue heet INC-2291 (bronbestand `docs/user-stories/US-104-incident-bedrag.md`) en je voert het uit in lab 7, niet in lab 1. Het referentierapport is [`docs/incidenten/INC-2291.md`](../referentie/gh-600-agent-lab/docs/incidenten/INC-2291.md).

**Zo controleer je het.** Je hebt bij elke case een controle genoemd die iets afdwingt (ruleset, required check, review, tool-lijst, allowlist), geen controle als "zeg dat hij voorzichtig moet zijn".

**Veelgemaakte fouten.**
- Bij B "hoog" kiezen omdat het om automatisering gaat. De taak vraagt juist om weinig ruimte voor de agent en veel controle eromheen.
- Bij E `edit` volledig weglaten. Dan kan de agent geen falende test schrijven; beperk `edit` in plaats daarvan tot het testbestand en controleer dat in de review.
- Bij C MCP behandelen als "gewoon lezen". Elke MCP-server is extra toegang tot een systeem buiten de repo, en valt onder het beleid van de organisatie.

## Verdieping · Jouw eigen case als taakkaart
**Gevraagd.** Vul het formulier Agenttaak in voor de eerste stap van je eigen case uit de intake. Leg ook vast waar het plan komt en welk bewijs een reviewer straks ziet. Je gebruikt deze kaart in lab 7.

**Uitwerking.** Een uitgewerkt voorbeeld met een fictieve case. Neem de vorm over; de inhoud komt uit je eigen intake.

*Case (fictief).* Team Zakelijk Schade van een verzekeraar werkt met user stories in Azure DevOps en code in een GitHub-repo `schade-api` (.NET, xUnit). Story **AB#4711**: "Als schadebehandelaar wil ik dat bij zakelijke autoschade een extra eigen risico van € 250 geldt als de bestuurder op de schadedatum jonger is dan 24 jaar, zodat de afhandeling aansluit bij de polisvoorwaarden." De story raakt de rekenlogica en de API-respons. Daarom is de eerste stap een plan.

**Titel:** `[agent] AB#4711 plan: extra eigen risico voor bestuurders jonger dan 24`

| Veld | Ingevuld |
|---|---|
| Doel | Een implementatieplan voor story AB#4711. Alleen het plan, geen code. |
| Input | De tekst en acceptatiecriteria van AB#4711 (geplakt in dit issue: de agent heeft geen toegang tot Azure DevOps). Bestanden: `src/Schade.Domain/EigenRisico/EigenRisicoCalculator.cs`, `tests/Schade.Domain.Tests/EigenRisicoCalculatorTests.cs`, `docs/beleid/eigen-risico.md`. |
| Succescriteria | Het plan staat in `docs/plannen/<issuenummer>-plan.md` met de kopjes Doel, Analyse, Stappen, Tests, Buiten scope, Risico's en open vragen. Elk acceptatiecriterium heeft een geplande test met grenswaarden: leeftijd 23, 24 en 25 op de schadedatum, en een bestuurder die op de schadedatum jarig is. Het plan noemt waar het bedrag van € 250 als constante komt. Open vragen staan in het plan in plaats van aannames (bijvoorbeeld: telt de leeftijd op de schadedatum of op de meldingsdatum?). |
| Output | Een draft-PR "Plan voor #<issuenummer>" met alleen het planbestand. Geen Fixes of Closes, zodat het issue open blijft voor de uitvoering. |
| Autonomieniveau | Laag: alleen lezen, zoeken en een plan maken |
| Buiten scope | Code en tests, `azure-pipelines.yml` en `.github/workflows/`, NuGet-pakketten, de premieberekening, productiedata. |
| Menselijke controle | De product owner beoordeelt de open vragen in de plan-PR. Een developer keurt het plan goed door de plan-PR te mergen. Pas daarna start een aparte taak voor de uitvoering (niveau Middel), met required checks en review. |

**Waar het plan staat.** In het bestand `docs/plannen/<issuenummer>-plan.md`, in een plan-PR. Een bestand in de repo kun je per regel becommentariëren, en de implementer leest het in een nieuwe sessie zonder dat er context verloren gaat. Zet de link naar de plan-PR met de hand in story AB#4711, zodat de product owner hem vindt.

**Welk bewijs de reviewer ziet.**
- Bij het plan: de diff van de plan-PR (alleen het planbestand gewijzigd), de sessielog (welke bestanden de agent las) en de lijst met open vragen.
- Bij de uitvoering later: de uitvoer van de nieuwe tests vóór de fix (rood) en erna (groen), de groene required checks in de PR, en een PR-beschrijving die naar het goedgekeurde plan verwijst en afwijkingen uitlegt.

**Tip voor SAP/ABAP, uitgewerkt.** Hetzelfde formulier, voor een fictieve ABAP-repo die met abapGit wordt beheerd:

| Veld | Ingevuld |
|---|---|
| Doel | Methode `BEREKEN_KM_VERGOEDING` in klasse `ZCL_VV_DECLARATIE` trekt één kilometer te veel af. Herstellen, test-first. |
| Input | `src/zcl_vv_declaratie.clas.abap`, de lokale testklasse in `src/zcl_vv_declaratie.clas.testclasses.abap`, `abaplint.json`. |
| Succescriteria | Nieuwe ABAP Unit-testmethoden voor 1, 10, 149 en 150 km. abaplint zonder nieuwe bevindingen. Draaien jullie ABAP Unit niet offline, dan valt de testrun onder menselijke controle (zie hieronder). |
| Output | Draft-PR met testklasse, fix en een testplan `docs/testplannen/<issuenummer>.md` voor de handmatige test op het SAP-systeem. |
| Autonomieniveau | Middel: code en tests wijzigen, PR openen |
| Buiten scope | Transporten, customizing, wijzigingen op het SAP-systeem zelf, andere klassen. |
| Menselijke controle | Een developer haalt de branch met abapGit naar het ontwikkelsysteem, draait ABAP Unit en het testplan, en keurt dan pas de PR goed. Transport naar test en productie blijft bij het team. |

Het principe uit het lab: neem in de succescriteria alleen controles op die de agent zelf kan draaien (abaplint, en unit tests als jullie die buiten het SAP-systeem kunnen uitvoeren). Alles wat op het SAP-systeem gebeurt, staat expliciet onder menselijke controle, en de agent schrijft daarvoor een testplan.

**Zo controleer je het.** Je eigen kaart heeft: één eerste stap (niet de hele story), een niveau dat bij die stap past, toetsbare succescriteria, een plek voor het plan en een lijst met bewijs dat de reviewer straks ziet.

**Veelgemaakte fouten.**
- De hele story in één kaart zetten. Begin met de eerste stap, vaak het plan.
- Verwijzen naar een systeem waar de agent niet bij kan ("zie de story in Azure DevOps"). Zonder MCP-toegang moet de tekst in het issue staan.
- Bij ABAP succescriteria opnemen die alleen op het SAP-systeem te controleren zijn, zonder te zeggen wie dat doet.

## Examencheck
**Welke GitHub-instelling voorkomt dat agentwerk zonder review in `main` komt?**
Branch protection of een ruleset met **Require a pull request before merging**, minimaal één goedkeuring en verplichte status checks. Instructies aan de agent en het issue-formulier dwingen niets af. Valkuil: een antwoord als "zet in de instructies dat de agent niet naar main pusht". Dat is begeleiding, geen beleid.

**Een agent heeft een plan gemaakt voor een refactor van 40 bestanden. Wat is de beste volgende stap?**
Het plan vastleggen op een plek waar een mens het goedkeurt (issue, PR-comment of planbestand in een draft-PR) en pas na goedkeuring laten uitvoeren. Valkuil: het plan zien als bewijs dat de uitvoering veilig is. Een plan is beoordeelbare intentie; de implementatie toets je met tests, checks en review.

**Wat is het verschil tussen begeleiding en afdwingbaar beleid?**
Instructies (`copilot-instructions.md`, prompts, het issue-formulier) sturen het gedrag van het model. Tool-lijsten beperken wat een agent kán. Hooks onderscheppen acties. Rulesets en branch protection dwingen af wat er in de repository mag. Audit logs leggen vast wie wat deed. Valkuil: "zeg dat hij voorzichtig moet zijn" of een goed ingevuld formulier aanzien voor een controle.
