---
name: training-lab-handout
description: Maakt een mini-lab-handout voor een IT-training (GitHub Copilot, agents, MCP, Azure, M365 en verwant) als één HTML-pagina in de vaste Skills4-IT-labstijl, met stroomschema, genummerde stappen, kopieerbare code en prompts, problemen oplossen en trainersnotities. Gebruik dit wanneer de gebruiker een lab, oefening, mini-lab of opdracht voor cursisten wil uitwerken of een ruwe labopzet aanlevert.
---

# Training-lab-handout

Zet een ruwe labopzet om in een complete, rustige werkinstructie die cursisten zelfstandig kunnen volgen en die een trainer direct kan gebruiken.

De gebruiker levert meestal: module, titel, duur, tags, doel, een paar stappen met code of prompts, een verwacht resultaat en een leermoment. Behoud al die inhoud letterlijk (prompts en codeblokken ongewijzigd) en vul aan met wat een cursist en trainer nodig hebben.

## Werkwijze

1. **Lees de opzet en eerdere labs.** Zijn er eerdere labs in dit gesprek of in dezelfde reeks, laat het nieuwe lab daarop voortbouwen: dezelfde app, dezelfde user story, bestanden uit eerdere labs hergebruiken, verwijzen naar "Lab N". Vraag het niet; doe het en noem het in je antwoord.
2. **Controleer productfeiten.** Zoek bestandslocaties, frontmatter-velden, toolnamen, menupaden en beperkingen op in de actuele documentatie (Microsoft Learn, code.visualstudio.com, docs.github.com). UI's veranderen vaak; beschrijf wat de documentatie nu zegt. Wat je niet kunt bevestigen: formuleer het voorzichtig, of zet het in de trainersnotities als "test dit vooraf".
3. **Kopieer `assets/template.html`** naar een werkmap en vul de placeholders `{{…}}`. Kies een stroomschema uit `references/components.md`.
4. **Schrijf de inhoud** volgens de opbouw en schrijfregels hieronder.
5. **Controleer visueel** als je een browser of Playwright hebt: maak een screenshot van het stroomschema en kijk of geen tekst buiten een blok valt.
6. **Lever op** als artifact (gepubliceerde pagina) als die mogelijkheid er is, anders als HTML-bestand. Vat in je antwoord kort samen wat je hebt toegevoegd ten opzichte van de opzet, en noem wat de trainer vooraf moet testen.

## Vaste opbouw

| # | Sectie | Inhoud |
|---|---|---|
| kop | Header | Kicker "Module N — Thema", titel "Mini-lab: …" (Nederlands), chips met duur en tags, doel in één zin (plus waar het op voortbouwt), stroomschema |
| nav | Stappenbalk | Ankerlinks naar alle secties |
| i | Eerst: waarom …? | Leg elk begrip uit dat in de stappen opduikt (bijv. state, feedbackloop, orchestratie, defense in depth). Korte alinea's, eventueel een vergelijkingstabel. Nooit een term "uit het niets" in stap 1 |
| 0 | Vooraf | Checklist: omgeving, bestanden uit eerdere labs, rechten, en een eigen branch met `git status` |
| 1…n | Stappen | Titel = werkwoord + onderwerp. Per stap: wat en waar, code- of promptblok, "Kijk mee"-vragen, "Verwacht resultaat", ingeklapt voorbeeld |
| n+1 | Controleer | Objectief nagaan wat er gebeurde (`git status`, `git diff`, testen), plus één "Bespreek kort"-vraag die naar de eigen praktijk vertaalt |
| ✓ | Klaar wanneer | Drie tot vijf toetsbare criteria met bestanden, tests, commando's of zichtbaar gedrag die moeten kloppen |
| – | Leermoment | Donker blok met de kernzin van de gebruiker, optioneel één verduidelijkende zin |
| H | Handmatige route | Alleen als een functie niet overal werkt: dezelfde uitkomst met handmatige stappen |
| ? | Problemen oplossen | Tabel Symptoom / Oplossing, 4 tot 6 rijen met de echte valkuilen |
| T | Trainersnotities | Niet in de cursistenhandout. Plaats voorbereiding, realistische tijdsindeling, valkuilen en verdieping per lab in `docs/Trainersnotities.md` |

## Schrijfregels

- **Nederlands**, korte zinnen, actieve vorm, je-vorm naar de cursist. Engelse vaktermen mogen (pull request, hook, prompt) als ze in het vak gangbaar zijn.
- **Behoud de inhoud van de gebruiker** letterlijk: prompts, codeblokken, het verwacht resultaat en het leermoment.
- **Maak stappen controleerbaar.** Elke stap eindigt met iets wat de cursist kan zien: een bestand, een testresultaat, een melding.
- **Maak de uitkomst meetbaar.** Sluit af met "Klaar wanneer" en benoem concrete bewijsstukken; vermijd alleen een gevoel of mondelinge bevestiging.
- **Plan een fallback.** Geef voor externe services, previewfuncties en beheerdersrechten een lokale of handmatige route waarmee hetzelfde concept blijft oefenbaar.
- **Laat het verschil zien.** Waar het lab een concept demonstreert, voeg een vergelijking of tegenproef toe (bijv. dezelfde opdracht aan een generieke agent, een laag tegelijk uitschakelen, een bewuste fout).
- **Afspraak versus grens.** Benoem het verschil tussen instructies (tekst die het model probeert te volgen) en technische grenzen (tools, rechten, hooks, rulesets) waar het speelt.
- **Leg ontwerpkeuzes uit** in een `.note`: waarom iets zo is ingericht en wat de keerzijde is.
- **Verzin niets** wat je niet weet: geen bestandsnamen in de repo van de gebruiker, geen versienummers, geen prijzen. Markeer voorbeelduitvoer met "Voorbeelduitvoer, verkort; die van jou wijkt af."
- **Veiligheid:** geen echte geheimen in voorbeelden; waarschuw bij destructieve commando's (`git clean`, `reset --hard`) en beperk ze tot de lab-branch.
- **Geen klantnamen of merken** in een voorbeeld-app, tenzij de gebruiker ze zelf in de opzet zet.

## Ontwerp

Alles staat al in `assets/template.html`; wijk er niet van af zonder reden.

- **Idee:** een geprinte lab-kaart uit een trainingsmap.
- **Kleuren:** steen `#e7e4df` als achtergrond, witte panelen, zwarte tekst, baksteenrood `#c8371e` als enige accent. Donker thema: `#171513`, panelen `#211f1c`, accent `#ec6a4f`. Via `light-dark()` en `data-theme`.
- **Letters:** Schibsted Grotesk (tekst en koppen), JetBrains Mono (code). Titel 32–48px, h2 24–30px, tekst 16,5px.
- **Indeling:** één kolom van maximaal 860px; elke sectie een wit paneel met rood genummerd rondje; stappenbalk sticky boven 900px.
- **Stroomschema:** SVG in een wit paneel, blokken met een rode linkerrand, geanimeerde rode stippellijn, het eindresultaat als rood blok. Onder 600px vervangen door een gestapelde lijst (`.flowm`). Animatie uit bij `prefers-reduced-motion`.
- **Codeblokken:** donker, met een balk met bestandsnaam en Kopieer-knop. Prompts in de teksletter, niet in monospace.
- **Toegankelijk:** knoppen minimaal 34–44px, zichtbare focus, `role="img"` met `aria-label` op het schema, tabellen stapelen op mobiel.

## Losse bestanden bij een lab

Hoort er code bij (een hook, een agentbestand, een workflow, een starter-app): bouw en test die echt, lever ze als bestanden of zip, en toon de inhoud in de handout. Zet bestanden voor latere labs in een `starterkit/module-N/`-map zodat ze eerdere labs niet weggeven, met een README met kopieercommando's voor bash en PowerShell.

## Bestanden in deze skill

- `assets/template.html`: volledige pagina met alle stijlen, het kopieerscript en placeholders.
- `references/components.md`: vijf stroomschema's (lineair, sessies en state, lus, hub, barrières) en losse onderdelen (codeblok, prompt, note, checklist, stapeltabel, voorbeelduitvoer, invultabel, rondes, leermoment).
