Module 2 — Tools & Environment

# Mini-lab: verbind je agent met Azure DevOps

10–15 minutenMCPToolsAgent SkillsAuthorization

**Doel:** laat een agent zelfstandig een User Story ophalen, analyseren en vertalen naar technische requirements en acceptatiecriteria.

**Azure DevOps**User Story

*↓*

**MCP-server**Tools

*↓*

**Copilot**Agent

*↓*

**Requirements**& Acceptance Criteria

[Vooraf](#vooraf)[1 User Story](#stap-1)[2 MCP-server](#stap-2)[3 Test](#stap-3)[4 Analyse](#stap-4)[5 Agent Skill](#stap-5)[6 Autorisatie](#stap-6)[Problemen](#problemen)[Trainer](#trainer)

0

## Vooraf

- VS Code met GitHub Copilot, aangemeld met je Copilot-licentie.
- Copilot Chat staat in **Agent**-modus (niet Ask of Edit). De Azure DevOps MCP-server werkt alleen in agent-modus.
- Je cursistaccount in de Skills4-IT-tenant (Microsoft Entra ID) heeft toegang tot organisatie `skills4-it-training` en project `Declaratiedesk`.
- Een lege map of je lab-repository geopend in VS Code.

1

## Maak een User Story in Azure DevOps

Ga naar `dev.azure.com/skills4-it-training` › project **Declaratiedesk** › **Boards › Work items › New work item › User Story**.

| Veld | Waarde |
| --- | --- |
| Work item type | User Story |
| Titel | \[jouw initialen\] Bijlagen toevoegen aan declaratie |
| Description | Als medewerker van Achmea wil ik een bonnetje toevoegen aan mijn declaratie, zodat mijn declaratie gecontroleerd kan worden. |

**Acceptance criteria** (in het veld Acceptance Criteria):

- PDF, JPG en PNG worden ondersteund.
- Maximale bestandsgrootte is 5 MB.
- Ongeldige bestanden worden geweigerd.
- De gebruiker ontvangt een duidelijke foutmelding.

Sla op en noteer het **work item-ID** (bijvoorbeeld `#142`). Dat heb je in stap 4 nodig. De initialen in de titel voorkomen dat je de story van een medecursist ophaalt.

2

## Configureer de Azure DevOps MCP-server

Maak in je workspace het bestand `.vscode/mcp.json` aan:

.vscode/mcp.json

```
{
  "servers": {
    "ado-remote-mcp": {
      "url": "https://mcp.dev.azure.com/skills4-it-training",
      "type": "http",
      "headers": {
        "X-MCP-Toolsets": "wit",
        "X-MCP-Readonly": "true"
      }
    }
  },
  "inputs": []
}
```

- `url` bevat alleen de organisatienaam, niet de volledige Azure DevOps-URL. In je eigen omgeving vervang je `skills4-it-training` door jouw organisatie.
- `X-MCP-Toolsets: wit` stelt alleen de work item-tools beschikbaar. Minder tools betekent een gerichtere agent.
- `X-MCP-Readonly: true` verbergt alle schrijf-tools. Die gebruik je in stap 6.

Microsoft adviseert de **remote** MCP-server boven de lokale: Azure DevOps host en update hem, en je hebt geen Node.js nodig. Voorwaarde is een organisatie die gekoppeld is aan Microsoft Entra ID; losse Microsoft-account-organisaties worden niet ondersteund.

3

## Test de verbinding

1. Open `mcp.json` en klik op **Start** boven de serverregel.
2. Meld je aan met je Microsoft Entra-cursistaccount wanneer VS Code daarom vraagt.
3. Voer in Copilot Chat (Agent-modus) uit:

Prompt

```
Toon alle Azure DevOps-projecten waartoe ik toegang heb.
```

Controleer daarna welke tools de agent heeft: klik in de titelbalk van de Chat-weergave op **Open Customizations** (of voer **Chat: Open Customizations** uit via het Command Palette) en open het tabblad **Tools**. Onder **Workspace** staat `ado-remote-mcp` (uit `.vscode/mcp.json`) met een schakelaar; klap de groep open om de losse tools te zien. Met de read-only work item-configuratie verwacht je deze zeven:

| Tool | Wat het doet |
| --- | --- |
| `core_list_projects` | Projecten in de organisatie tonen |
| `core_list_project_teams` | Teams in een project tonen |
| `wit_work_item` | Work item(s) lezen, met een `action` zoals `get`, `get_batch` of `my` |
| `wit_query` | Opgeslagen queries ophalen en uitvoeren |
| `wit_backlog` | Backlogniveaus en hun work items lezen |
| `search_workitem` | Volledige tekst doorzoeken in work items |
| `wit_work_item_attachment` | Een bijlage van een work item downloaden |

Geen enkele tool met `_write` in de naam? Klopt: die zijn verborgen door de read-only header. Zie je er meer dan zeven, controleer dan de headers in `mcp.json`.

4

## Laat de agent de story ophalen en analyseren

Vervang `142` door jouw work item-ID.

Prompt

```
Haal User Story 142 op uit Azure DevOps. Analyseer de story en de acceptance criteria en vertaal ze naar technische requirements voor een web-API en frontend. Benoem onduidelijkheden en ontbrekende randgevallen als open vragen.
```

Let op wat de agent doet:

- Welke tool roept hij aan, en met welke parameters? Klap de tool-aanroep in de chat open.
- Vraagt VS Code om bevestiging voordat de tool draait?
- Komt elke requirement terug op een acceptance criterium, of verzint de agent er iets bij?

5

## Maak er een herbruikbare Agent Skill van

Een prompt typ je elke keer opnieuw; een Agent Skill legt de werkwijze vast in je repository. Copilot laadt de skill zelf zodra je vraag past bij de beschrijving.

.github/skills/user-story-to-requirements/SKILL.md

```
---
name: user-story-to-requirements
description: Vertaalt een Azure DevOps User Story naar technische requirements en testbare acceptatiecriteria. Gebruik dit wanneer een gebruiker vraagt een user story of work item te analyseren, uit te werken of om te zetten naar requirements.
---

# User Story naar requirements

1. Haal het work item op met de Azure DevOps MCP-tools (wit_work_item, action get).
   Gebruik titel, beschrijving en het veld Acceptance Criteria.
2. Lever de uitkomst in deze vaste opbouw:
   - **Samenvatting**: één zin, in gewone taal.
   - **Functionele requirements**: genummerd FR-1, FR-2, ...
   - **Niet-functionele requirements**: NFR-1, ... (beveiliging, prestaties, toegankelijkheid).
   - **Acceptatiecriteria**: in Given / When / Then, één per scenario,
     inclusief de foutscenario's.
   - **Traceerbaarheid**: tabel met elk oorspronkelijk criterium en de FR/NFR die het dekt.
   - **Open vragen**: alles wat de story niet beslist.
3. Verzin geen eisen die niet uit de story volgen. Zet aannames bij Open vragen.
4. Schrijf in het Nederlands, tenzij de story in het Engels is.
```

Open een **nieuwe** chat en vraag alleen:

Prompt

```
Werk User Story 142 uit.
```

Controleer in de chat dat de skill is geladen en dat het resultaat de vaste opbouw volgt.

De mapnaam moet gelijk zijn aan `name` in de frontmatter. Verschijnt de skill niet, controleer dan in oudere VS Code-versies de instelling `chat.useAgentSkills`.

Zo ziet een goed resultaat er ongeveer uit

Voorbeelduitvoer, verkort; die van jou wijkt af.

**FR-1** De gebruiker kan bij een declaratie één of meer bijlagen uploaden.\
**FR-2** Het systeem accepteert alleen PDF, JPG en PNG, gecontroleerd op bestandsinhoud (MIME-type), niet alleen op extensie.\
**FR-3** Bestanden groter dan 5 MB worden geweigerd, zowel in de frontend als in de API.\
**NFR-1** Uploads worden op malware gescand voordat ze opgeslagen worden.

**Given** een declaratie in concept **When** de gebruiker een PNG van 6 MB uploadt **Then** wordt het bestand geweigerd en ziet de gebruiker “Dit bestand is groter dan 5 MB.”

**Open vragen:** hoeveel bijlagen per declaratie? Mag een bijlage na indienen nog vervangen worden? Telt 5 MB per bestand of per declaratie?

6

## Autorisatie: wie mag wat?

Vraag de agent om iets terug te schrijven:

Prompt

```
Voeg de open vragen als comment toe aan User Story 142.
```

Dat lukt niet: de schrijf-tools zijn niet beschikbaar. Haal nu `"X-MCP-Readonly": "true"` weg uit `mcp.json`, herstart de server en probeer opnieuw. VS Code vraagt nu om bevestiging voordat `wit_work_item_comment_write` draait.

Drie lagen bepalen samen wat de agent kan:

| Laag | Wat het regelt | Waar |
| --- | --- | --- |
| Jouw Azure DevOps-rechten | De agent handelt namens jou (delegated). Wat jij niet mag, mag de agent ook niet. | Project- en organisatie-instellingen |
| OAuth-scopes | Welke soorten acties de client mag, zoals `wit.read` of `wit.write`. | Microsoft Entra ID |
| Tool-headers | Welke tools zichtbaar zijn voor de agent. Ze verlenen geen extra rechten. | `mcp.json` |

**Bespreek kort:** welke instelling zou jij in je eigen team als standaard kiezen, en wie in jullie organisatie beheert de Entra-kant?

?

## Problemen oplossen

| Symptoom | Oplossing |
| --- | --- |
| Server not found | Controleer de URL: `https://mcp.dev.azure.com/<organisatie>`, alleen de naam, en `"type": "http"`. |
| Aanmelden mislukt | Meld je aan met je cursistaccount, niet met een privé- of klantaccount. Controleer of je lid bent van de organisatie. |
| Verbinding geweigerd | Bedrijfsnetwerk, proxy of VPN blokkeert `mcp.dev.azure.com`. Probeer zonder VPN of via een hotspot. |
| Wel verbinding, geen data | Je hebt geen toegang tot het project, of het ID klopt niet. |
| Agent gebruikt de tools niet | Staat Chat in Agent-modus? Staan de tools aan onder **Open Customizations › Tools**? Je kunt een tool ook direct noemen met `#` in de chatinvoer. |
| Tools ontbreken | Controleer de headers. `X-MCP-Toolsets` en `X-MCP-Tools` niet combineren. |

T

## Trainersnotities

Voorbereiding (dag vooraf)

- Cursistaccounts (`cursist01`–`cursist15@skills4-it.nl`) staan in `skills4-it-training` met toegangsniveau **Stakeholder** (gratis) en zijn lid van **Contributors** in project **Declaratiedesk**. Dat volstaat: Stakeholders in Contributors kunnen work items aanmaken, wijzigen en van comments voorzien (stap 1 en 6). Basic is alleen nodig voor Azure Repos en kost geld boven 5 gebruikers.
- Zelf één keer de remote server aanroepen met een cursistaccount, zodat de enterprise-app **Azure DevOps MCP** in de tenant verschijnt en de consent geregeld is. Zoek hem anders in Entra › Enterprise applications op ID `2a72489c-aab2-4b65-b93a-a91edccf33b8`.
- Netwerk op de leslocatie testen: uitgaand HTTPS naar `mcp.dev.azure.com`.
- Eigen voorbeeld-story klaarzetten als terugvaloptie voor wie stap 1 niet afrondt.

Tijdsindeling (15 minuten)

| Stap | Minuten |
| --- | --- |
| 1 User Story | 3 |
| 2–3 Configuratie en test | 4 |
| 4 Analyse | 3 |
| 5 Agent Skill | 3 |
| 6 Autorisatie en bespreking | 2 |

Bij 10 minuten: stap 5 als demo doen, stap 6 alleen bespreken.

Bekende valkuilen

- Claude Desktop, Codex en (zonder eigen app-registratie) Cursor en Claude Code kunnen niet met de remote server aanmelden; daarvoor is de lokale server nodig. In VS Code met Copilot werkt het direct.
- Cursisten die in Ask-modus blijven, krijgen een antwoord zonder tool-aanroep.
- Oudere VS Code-versies en de verouderde Local-harness tonen de tools nog via de knop **Configure Tools** in de chatbalk; in de huidige versie staan ze onder **Open Customizations › Tools**.
- Met de organisatie weggelaten uit de URL moet elke prompt de organisatienaam noemen.