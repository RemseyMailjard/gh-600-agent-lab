---
titel: "INC-2291: premie Amsterdam soms te laag"
labels: incident
---

**Incident INC-2291** (prioriteit 3, gemeld door het team Online)

Sinds de nieuwe aanvraagstraat krijgen sommige klanten uit Amsterdam een te lage premie te zien. Het gaat om ongeveer 2% van de aanvragen uit postcodegebied 10. Een voorbeeld uit de logging van de frontend:

```json
{ "dekking": "allRisk", "leeftijd": 35, "schadevrijeJaren": 6, "postcode": " 1017CE", "cataloguswaarde": 32000 }
```

## Gevraagd
Laat een agent het incident **onderzoeken, niet oplossen**:

1. Reproduceer het probleem met een test of een script.
2. Zoek de oorzaak in de code.
3. Schrijf een onderzoeksrapport in `docs/incidenten/INC-2291.md`: symptoom, reproductie, oorzaak, impact, voorgestelde oplossing en risico's.
4. Lever het rapport aan als pull request. De developer die het incident oppakt, gebruikt het rapport om de fix te maken.

## Autonomie
- Alleen lezen en zoeken in de code; schrijven alleen in `docs/incidenten/`.

## Menselijke controle
- Het rapport wordt in de PR beoordeeld voordat het naar het incidentenbord gaat.
