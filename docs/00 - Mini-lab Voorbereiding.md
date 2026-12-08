Module 0 — Voorbereiding (optioneel)

# Mini-lab 0: je eigen repo klaarzetten

± 30 minutengithub.comVS Codeterminal

**Doel:** maak een eigen oefenrepo met de app, oefenissues en een duopartner, en controleer dat Copilot in VS Code, in de terminal en op GitHub werkt.

Voer dit lab uit bij een begeleide groepsstart. Sla het over wanneer iedereen al over een ingestelde eigen repo en werkende Copilot-omgeving beschikt.

## Vooraf

- Een e-mailadres waarop je de Skills4-IT-uitnodiging kunt ontvangen.
- VS Code, Git, Node.js en de GitHub Copilot-extensie.
- Toegang tot de juiste GitHub-organisatie.
- De template-repository `RemseyMailjard/gh-600-agent-lab`.

## 1. Maak of controleer je account

- Meld je aan op GitHub met het account dat voor de training is uitgenodigd.
- Accepteer de organisatiuitnodiging voor Skills4-IT.
- Controleer dat GitHub Copilot voor jouw account actief is.

## 2. Maak je eigen repo van de template

1. Open `https://github.com/RemseyMailjard/gh-600-agent-lab`.
2. Kies **Use this template > Create a new repository**.
3. Selecteer als owner **Skills4-IT** en gebruik `gh-600-agent-lab-NN`, waarbij `NN` jouw nummer is.
4. Kies **Public**.
5. Zet **Include all branches** aan, zodat ook de referentiebranch `oplossing` beschikbaar komt.
6. Maak de repository aan.

Clone daarna jouw repo:

```bash
git clone https://github.com/Skills4-IT/gh-600-agent-lab-NN.git
cd gh-600-agent-lab-NN
npm install
npm test
```

Als de branch `oplossing` ontbreekt, voeg je de template als remote toe:

```bash
git remote add template https://github.com/RemseyMailjard/gh-600-agent-lab.git
git fetch template
```

Gebruik daarna `template/oplossing` waar een lab `origin/oplossing` noemt.

## 3. Maak de oefenissues aan

Issues gaan niet automatisch mee bij **Use this template**. Voer in jouw eigen repository de workflow **Oefenissues aanmaken** uit, of gebruik het door de trainer aangeleverde issueformulier.

Controleer dat de vier oefenissues aanwezig zijn en dat de bijlagenopdracht de beschikking heeft over dezelfde acceptatiecriteria als in Lab 2.

## 4. Controleer Copilot op drie plekken

Controleer:

1. **VS Code:** Copilot Chat opent en de Agent-modus is beschikbaar.
2. **Terminal:** Git en Node.js werken en de app-tests starten.
3. **github.com:** Copilot is beschikbaar voor jouw trainingsaccount.

Voer een korte, onschuldige controleprompt uit en keer daarna terug naar een schone werkmap:

```bash
git status
```

## 5. Kies een duopartner

- Kies iemand met wie je tussentijds kunt vergelijken.
- Voeg je duopartner waar nodig toe als collaborator aan de oefenrepo.
- Spreek af dat ieder de eigen implementatie doet en dat alleen resultaten en redeneringen worden vergeleken.

## Klaar?

Je bent klaar voor Lab 1 wanneer:

- jouw eigen repository lokaal geopend is;
- `npm test` succesvol start;
- de vier oefenissues zichtbaar zijn;
- de branch `oplossing` of `template/oplossing` beschikbaar is;
- Copilot werkt in VS Code;
- de werkmap geen vooraf ingevulde `state/`-resultaten bevat.

## Problemen oplossen

| Symptoom | Oplossing |
| --- | --- |
| Branch `oplossing` ontbreekt | Maak de repo opnieuw met **Include all branches**, of voeg de template-remote toe. |
| Issues ontbreken | Voer de issue-workflow uit in de eigen repo. |
| Copilot ontbreekt in VS Code | Controleer login, organisatiebeleid, licentie en de actieve extensie. |
| `npm test` kan niet starten | Controleer Node.js en voer `npm install` opnieuw uit. |
| Pushrechten ontbreken | Controleer de repository-owner en je membership/collaboratorrechten. |

