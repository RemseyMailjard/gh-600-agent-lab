# Uitwerking lab 0 · Je eigen repo klaarzetten

> **Online:** [Lab 0 · Voorbereiding](https://www.skills4-it.nl/online-leeromgeving/gh-600-lab/lab-0.html) · **Examendomein:** geen (voorbereiding) · **Duur:** ± 30 minuten
> **Referentie:** [`oefenissues.yml`](../referentie/gh-600-agent-lab/.github/workflows/oefenissues.yml) · [`docs/user-stories/`](../referentie/gh-600-agent-lab/docs/user-stories/) · [`package.json`](../referentie/gh-600-agent-lab/package.json)

## In het kort
Na lab 0 heb je een GitHub-account in de organisatie Skills4-IT met een Copilot Business-licentie, een eigen repo `gh-600-agent-lab-NN` met de branches `main` en `oplossing`, 16 groene tests, vier oefenissues en een duopartner met schrijfrechten. De kern is dat alles op dat ene trainingsaccount draait: een werkaccount dat ergens nog ingelogd is (browser, git, VS Code, CLI) is de meest voorkomende oorzaak van problemen later in de week.

| Opdracht | Wat je oplevert | Referentie | Klaar als |
|---|---|---|---|
| 1 · GitHub-account | Account `cursistNN-<voornaam>`, lid van Skills4-IT | – | github.com/settings/copilot toont Copilot via Skills4-IT |
| 2 · Repo van de template | `Skills4-IT/gh-600-agent-lab-NN`, publiek, alle branches, lokaal gekloond | `origin/oplossing` | `npm test` geeft 16 pass, `git branch -r` toont `origin/oplossing` |
| 3 · Oefenissues | Vier issues met labels | [`oefenissues.yml`](../referentie/gh-600-agent-lab/.github/workflows/oefenissues.yml) | BUG-101, US-102, US-103 en INC-2291 staan onder Issues |
| 4 · Copilot op drie plekken | Login in VS Code, Copilot CLI en github.com | – | Agent mode antwoordt, CLI start, Copilot staat bij Assignees |
| 5 · Duopartner | Partner als collaborator met rol Write | – | Partner staat onder Collaborators met Write |

## Opdracht 1 · Maak je GitHub-account met je Skills4-IT-adres
**Gevraagd.** Maak in een privévenster een GitHub-account op je adres `cursistNN@skills4-it.nl`, accepteer de uitnodiging voor de organisatie Skills4-IT en controleer dat je Copilot via die organisatie hebt.

**Uitwerking.** Gebruik het nummer en de Tijdelijke toegangspas die de trainer je geeft (de tabel staat op de labpagina; neem toegangspassen nooit over in notities of chats).

| Stap | Wat je moet zien als het goed is | Als het misgaat |
|---|---|---|
| Privévenster openen | Een leeg venster zonder ingelogde accounts | Zie je je werk-e-mail of werk-GitHub al ingelogd, dan zit je in een gewoon venster. Sluit het en open InPrivate of incognito. |
| Outlook: inloggen met `cursistNN@skills4-it.nl` | Microsoft vraagt om de Tijdelijke toegangspas, daarna "Add your phone number" | Toegangspas geweigerd of verlopen: vraag de trainer om een nieuwe. Bij "Add your phone number": vul niets in en klik **Skip setup**. Komt de vraag terug, weer **Skip setup**. |
| github.com/signup | Gebruikersnaam `cursistNN-<voornaam>`, bijvoorbeeld `cursist07-marco` | Gebruikersnaam bezet: voeg je achternaamletter toe, maar houd `cursistNN-` vooraan, zodat je duopartner en trainer je kunnen vinden. |
| Verificatiecode | Mail van GitHub met code in je Skills4-IT-mailbox | Geen mail: kijk bij **Other** in plaats van **Focused**. |
| Uitnodiging accepteren | Mail "[GitHub] @Skills4-IT-legacy has invited you to join the @Skills4-IT organization", knop **Join @Skills4-IT**, daarna op GitHub nog eens **Join Skills4-IT** | Geen mail: ga naar `github.com/orgs/Skills4-IT/invitation`. Staat daar geen uitnodiging, controleer dan rechtsboven je avatar (ben je met `cursistNN-…` ingelogd?) en meld het anders aan de trainer. |
| github.com/settings/copilot | Copilot via de organisatie Skills4-IT (Copilot Business) | Staat er Copilot Free: wacht een paar minuten en vernieuw. Na 10 minuten nog Free: de trainer moet je licentie activeren. |

Wil je het account na de training houden: voeg deze week onder **Settings › Emails** een privéadres toe en maak dat primair. Je Skills4-IT-mailbox en de Copilot-licentie vervallen na de training.

**Zo controleer je het.**
- Rechtsboven op github.com staat de avatar van `cursistNN-…`, niet die van je werkaccount.
- Bij het aanmaken van een repo (opdracht 2) kun je Skills4-IT als owner kiezen. Dat lukt alleen als je lid bent.
- `github.com/settings/copilot` noemt Skills4-IT als bron van je licentie.

**Veelgemaakte fouten.**
- De uitnodiging openen in een venster waar het werkaccount is ingelogd. Dan accepteer je met het verkeerde account, of GitHub zegt dat de uitnodiging niet voor jou is.
- Een telefoonnummer of Authenticator instellen omdat Microsoft erom vraagt. Dat is deze week niet nodig: klik **Skip setup**.
- Doorwerken terwijl er nog Copilot Free staat. De labs gaan uit van de licentie via Skills4-IT; meld het na 10 minuten aan de trainer.

## Opdracht 2 · Maak je eigen repo van de template
**Gevraagd.** Maak van `RemseyMailjard/gh-600-agent-lab` een eigen repo in de organisatie Skills4-IT, mét alle branches, clone hem en laat zien dat de tests groen zijn.

**Uitwerking.**
1. **Use this template › Create a new repository**.
2. Owner **Skills4-IT**, naam `gh-600-agent-lab-NN`, **Public**, en vink **Include all branches** aan.
3. Clone en test:

```bash
git clone https://github.com/Skills4-IT/gh-600-agent-lab-NN.git
cd gh-600-agent-lab-NN
npm test
```

Je hoeft geen `npm install` te doen: `package.json` heeft geen dependencies, alleen de scripts `test` (`node --test`), `lint` en `check` (`npm run lint && npm test`) en `engines.node >=22`.

*Uitgevoerd* (branch `main` van de startrepo, Node v22.20.0, staart van de uitvoer):

```text
1..16
# tests 16
# suites 0
# pass 16
# fail 0
# cancelled 0
# skipped 0
# todo 0
```

De 16 tests zijn verdeeld over `test/vergoeding.test.js` (8), `test/declaraties.test.js` (5) en `test/server.test.js` (3). Ook `npm run lint` slaagt op `main` (*uitgevoerd*: `Lint: geen problemen gevonden.`).

*Verwacht resultaat* van `git branch -r` als je **Include all branches** hebt aangevinkt:

```text
  origin/HEAD -> origin/main
  origin/main
  origin/oplossing
```

**Problemen oplossen.**

| Symptoom | Oorzaak | Oplossing |
|---|---|---|
| `origin/oplossing` ontbreekt | **Include all branches** stond uit (dat is de standaard) | `git remote add template https://github.com/RemseyMailjard/gh-600-agent-lab.git` en `git fetch template`. Lees daarna in alle labs `template/oplossing` waar `origin/oplossing` staat. |
| `git push` geeft 403 of Permission denied | Git Credential Manager gebruikt nog je werkaccount | `git credential-manager github list`, dan `git credential-manager github logout <werkaccount>`, en opnieuw pushen; log in via de browser met `cursistNN-…`. |
| `npm test` meldt een syntaxfout of onbekende optie | Node ouder dan 22 | `node --version`; installeer Node 22 of hoger. De repo heeft een `.nvmrc` met `22`. |
| Owner Skills4-IT is niet te kiezen | Je bent nog geen lid van de organisatie | Eerst opdracht 1 afmaken (uitnodiging accepteren). |

**Zo controleer je het.**
- Op github.com staat `Skills4-IT/gh-600-agent-lab-NN` met het label Public en "generated from RemseyMailjard/gh-600-agent-lab".
- De branchkeuzelijst toont `main` en `oplossing`.
- `git show origin/oplossing:.github/copilot-instructions.md` toont een bestand. Dit commando gebruik je vanaf lab 2 steeds.

**Veelgemaakte fouten.**
- De repo onder je eigen account aanmaken in plaats van onder Skills4-IT. Dan gelden de instellingen van de organisatie niet voor die repo, wijken je stappen af van de labs en moet je je duopartner apart uitnodigen. (De README van de startrepo zegt nog "publiek of privé, onder je eigen account"; volg in deze training de labpagina.)
- De bewust aanwezige fouten in de code nu al repareren. Ze zijn het werk voor je agents in lab 1 tot en met 7.
- Forken in plaats van **Use this template**. Een fork deelt de geschiedenis met het origineel en pull requests gaan dan makkelijk naar de verkeerde repo.

## Opdracht 3 · Maak de oefenissues aan
**Gevraagd.** Start de workflow **Oefenissues aanmaken**, zodat je vier issues krijgt waarmee de labs beginnen.

**Uitwerking.** Issues gaan niet mee met een template. De workflow [`.github/workflows/oefenissues.yml`](../referentie/gh-600-agent-lab/.github/workflows/oefenissues.yml) maakt ze aan uit de bestanden in `docs/user-stories/`. Zo werkt hij:

- Trigger: alleen `workflow_dispatch` (handmatig).
- Rechten: `contents: read` en `issues: write`. Meer heeft de job niet nodig.
- Eerst maakt hij de labels `bug`, `user-story`, `security` en `incident` aan met `gh label create --force` (bestaat een label al, dan wordt het bijgewerkt).
- Daarna leest hij per bestand de regels `titel:` en `labels:` uit de frontmatter, en gebruikt alles na de tweede `---` als tekst van het issue.
- Bestaat er al een issue met precies die titel (open of gesloten), dan schrijft hij `Bestaat al: <titel>` en slaat hij het over. Je kunt de workflow dus veilig opnieuw starten.

De bestanden worden in alfabetische volgorde verwerkt. In een nieuwe repo krijg je daardoor:

| Bronbestand | Titel van het issue | Label(s) | Nummer in een lege repo |
|---|---|---|---|
| `US-101-kilometervergoeding.md` | BUG-101: medewerker krijgt te weinig kilometervergoeding | `bug` | #1 |
| `US-102-goedkeuringsniveau.md` | US-102: goedkeuringsniveau op basis van het bedrag | `user-story` | #2 |
| `US-103-declaraties-privacy.md` | US-103: dubbele declaraties weigeren en geen IBAN in logs | `user-story`, `security` | #3 |
| `US-104-incident-bedrag.md` | INC-2291: declaratie van €1.234,50 uitbetaald als €1,23 | `incident` | #4 |

De referentie-uitwerking gaat uit van deze nummers (plannen heten `2-plan.md` en `3-plan.md`). Heb je eerder al een issue of PR in je repo gemaakt, dan schuiven de nummers op. Dat is geen fout; gebruik in de labs dan je eigen nummers.

Stappen:
1. **Actions**. Zie je de melding over workflows in een gekopieerde repo, kies **I understand my workflows, go ahead and enable them**.
2. Links **Oefenissues aanmaken › Run workflow › Run workflow**.
3. Na ongeveer 20 seconden staan de vier issues onder **Issues**.

*Verwacht resultaat* in de log van de stap "Labels en issues aanmaken": vier regels `Aangemaakt: <titel>`. Bij een tweede run vier regels `Bestaat al: <titel>`.

**Problemen oplossen.**

| Symptoom | Oplossing |
|---|---|
| **Oefenissues aanmaken** staat niet links in Actions | Workflows zijn nog niet ingeschakeld: klik eerst op de knop uit stap 1. |
| Er is geen tabblad **Issues** | Zet Issues aan onder **Settings › General › Features**. |
| De run is rood | Open de stap "Labels en issues aanmaken" en lees de foutregel. Meld die aan de trainer; start de workflow niet in een lus opnieuw. |
| Je ziet maar een deel van de issues | Start de workflow opnieuw. Bestaande issues worden overgeslagen, ontbrekende worden aangemaakt. |

**Zo controleer je het.**
- Onder **Issues** staan vier open issues met de labels uit de tabel.
- Onder **Issues › Labels** staan `bug`, `user-story`, `security` en `incident`. Een label `agent-taak` staat er nog niet; dat heb je in lab 1 nodig (zie de uitwerking van lab 1, opdracht 2).

**Veelgemaakte fouten.**
- De issues met de hand overtypen. Dan wijken titels en tekst af van de referentie en werkt de controle op "bestaat al" niet meer.
- Een issue sluiten of hernoemen "om op te ruimen". BUG-101 heb je in lab 1 nodig, US-102 in lab 3, US-103 en INC-2291 in lab 7.

## Opdracht 4 · Controleer of Copilot op drie plekken klaarstaat
**Gevraagd.** Log in VS Code, in Copilot CLI en op github.com in met je trainingsaccount en controleer per plek dat Copilot werkt. Wijs nog niets toe.

**Uitwerking.**

**VS Code.** Klik linksonder op het accounticoon. Staat daar je werkaccount bij GitHub, log dat uit en log in met `cursistNN-…`. Open Copilot Chat, kies **Agent** en vraag: "Welke tests zijn er in deze repo?"

*Verwacht resultaat* (een goed antwoord, de formulering verschilt): drie testbestanden met `node:test`, samen 16 tests:
- `test/vergoeding.test.js`: kilometers (0 en 200 km), bedragen inlezen, maximum per categorie, ongeldige invoer;
- `test/declaraties.test.js`: indienen met en zonder bon, ophalen, ongeldig personeelsnummer, te korte omschrijving;
- `test/server.test.js`: `GET /health`, ongeldige invoer op `POST /vergoeding` geeft 400, onbekende route geeft 404;
- draaien met `npm test`, of `npm run check` voor lint plus tests.

Noemt Copilot andere bestanden of verzint hij een testframework zoals Jest, dan heeft hij de repo niet gelezen. Controleer of je de goede map open hebt en of je in de modus Agent zit.

**Terminal.**

```bash
npm install -g @github/copilot
copilot
```

Typ in de CLI `/login` en log in met `cursistNN-…`. Sluit af met `/exit` of twee keer Ctrl+C. Op macOS of Linux controleer je ook `jq --version` (nodig voor de hooks in lab 6; installeren met `brew install jq` of `sudo apt install jq`). Op Windows is jq niet nodig.

*Verwacht resultaat:* de CLI start in de repomap, en na `/login` werkt een eenvoudige vraag zoals "Welke scripts staan er in package.json?" (antwoord: `start`, `test`, `lint`, `check`).

**github.com.** Open BUG-101 en klik bij **Assignees**. *Verwacht resultaat:* **Copilot** staat in de lijst. Klik hem niet aan: de cloud agent krijgt pas in lab 2 de instructies, agents en setup steps die hij nodig heeft.

**Problemen oplossen.**

| Plek | Symptoom | Oplossing |
|---|---|---|
| VS Code | Copilot Chat zegt dat je geen toegang hebt | Je bent met het werkaccount ingelogd, of je licentie is nog Free. Uitloggen, inloggen met `cursistNN-…`, en `github.com/settings/copilot` controleren. |
| VS Code | Geen modus **Agent** in de keuzelijst | Werk de extensie GitHub Copilot Chat en VS Code bij en herstart. |
| Terminal | `npm install -g` mag niet op je werklaptop | Volg de CLI-stappen mee bij je duopartner of de trainer. Alle opdrachten op github.com en in VS Code werken zonder CLI. |
| Terminal | `copilot` vraagt geen login of gebruikt het verkeerde account | Typ `/login` en kies het trainingsaccount. |
| github.com | **Copilot** staat niet bij Assignees | Je licentie is nog niet actief, of de repo staat niet onder de organisatie Skills4-IT. Controleer beide en meld het aan de trainer. |

**Zo controleer je het.** Drie vinkjes: een antwoord in agent mode dat de echte testbestanden noemt, een CLI die na `/login` antwoordt, en Copilot zichtbaar bij Assignees.

**Veelgemaakte fouten.**
- BUG-101 nu al aan Copilot toewijzen. Je krijgt een PR zonder instructies, skill en setup steps, en de vergelijking in lab 2 is dan weg.
- Alleen VS Code controleren. Een werkaccount in de CLI merk je anders pas in lab 3 of lab 6.
- De CLI starten buiten de repomap. Dan heeft hij geen context van de repo.

## Opdracht 5 · Kies een duopartner en geef elkaar schrijfrechten
**Gevraagd.** Voeg je duopartner toe als collaborator met de rol Write, zodat hij of zij vanaf lab 6 je PR's kan goedkeuren en later als eigenaar in CODEOWNERS kan staan.

**Uitwerking.** **Settings › Collaborators and teams › Add people**, zoek op `cursistNN-…` en kies **Write**. Omdat jullie allebei lid zijn van Skills4-IT krijgt je partner de toegang direct. Werk je met z'n drieën, voeg dan beide anderen toe.

Waarom Write en niet Read: een goedkeuring telt alleen mee voor een verplichte review als de reviewer schrijfrechten heeft (de labpagina noemt dit als reden). Vanaf lab 6 mag wie Copilot een taak gaf, die PR niet zelf goedkeuren.

Afspraak tot en met lab 5: je werkt rechtstreeks op `main`. "Commit en push naar `main`" betekent `git add <genoemde bestanden>`, `git commit` en `git push`. De cloud agent ziet alleen wat op github.com staat.

**Zo controleer je het.**
- Onder **Settings › Collaborators and teams** staat je partner met de rol Write.
- Je partner opent jouw repo en ziet het tabblad **Settings** niet, maar kan wel een branch aanmaken of een review geven.

**Veelgemaakte fouten.**
- De rol Read of Triage kiezen. De review van je partner telt dan niet mee zodra `main` in lab 6 op slot gaat.
- Elkaar alleen in één richting toevoegen. Allebei je partner toevoegen in je eigen repo.
- Je partner zoeken op naam of werkadres in plaats van op de `cursistNN-…`-gebruikersnaam.

## Examencheck
De pagina van lab 0 heeft geen examenvragen. Twee dingen uit deze voorbereiding komen in de examendomeinen terug:
- **Policies bepalen wat beschikbaar is.** Of de cloud agent, MCP of Copilot CLI werkt, hangt af van de instellingen van de organisatie (en daarboven de enterprise). Daarom werk je in een aparte organisatie. In lab 2 en lab 6 zie je hoe zulke policies werken.
- **Een agent keurt zijn eigen werk niet goed, en de opdrachtgever van de agent ook niet.** Dat principe bereid je hier voor met een duopartner met schrijfrechten; in lab 6 dwing je het af met een ruleset.
