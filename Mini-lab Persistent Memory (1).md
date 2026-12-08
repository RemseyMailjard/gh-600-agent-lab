Module 3 — Memory, State & Execution

# Mini-lab: geef je agent een persistent geheugen

10 minutenPersistenceStateContext engineering

**Doel:** laat een agent verder werken nadat een nieuwe chatsessie is gestart, zonder de oorspronkelijke chatgeschiedenis. Je bouwt door op **Lab 2**: dezelfde User Story, dezelfde MCP-server en dezelfde Agent Skill.

**Sessie 1**Story via MCP · schrijft state

*↓*

**State**execution.json · requirements.md

*↓*

**Sessie 2**Leest state · gaat plannen

[Vooraf](#vooraf)[1 State-bestand](#stap-1)[2 Opslaan](#stap-2)[3 Nieuwe sessie](#stap-3)[4 Hervatten](#stap-4)[5 Controleer](#stap-5)[Memory of state](#memory-state)[Problemen](#problemen)[Trainer](#trainer)

0

## Vooraf

- Je hebt **Lab 2** afgerond en werkt in dezelfde workspace. Daar staan al `.vscode/mcp.json` (server `ado-remote-mcp`) en `.github/skills/user-story-to-requirements/SKILL.md`.
- Je hebt het **work item-ID** van je User Story "Bijlagen toevoegen aan declaratie" bij de hand (bijvoorbeeld `142`).
- Je werkt met de standaard **Agent**: die kan lokale bestanden schrijven. De Researcher uit Module 1 kan dat niet. De MCP-server mag read-only blijven: de agent leest alleen uit Azure DevOps.
- Controleer onder **Open Customizations › Tools** dat `ado-remote-mcp` aan staat.
- Een eigen branch en een schone werkmap:

Terminal

```
git switch -c lab-memory
git status
```

1

## Maak het state-bestand

Maak de map `state` en daarin het bestand `execution.json`. Vervang `142` door het ID van jouw User Story uit Lab 2.

state/execution.json

```
{
  "issueId": 142,
  "source": "azure-devops",
  "phase": "research",
  "completed": [],
  "pending": [
    "research",
    "planning",
    "implementation",
    "testing",
    "review"
  ],
  "artifacts": [],
  "retryCount": 0
}
```

| Veld | Betekenis |
| --- | --- |
| `issueId` | Het ID van de User Story in Azure DevOps: de koppeling met Lab 2. |
| `source` | Waar het oorspronkelijke werk staat. De story blijft in Azure DevOps de bron van waarheid. |
| `phase` | De fase waar de agent nu in zit. |
| `completed` | Afgeronde fasen. |
| `pending` | Fasen die nog moeten, in volgorde. De eerste is de volgende stap. |
| `artifacts` | Bestanden die de agent heeft gemaakt en die bij deze state horen. |
| `retryCount` | Hoe vaak een fase opnieuw is geprobeerd. Handig om eindeloze lussen te herkennen. |

2

## Laat de agent bevindingen en voortgang opslaan

Kies de standaard **Agent** in de Agent-keuzelijst. In de onderzoeksfase haalt de agent de story op via de MCP-server en werkt hem uit met de skill uit Lab 2. Vervang `142` door jouw ID.

Prompt

```
Lees state/execution.json. Haal User Story 142 op uit Azure DevOps en werk hem uit tot requirements en acceptatiecriteria. Sla de onderzoeksresultaten op in state/requirements.md. Werk execution.json bij. Registreer welke stappen zijn afgerond en welke stap hierna uitgevoerd moet worden.
```

Kijk mee: roept de agent `wit_work_item` aan, en laadt hij de skill `user-story-to-requirements`? Open daarna beide bestanden en controleer of ze kloppen.

Zo hoort execution.json er ongeveer uit te zien

Voorbeeld; de exacte inhoud kan bij jou afwijken.

state/execution.json

```
{
  "issueId": 142,
  "source": "azure-devops",
  "phase": "planning",
  "completed": ["research"],
  "pending": ["planning", "implementation", "testing", "review"],
  "artifacts": ["state/requirements.md"],
  "retryCount": 0
}
```

Is `research` nog niet naar `completed` verplaatst, of ontbreekt `state/requirements.md` in `artifacts`? Corrigeer het nu, met de hand of via de agent. Sessie 2 vertrouwt volledig op dit bestand.

3

## Open een volledig nieuwe chatsessie

1. Klik in de Chat-weergave op **New Chat** (het plusteken).
2. Controleer dat de chat leeg is: geen eerdere berichten en geen bijgevoegde bestanden.
3. Kies opnieuw de standaard **Agent**.

De agent weet nu niets meer van sessie 1, ook niet welke User Story het was. Het enige wat overblijft, staat in de map `state`.

4

## Laat de agent hervatten

Prompt

```
Lees state/execution.json en de bijbehorende artifacts. Bepaal waar het proces is gebleven en ga verder met de eerstvolgende openstaande taak.
```

Let op:

- Leest de agent eerst `execution.json` en daarna `requirements.md`?
- Kiest hij de juiste volgende fase (`planning`), en niet opnieuw onderzoek?
- Bouwt het plan voort op de FR's en acceptatiecriteria uit `requirements.md`?
- Haalt hij de story opnieuw op via MCP? Dat mag als controle, maar is niet nodig: de requirements staan al in de state.

**Verwacht resultaat:** de agent kan verder zonder de volledige oorspronkelijke chatgeschiedenis.

5

## Controleer de nieuwe state

Vraag de agent om aan het eind van de fase de state bij te werken, als hij dat niet zelf deed. Bekijk daarna wat er veranderd is:

Terminal

```
git status
git diff -- state/
```

Je verwacht dat `planning` nu bij `completed` staat, dat er een nieuw artifact is (bijvoorbeeld `state/plan.md`) en dat `implementation` de volgende stap is.

**Bespreek kort:** hoort de map `state` in git? Wat gebeurt er als twee collega's tegelijk aan hetzelfde issue werken? En zou je de voortgang ook als comment op de User Story willen zetten? Denk terug aan stap 6 van Lab 2: daarvoor moet de read-only header eraf.

M

## Memory of state?

|  | Memory | State |
| --- | --- | --- |
| Bevat | Kennis: conventies, beslissingen, bevindingen | Procesvoortgang: fase, afgerond, open, pogingen |
| Verandert | Langzaam, groeit aan | Bij elke stap |
| In dit lab | `state/requirements.md` | `state/execution.json` |
| Bron van waarheid | De User Story in Azure DevOps. Memory en state zijn afgeleid werk. |  |
| Vorm | Vrije tekst, Markdown | Gestructureerd, bijvoorbeeld JSON |

## Leermoment

Memory bevat kennis; state bevat procesvoortgang. Een JSON-bestand is een eenvoudige vorm van externe persistentie: wat buiten de chat staat, overleeft de chat.

?

## Problemen oplossen

| Symptoom | Oplossing |
| --- | --- |
| Agent maakt geen bestanden aan | Je zit waarschijnlijk nog in de Researcher of in Ask. Kies de standaard Agent. |
| Agent begint in sessie 2 opnieuw met onderzoek | Staat `research` in `completed`? Is `phase` bijgewerkt? Corrigeer de state en probeer opnieuw. |
| Agent kan de story niet ophalen | Staat `ado-remote-mcp` aan en ben je aangemeld? Zie Problemen oplossen in Lab 2. |
| Agent negeert `requirements.md` | Staat het bestand in `artifacts`? Noem het anders expliciet in je prompt. |
| JSON is kapot na een update | VS Code markeert de fout. Laat de agent het bestand valideren, of herstel het met `git restore state/execution.json`. |
| Agent herschrijft de hele structuur | Vraag om alleen de bestaande velden bij te werken en geen velden toe te voegen of te verwijderen. |

T

## Trainersnotities

Tijdsindeling (10 minuten)

| Stap | Minuten |
| --- | --- |
| 1 State-bestand | 1 |
| 2 Opslaan en controleren | 3 |
| 3–4 Nieuwe sessie en hervatten | 4 |
| 5 Controle en bespreking | 2 |

Bekende valkuilen

- Cursisten die in stap 3 dezelfde chat blijven gebruiken, zien geen verschil. Laat ze echt een nieuwe chat openen.
- Wie Lab 2 niet heeft afgerond, mist de MCP-config of de skill. Laat die cursisten ze uit Lab 2 kopiëren, of het ID van jouw voorbeeld-story gebruiken.
- De agent hoeft het schema niet uit zichzelf te volgen. Dat is een mooi bruggetje: leg de regels voor het bijwerken van de state vast in een custom agent of instructiebestand.

Verdieping voor snelle cursisten

- Laat een fase bewust mislukken en kijk of de agent `retryCount` ophoogt. Spreek een maximum af, bijvoorbeeld drie pogingen.
- Voeg een veld `nextAction` toe met een korte beschrijving van de volgende stap, en vergelijk of het hervatten daardoor beter gaat.