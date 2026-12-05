import { test } from 'node:test';
import assert from 'node:assert/strict';
import { berekenPremie, schadevrijKorting, regioFactor, PremieFout } from '../src/premie/bereken.js';

const basisAanvraag = {
  dekking: 'wa',
  leeftijd: 40,
  schadevrijeJaren: 0,
  postcode: '5011AB',
  cataloguswaarde: 25000,
};

test('WA zonder korting in standaardregio kost de basispremie maal de regiofactor', () => {
  const { maandpremie } = berekenPremie(basisAanvraag);
  assert.equal(maandpremie, 26.6); // 28 * 0.95
});

test('geen schadevrije jaren geeft geen korting', () => {
  assert.equal(schadevrijKorting(0), 0);
});

test('korting is maximaal 75%', () => {
  assert.equal(schadevrijKorting(20), 75);
});

test('Amsterdamse postcode krijgt regiofactor 1,25', () => {
  assert.equal(regioFactor('1012AB'), 1.25);
});

test('onbekende regio krijgt factor 1', () => {
  assert.equal(regioFactor('4811AA'), 1);
});

test('dure auto krijgt opslag op all-risk, niet op WA', () => {
  const duur = { ...basisAanvraag, cataloguswaarde: 60000 };
  assert.equal(berekenPremie({ ...duur, dekking: 'allRisk' }).opbouw.voertuig, 1.15);
  assert.equal(berekenPremie(duur).opbouw.voertuig, 1);
});

test('bestuurder jonger dan 18 wordt geweigerd', () => {
  assert.throws(() => berekenPremie({ ...basisAanvraag, leeftijd: 17 }), PremieFout);
});

test('onbekende dekking wordt geweigerd', () => {
  assert.throws(() => berekenPremie({ ...basisAanvraag, dekking: 'luxe' }), PremieFout);
});
