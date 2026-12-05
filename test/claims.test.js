import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { registreerClaim, haalClaim, ClaimFout, _resetVoorTests } from '../src/claims/claim.js';

const melding = {
  polisnummer: 'VV-123456',
  bsn: '123456782',
  omschrijving: 'Achteruitrijdend tegen een paaltje gereden.',
  bedrag: 850,
};

beforeEach(() => _resetVoorTests());

test('kleine claim wordt direct geaccepteerd', () => {
  const { claimId, status } = registreerClaim(melding);
  assert.equal(claimId, 'CL-1001');
  assert.equal(status, 'geaccepteerd');
});

test('claim boven 5000 euro gaat naar beoordeling', () => {
  const { status } = registreerClaim({ ...melding, bedrag: 7500 });
  assert.equal(status, 'beoordeling');
});

test('geregistreerde claim is op te halen', () => {
  const { claimId } = registreerClaim(melding);
  assert.equal(haalClaim(claimId).polisnummer, 'VV-123456');
});

test('ongeldig polisnummer wordt geweigerd', () => {
  assert.throws(() => registreerClaim({ ...melding, polisnummer: '123' }), ClaimFout);
});

test('te korte omschrijving wordt geweigerd', () => {
  assert.throws(() => registreerClaim({ ...melding, omschrijving: 'kras' }), ClaimFout);
});
