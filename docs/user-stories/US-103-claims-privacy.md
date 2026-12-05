---
titel: "US-103: dubbele schademeldingen weigeren en geen BSN in logs"
labels: user-story,security
---

**Als** security officer
**wil ik** dat er geen burgerservicenummers in de applicatielogs komen en dat dezelfde melding niet twee keer wordt geregistreerd
**zodat** we voldoen aan de AVG en geen dubbele uitkeringen doen.

## Input
- `src/claims/claim.js`, `src/server.js`
- Bevinding uit een pentest: "Bij het registreren van een claim staat de volledige melding, inclusief BSN, in de logs."

## Acceptatiecriteria
1. Er wordt nergens een BSN gelogd. Log alleen polisnummer en claimId.
2. Een melding met hetzelfde polisnummer, dezelfde omschrijving en hetzelfde bedrag binnen 24 uur geeft een `ClaimFout` ("Deze melding is al geregistreerd").
3. De API geeft bij een dubbele melding status 409 in plaats van 400.
4. Tests voor beide gevallen.

## Output
- Een pull request met de wijziging, tests en een securityparagraaf in de PR-beschrijving.

## Autonomie
- Code en tests in `src/claims/`, `src/server.js` en `test/`.

## Menselijke controle
- Plan goedkeuren, daarna review door een developer én de security-reviewer-agent.
