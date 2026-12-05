---
applyTo: "src/premie/**,test/premie.test.js"
---

# Premieberekening

- Volgorde van de berekening: basispremie × regiofactor × voertuigfactor × toeslagen, daarna pas de schadevrije korting.
- Afronden gebeurt één keer, aan het eind, op hele centen (`rondAf`).
- Elke nieuwe regel krijgt tests op de grenswaarden (bijvoorbeeld 17/18 jaar, 23/24 jaar, 14/15/16 schadevrije jaren).
- `opbouw` in het resultaat laat elke factor zien, zodat de klantenservice de premie kan uitleggen. Voeg nieuwe factoren daar ook aan toe.
