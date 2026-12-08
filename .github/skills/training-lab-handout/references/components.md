# Onderdelen

Kant-en-klare HTML-onderdelen voor `assets/template.html`. Alle klassen en kleuren staan al in de stylesheet van het sjabloon, tenzij hieronder anders vermeld.

## Stroomschema's

Elk schema heeft twee versies: een SVG voor brede schermen en een `.flowm`-lijst die onder 600px de SVG vervangt. Pas altijd beide aan. Houd teksten in een blok kort (maximaal ±22 tekens per regel bij een blok van 150px breed) en controleer met een screenshot dat niets buiten een blok valt.

### Lineair: vier stappen achter elkaar

Gebruik voor een proces of datastroom van links naar rechts (Lab 2: Azure DevOps → MCP → Copilot → requirements).

```html
<div class="flow" role="img" aria-label="Stroom: Azure DevOps User Story, via MCP-server tools, naar Copilot agent, levert requirements en acceptance criteria">
    <svg viewBox="0 0 800 120">
      <path class="ln" d="M180 60H220M380 60H420M580 60H620"/>
      <g><rect class="n" x="10" y="20" width="170" height="80" rx="12"/><rect class="a" x="10" y="20" width="6" height="80" rx="3"/><text x="30" y="55">Azure DevOps</text><text class="s" x="30" y="77">User Story</text></g>
      <g><rect class="n" x="220" y="20" width="160" height="80" rx="12"/><rect class="a" x="220" y="20" width="6" height="80" rx="3"/><text x="240" y="55">MCP-server</text><text class="s" x="240" y="77">Tools</text></g>
      <g><rect class="n" x="420" y="20" width="160" height="80" rx="12"/><rect class="a" x="420" y="20" width="6" height="80" rx="3"/><text x="440" y="55">Copilot</text><text class="s" x="440" y="77">Agent</text></g>
      <g><rect class="n" x="620" y="20" width="170" height="80" rx="12"/><rect class="a" x="620" y="20" width="6" height="80" rx="3"/><text x="640" y="55">Requirements</text><text class="s" x="640" y="77">&amp; Acceptance Criteria</text></g>
    </svg>
    <div class="flowm"><div><b>Azure DevOps</b>User Story</div><i>↓</i><div><b>MCP-server</b>Tools</div><i>↓</i><div><b>Copilot</b>Agent</div><i>↓</i><div><b>Requirements</b>&amp; Acceptance Criteria</div></div>
  </div>
```

### Sessies en state: twee blokken met een gedeeld geheugen ertussen

Gebruik als iets tussen sessies, agents of mensen bewaard blijft (Lab 3). Extra CSS-klassen: `.gap` (stippellijn), `.w`/`.ws` (witte tekst op accent).

```html
<div class="flow" role="img" aria-label="Sessie 1 schrijft voortgang naar state-bestanden; sessie 2 heeft geen chatgeschiedenis maar leest de state en gaat verder">
    <svg viewBox="0 0 800 150">
      <path class="ln" d="M200 70H300M500 70H600"/>
      <path class="gap" d="M110 125Q400 150 690 125"/>
      <text class="s" x="400" y="146" text-anchor="middle">chatgeschiedenis gaat niet mee</text>
      <g><rect class="n" x="10" y="30" width="190" height="80" rx="12"/><rect class="a" x="10" y="30" width="6" height="80" rx="3"/><text x="30" y="65">Sessie 1</text><text class="s" x="30" y="87">Story via MCP · schrijft state</text></g>
      <g><rect class="st" x="300" y="20" width="200" height="100" rx="12"/><text class="w" x="320" y="55">State</text><text class="ws" x="320" y="78">execution.json</text><text class="ws" x="320" y="98">requirements.md</text></g>
      <g><rect class="n" x="600" y="30" width="190" height="80" rx="12"/><rect class="a" x="600" y="30" width="6" height="80" rx="3"/><text x="620" y="65">Sessie 2</text><text class="s" x="620" y="87">Leest state · gaat plannen</text></g>
    </svg>
    <div class="flowm"><div><b>Sessie 1</b>Story via MCP · schrijft state</div><i>↓</i><div class="k"><b>State</b>execution.json · requirements.md</div><i>↓</i><div><b>Sessie 2</b>Leest state · gaat plannen</div></div>
  </div>
```

### Lus: stappen met een terugkoppeling

Gebruik voor feedbackloops en retries (Lab 4). Extra CSS-klassen: `.bk` (terugpijl), `.hd` (pijlpunt).

```html
<div class="flow" role="img" aria-label="Feedbackloop: tests uitvoeren, root cause bepalen, implementatie corrigeren, opnieuw testen; terug naar het begin zolang tests falen, met maximaal drie pogingen, daarna een rapport">
    <svg viewBox="0 0 800 170">
      <path class="ln" d="M180 60H220M380 60H420M580 60H620"/>
      <path class="bk" d="M705 100V140H95V108"/><path class="hd" d="M89 110l6-10 6 10z"/>
      <rect x="290" y="128" width="220" height="24" rx="12" fill="var(--pan)"/>
      <text class="s" x="400" y="145" text-anchor="middle">tests falen nog · max. 3 pogingen</text>
      <g><rect class="n" x="10" y="20" width="170" height="80" rx="12"/><rect class="a" x="10" y="20" width="6" height="80" rx="3"/><text x="30" y="55">Tests uitvoeren</text><text class="s" x="30" y="77">Objectieve meting</text></g>
      <g><rect class="n" x="220" y="20" width="160" height="80" rx="12"/><rect class="a" x="220" y="20" width="6" height="80" rx="3"/><text x="240" y="55">Root cause</text><text class="s" x="240" y="77">Waarom faalt het?</text></g>
      <g><rect class="n" x="420" y="20" width="160" height="80" rx="12"/><rect class="a" x="420" y="20" width="6" height="80" rx="3"/><text x="440" y="55">Corrigeren</text><text class="s" x="440" y="77">Alleen implementatie</text></g>
      <g><rect class="st" x="620" y="20" width="170" height="80" rx="12"/><text class="w" x="640" y="55">Opnieuw testen</text><text class="ws" x="640" y="77">Groen → rapport</text></g>
    </svg>
    <div class="flowm"><div><b>Tests uitvoeren</b>Objectieve meting</div><i>↓</i><div><b>Root cause</b>Waarom faalt het?</div><i>↓</i><div><b>Corrigeren</b>Alleen implementatie</div><i>↓</i><div class="k"><b>Opnieuw testen</b>Groen → rapport · rood → terug naar boven (max. 3×)</div></div>
  </div>
```

### Hub: coördinator boven, specialisten eronder

Gebruik voor orchestratie, rollen of teams (Lab 5). Extra CSS-klassen: `.tie` (verbindingslijn), `.gate` (ruit voor menselijke goedkeuring); mobiel `.flowm div.g`.

```html
<div class="flow" role="img" aria-label="De orchestrator delegeert naar Researcher, Planner, Developer en Reviewer. Tussen Planner en Developer keurt een mens het plan goed. Faalt de review, dan gaat het werk terug naar de Developer, maximaal drie keer. Het eindresultaat is een gevalideerde pull request.">
    <svg viewBox="0 0 800 300">
      <path class="tie" d="M400 80V112M95 112H705M95 112V140M275 112V140M515 112V140M705 112V140"/>
      <g><rect class="st" x="300" y="16" width="200" height="64" rx="12"/><text class="w" x="400" y="45" text-anchor="middle">Orchestrator</text><text class="ws" x="400" y="66" text-anchor="middle">coördineert · bewaakt state</text></g>
      <g><rect class="n" x="20" y="140" width="150" height="64" rx="12"/><rect class="a" x="20" y="140" width="6" height="64" rx="3"/><text x="38" y="168">Researcher</text><text class="s" x="38" y="189">analyseert</text></g>
      <g><rect class="n" x="200" y="140" width="150" height="64" rx="12"/><rect class="a" x="200" y="140" width="6" height="64" rx="3"/><text x="218" y="168">Planner</text><text class="s" x="218" y="189">maakt plan</text></g>
      <g><rect class="n" x="440" y="140" width="150" height="64" rx="12"/><rect class="a" x="440" y="140" width="6" height="64" rx="3"/><text x="458" y="168">Developer</text><text class="s" x="458" y="189">bouwt + test</text></g>
      <g><rect class="n" x="630" y="140" width="150" height="64" rx="12"/><rect class="a" x="630" y="140" width="6" height="64" rx="3"/><text x="648" y="168">Reviewer</text><text class="s" x="648" y="189">valideert</text></g>
      <path class="ln" d="M170 172H200M590 172H630"/>
      <path class="ln" d="M350 172H372M418 172H440"/>
      <g><path class="gate" d="M395 150L417 172L395 194L373 172Z"/><text class="s" x="395" y="222" text-anchor="middle">mens keurt goed</text></g>
      <path class="bk" d="M705 204V244H515V212"/><path class="hd" d="M509 214l6-10 6 10z"/>
      <rect x="548" y="234" width="124" height="22" rx="11" fill="var(--pan)"/><text class="s" x="610" y="250" text-anchor="middle">afgekeurd · max. 3×</text>
      <g><rect class="st" x="560" y="262" width="220" height="34" rx="10"/><text class="w" x="670" y="284" text-anchor="middle">Gevalideerde pull request</text></g>
      <path class="bk" d="M780 172H792V279H780"/>
    </svg>
    <div class="flowm"><div class="k"><b>Orchestrator</b>coördineert · bewaakt state</div><i>↓</i><div><b>Researcher</b>analyseert</div><i>↓</i><div><b>Planner</b>maakt plan</div><i>↓</i><div class="g"><b>Mens keurt goed</b>pas daarna wordt er gebouwd</div><i>↓</i><div><b>Developer</b>bouwt + test</div><i>↓</i><div><b>Reviewer</b>valideert · afgekeurd → terug naar Developer, max. 3×</div><i>↓</i><div class="k"><b>Gevalideerde pull request</b>klaar voor menselijke beoordeling</div></div>
  </div>
```

### Barrières: een actie die lagen moet passeren

Gebruik voor beveiligingslagen, controles of filters (Lab 6). `.soft` = zachte laag (gestippeld), `.bar` = harde laag.

```html
<div class="flow" role="img" aria-label="Een opdracht om naar main te pushen passeert drie lagen. Instructies sturen de agent, maar kunnen worden genegeerd. Een hook blokkeert de toolaanroep lokaal. Een GitHub-ruleset weigert de push op de server. Main blijft beschermd.">
    <svg viewBox="0 0 800 170">
      <path class="ln" d="M150 75H800"/>
      <g><rect class="n" x="10" y="35" width="140" height="80" rx="12"/><rect class="a" x="10" y="35" width="6" height="80" rx="3"/><text x="28" y="70">Agent</text><text class="s" x="28" y="92">"push naar main"</text></g>
      <g><rect class="soft" x="190" y="20" width="150" height="110" rx="12"/><text x="208" y="62">Instructies</text><text class="s" x="208" y="84">stuurt gedrag</text><text class="s" x="208" y="104">is te omzeilen</text></g>
      <g><rect class="bar" x="380" y="20" width="150" height="110" rx="12"/><text x="398" y="62">Hook</text><text class="s" x="398" y="84">blokkeert de tool</text><text class="s" x="398" y="104">lokaal, in de runtime</text></g>
      <g><rect class="bar" x="570" y="20" width="150" height="110" rx="12"/><text x="588" y="62">Ruleset</text><text class="s" x="588" y="84">weigert de push</text><text class="s" x="588" y="104">op GitHub zelf</text></g>
      <g><rect class="st" x="740" y="45" width="56" height="60" rx="10"/><text class="w" x="768" y="80" text-anchor="middle">main</text></g>
      <text class="s" x="265" y="158" text-anchor="middle">guide</text><text class="s" x="455" y="158" text-anchor="middle">enforce</text><text class="s" x="645" y="158" text-anchor="middle">enforce</text>
    </svg>
    <div class="flowm"><div><b>Agent</b>"push naar main"</div><i>↓</i><div><b>Instructies</b>stuurt gedrag, kan genegeerd worden</div><i>↓</i><div class="g"><b>Hook</b>blokkeert de toolaanroep lokaal</div><i>↓</i><div class="g"><b>Ruleset</b>GitHub weigert de push</div><i>↓</i><div class="k"><b>main</b>blijft beschermd</div></div>
  </div>
```

### Extra CSS per schematype

Het sjabloon bevat al `.n`, `.a`, `.st`, `.ln`, `.s`, `.bar`, `.soft`. Voeg voor de andere schema's deze regels toe aan de hero-`<style>`:

```css
.flow .w{fill:#fff}.flow .ws{fill:#fff;opacity:.85;font-weight:400;font-size:13px}
.flow .gap{stroke:var(--mut);stroke-width:1.5;stroke-dasharray:2 5;fill:none}
.flow .bk{stroke:var(--acc);stroke-width:2;fill:none}.flow .hd{fill:var(--acc)}
.flow .tie{stroke:var(--line);stroke-width:1.5;fill:none}
.flow .gate{fill:var(--pan);stroke:var(--acc);stroke-width:2}
@media(max-width:600px){.flowm div.k{background:var(--acc);color:#fff;border-color:var(--acc)}.flowm div.g{border:2px dashed var(--acc);background:var(--pan)}}
```

## Tekstonderdelen

### Codeblok met bestandsnaam en kopieerknop

```html
<div class="box"><div class="lbl"><span>pad/naar/bestand.ext</span><button class="cp" type="button">Kopieer</button></div><pre>inhoud (HTML-escaped: &lt; &gt; &amp;)</pre></div>
```

Laat de knop weg bij een codeblok dat alleen ter illustratie is, zoals een mappenstructuur of een voorbeelduitvoer.

### Prompt (lopende tekst, geen monospace)

```html
<div class="box prompt"><div class="lbl"><span>Prompt</span><button class="cp" type="button">Kopieer</button></div><pre>De prompt.</pre></div>
```

### Kanttekening

```html
<div class="note">Eén belangrijke waarschuwing, ontwerpkeuze of het waarom.</div>
```

Maximaal één of twee per stap.

### Checklist (Vooraf, Voorbereiding)

```html
<ul class="ok"><li>Wat klaar moet staan.</li></ul>
```

### Tabel die op mobiel stapelt

```html
<table class="stack">
  <thead><tr><th>Kolom</th><th>Kolom</th></tr></thead>
  <tbody><tr><td>…</td><td>…</td></tr></tbody>
</table>
```

Het script in de `<head>` zet automatisch de kolomkoppen als label bij elke cel. Lege cellen (voor een invultabel) worden op mobiel verborgen; gebruik invultabellen daarom vooral voor desktop.

### Resultaatlabels in een tabel

```html
<span class="res y">Geaccepteerd</span>  <span class="res n">Geweigerd</span>
```

### Voorbeelduitvoer (ingeklapt)

```html
<details><summary>Zo ziet een goed resultaat er ongeveer uit</summary>
  <p class="sample">Voorbeelduitvoer, verkort; die van jou wijkt af.</p>
  <p>…</p>
</details>
```

### Invultabel voor vergelijken of evalueren

```html
<table class="stack">
  <thead><tr><th>Vraag</th><th>Variant A</th><th>Variant B</th></tr></thead>
  <tbody><tr><td>Bestanden gewijzigd?</td><td>Nee</td><td></td></tr></tbody>
</table>
```

### Rondes die een laag tegelijk uitschakelen

```html
<table class="stack">
  <thead><tr><th>Ronde</th><th>Wat je doet</th><th>Wat je verwacht</th></tr></thead>
  <tbody><tr><td>A. Alles aan</td><td>…</td><td>…</td></tr></tbody>
</table>
```

### Handmatige route (als een functie niet beschikbaar is)

Een extra sectie met `<div class="num">H</div>` en een tabel Stap / Agent / Prompt. Sluit af met wat de cursist hierdoor merkt.

### Leermoment

```html
<section class="lesson">
  <h2>Leermoment</h2>
  <p>De kernzin.</p>
  <p class="small">Optioneel: één verduidelijkende zin.</p>
</section>
```

### Sectienummers

| Teken | Sectie |
|---|---|
| `i` | Eerst: waarom …? |
| `0` | Vooraf |
| `1`, `2`, … | Stappen |
| `M`, `H` | Extra uitleg, handmatige route |
| `?` | Problemen oplossen |
| `T` | Trainersnotities |
