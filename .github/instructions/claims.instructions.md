---
applyTo: "src/claims/**,src/server.js,test/claims.test.js"
---

# Schademeldingen en privacy

- Een BSN is een bijzonder persoonsgegeven. Log het nooit, ook niet gedeeltelijk, en geef het niet terug in API-responses.
- Log alleen `polisnummer`, `claimId` en `status`.
- Een dubbele melding is een `ClaimFout`; de server geeft daarvoor HTTP 409.
- Neem in de PR-beschrijving een paragraaf **Security en privacy** op.
