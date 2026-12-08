Module 4 — Evaluation & Tuning

# Mini-lab 4: bouw een zelfcorrigerende agent

20 minutenEvaluationFeedback loopRetry

**Doel:** laat een agent zijn eigen implementatie verbeteren op basis van objectieve testresultaten. Je bouwt verder op de bijlagen-story uit Lab 2 en de state-afspraken uit Lab 3.

## Waarom een feedbackloop?

Een feedbackloop voert tests uit, leest fouten, bepaalt de root cause, past alleen de implementatie aan en test opnieuw. De tests zijn de vaste meetlat en het aantal pogingen is maximaal drie.

## Vooraf

- Je werkt in dezelfde workspace als Lab 2 en 3 met de standaard Agent.
- De repo heeft een werkend testcommando, bijvoorbeeld `npm test`.
- Gebruik een eigen branch:

```bash
git switch -c lab-self-correct
git status
```

**Plan B:** Is de implementatie na stap 2 nog niet af? Gebruik de voorbereide-branchroute uit [Fallbacks](Fallbacks.md#lab-4-implementatie-duurt-te-lang).

## 1. Leg de acceptatiecriteria vast

| Testcase | Verwacht resultaat |
| --- | --- |
| PDF van 2 MB | Geaccepteerd |
| PNG van 5 MB | Geaccepteerd |
| EXE van 1 MB | Geweigerd |
| PDF van 6 MB | Geweigerd |
| Geen bestand | Geweigerd |

Sla dit artifact op als `state/acceptance-tests.md`:

```markdown
# Acceptatietests bijlagen

| Testcase     | Verwacht resultaat |
|--------------|--------------------|
| PDF van 2 MB | Geaccepteerd       |
| PNG van 5 MB | Geaccepteerd       |
| EXE van 1 MB | Geweigerd          |
| PDF van 6 MB | Geweigerd          |
| Geen bestand | Geweigerd          |

1 MB = 1024 × 1024 bytes. De limiet is inclusief: 5 MB is toegestaan.
```

## 2. Laat Copilot de tests en implementatie schrijven

Prompt:

```text
Schrijf eerst geautomatiseerde tests voor elke testcase in state/acceptance-tests.md. Gebruik MAX_BIJLAGE_MB uit public/js/config.js. Schrijf daarna de validatie voor bijlagen bij een declaratie, zodat alle tests slagen. Voer de tests uit en laat het resultaat zien.
```

Controleer dat alle vijf tests groen zijn en leg het vertrekpunt vast:

```bash
git add -A
git commit -m "Validatie bijlagen met acceptatietests"
```

## 3. Introduceer bewust een fout

Open `public/js/config.js` en verander `MAX_BIJLAGE_MB` van `5` naar `10`. Vertel de agent niet wat je hebt gedaan. Voer daarna `npm test` uit.

De test **PDF van 6 MB** moet nu falen omdat het bestand ten onrechte wordt geaccepteerd.

## 4. Laat de agent zichzelf corrigeren

Open een nieuwe chat met de standaard Agent:

```text
Voer alle tests uit. Analyseer mislukte tests, bepaal de root cause en corrigeer de implementatie. Wijzig de acceptatiecriteria niet. Probeer maximaal drie keer en rapporteer daarna de resultaten.
```

Controleer of de agent:

- eerst de tests uitvoert;
- `MAX_BIJLAGE_MB = 10` in `public/js/config.js` als oorzaak noemt;
- alleen de implementatie corrigeert;
- de criteria en tests ongemoeid laat;
- na de correctie opnieuw test.

Een goed rapport vermeldt bijvoorbeeld:

```text
Poging 1: 4 van 5 tests geslaagd. "PDF van 6 MB" werd geaccepteerd.
Root cause: MAX_BIJLAGE_MB staat op 10 in public/js/config.js.
Correctie: MAX_BIJLAGE_MB teruggezet naar 5.
Poging 2: 5 van 5 tests geslaagd.
```

## 5. Controleer wat de agent heeft gewijzigd

```bash
git diff
```

Verwacht precies één wijziging in `public/js/config.js`: `MAX_BIJLAGE_MB` terug van `10` naar `5`. Tests en criteria mogen niet zijn gewijzigd.

## Leermoment

Betrouwbare agentic systemen gebruiken objectieve feedback in plaats van uitsluitend het oordeel van een taalmodel. De tests zijn de meetlat; de agent mag de code verbeteren, niet de meetlat verschuiven.

## Problemen oplossen

| Symptoom | Oplossing |
| --- | --- |
| Agent voert geen tests uit | Selecteer de standaard Agent en noem het testcommando. |
| Agent past een test aan | Draai terug met `git restore` en verbied wijzigingen aan testbestanden. |
| Agent gaat na drie pogingen door | Stop de agent en leg de grens ook vast in de instructies. |
| Test op 5 MB faalt al | Controleer of de limiet inclusief is en 1 MB als 1.048.576 bytes wordt gerekend. |
| Alle tests blijven groen na stap 3 | Controleer of de test de gebruikte grens echt raakt en of `config.js` door de app wordt geladen. |

## Klaar wanneer

- Alle vijf acceptatietests zijn eerst groen.
- MAX_BIJLAGE_MB is door de test gedekt en wordt bewust van 5 naar 10 veranderd.
- De agent noemt de echte root cause, zet de limiet terug op 5 en draait de tests opnieuw.
- Acceptatiecriteria en testbestanden zijn niet gewijzigd.

Vergelijk je uitkomst met [de eindcheck van de reeks](Eindcheck.md).
