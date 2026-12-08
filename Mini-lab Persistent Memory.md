Module 3 — Memory, State & Execution

# Mini-lab: geef je agent een persistent geheugen

10 minutenPersistenceStateContext engineering

**Doel:** laat een agent verder werken nadat een nieuwe chatsessie is gestart, zonder de oorspronkelijke chatgeschiedenis.

**Sessie 1**Onderzoek · schrijft state

*↓*

**State**execution.json · research.md

*↓*

**Sessie 2**Leest state · gaat verder

[Vooraf](#vooraf)[1 State-bestand](#stap-1)[2 Opslaan](#stap-2)[3 Nieuwe sessie](#stap-3)[4 Hervatten](#stap-4)[5 Controleer](#stap-5)[Memory of state](#memory-state)[Problemen](#problemen)[Trainer](#trainer)

0

## Vooraf

- VS Code met GitHub Copilot, de **Copilot**-harness geselecteerd, en de repository van de **Mijn Declaratie**-applicatie geopend.
- Je werkt met de standaard **Agent**: die heeft schrijfrechten. De Researcher uit Module 1 kan geen bestanden aanmaken en is hier dus niet geschikt.
- Een eigen branch en een schone werkmap:

Terminal

```
git switch -c lab-memory
git status
```

1

## Maak het state-bestand

Maak de map `state` en daarin het bestand `execution.json`:

state/execution.json

```
{
  "issueId": 1,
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
| `issueId` | Over welk werk deze state gaat. |
| `phase` | De fase waar de agent nu in zit. |
| `completed` | Afgeronde fasen. |
| `pending` | Fasen die nog moeten, in volgorde. De eerste is de volgende stap. |
| `artifacts` | Bestanden die de agent heeft gemaakt en die bij deze state horen. |
| `retryCount` | Hoe vaak een fase opnieuw is geprobeerd. Handig om eindeloze lussen te herkennen. |

2

## Laat de agent bevindingen en voortgang opslaan

Kies de standaard **Agent** in de Agent-keuzelijst. Heeft de agent in deze chat nog niet onderzocht hoe bijlagen toegevoegd kunnen worden? Vraag dat dan eerst kort, of plak de analyse van de Researcher uit Module 1 in de chat. Geef daarna de opdracht:

Prompt

```
Sla de onderzoeksresultaten op in state/research.md. Werk execution.json bij. Registreer welke stappen zijn afgerond en welke stap hierna uitgevoerd moet worden.
```

Open beide bestanden en controleer of ze kloppen.

Zo hoort execution.json er ongeveer uit te zien

Voorbeeld; de exacte inhoud kan bij jou afwijken.

state/execution.json

```
{
  "issueId": 1,
  "phase": "planning",
  "completed": ["research"],
  "pending": ["planning", "implementation", "testing", "review"],
  "artifacts": ["state/research.md"],
  "retryCount": 0
}
```

Is `research` nog niet naar `completed` verplaatst, of ontbreekt `state/research.md` in `artifacts`? Corrigeer het nu, met de hand of via de agent. Sessie 2 vertrouwt volledig op dit bestand.

3

## Open een volledig nieuwe chatsessie

1. Klik in de Chat-weergave op **New Chat** (het plusteken).
2. Controleer dat de chat leeg is: geen eerdere berichten en geen bijgevoegde bestanden.
3. Kies opnieuw de standaard **Agent**.

De agent weet nu niets meer van sessie 1. Het enige wat overblijft, staat in de map `state`.

4

## Laat de agent hervatten

Prompt

```
Lees state/execution.json en de bijbehorende artifacts. Bepaal waar het proces is gebleven en ga verder met de eerstvolgende openstaande taak.
```

Let op:

- Leest de agent eerst `execution.json` en daarna `research.md`?
- Kiest hij de juiste volgende fase (`planning`), en niet opnieuw onderzoek?
- Gebruikt hij de bevindingen uit `research.md`, of begint hij opnieuw te zoeken?

**Verwacht resultaat:** de agent kan verder zonder de volledige oorspronkelijke chatgeschiedenis.

5

## Controleer de nieuwe state

Vraag de agent om aan het eind van de fase de state bij te werken, als hij dat niet zelf deed. Bekijk daarna wat er veranderd is:

Terminal

```
git status
git diff -- state/
```

Je verwacht dat `planning` nu bij `completed` staat, dat er een nieuw artifact is (bijvoorbeeld een plan) en dat `implementation` de volgende stap is.

**Bespreek kort:** hoort de map `state` in git? Wat gebeurt er als twee collega's tegelijk aan hetzelfde issue werken?

M

## Memory of state?

|  | Memory | State |
| --- | --- | --- |
| Bevat | Kennis: conventies, beslissingen, bevindingen | Procesvoortgang: fase, afgerond, open, pogingen |
| Verandert | Langzaam, groeit aan | Bij elke stap |
| In dit lab | `state/research.md` | `state/execution.json` |
| Vorm | Vrije tekst, Markdown | Gestructureerd, bijvoorbeeld JSON |

## Leermoment

Memory bevat kennis; state bevat procesvoortgang. Een JSON-bestand is een eenvoudige vorm van externe persistentie: wat buiten de chat staat, overleeft de chat.

?

## Problemen oplossen

| Symptoom | Oplossing |
| --- | --- |
| Agent maakt geen bestanden aan | Je zit waarschijnlijk nog in de Researcher of in Ask. Kies de standaard Agent. |
| Agent begint in sessie 2 opnieuw met onderzoek | Staat `research` in `completed`? Is `phase` bijgewerkt? Corrigeer de state en probeer opnieuw. |
| Agent negeert `research.md` | Staat het bestand in `artifacts`? Noem het anders expliciet in je prompt. |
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
- Wie in Module 1 geen analyse heeft bewaard, moet in stap 2 eerst kort laten onderzoeken. Reken daar een minuut extra voor.
- De agent hoeft het schema niet uit zichzelf te volgen. Dat is een mooi bruggetje: leg de regels voor het bijwerken van de state vast in een custom agent of instructiebestand.

Verdieping voor snelle cursisten

- Laat een fase bewust mislukken en kijk of de agent `retryCount` ophoogt. Spreek een maximum af, bijvoorbeeld drie pogingen.
- Voeg een veld `nextAction` toe met een korte beschrijving van de volgende stap, en vergelijk of het hervatten daardoor beter gaat.