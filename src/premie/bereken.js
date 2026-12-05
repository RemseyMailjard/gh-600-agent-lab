import {
  BASISPREMIE,
  REGIO_FACTOR,
  STANDAARD_REGIO_FACTOR,
  KORTING_PER_SCHADEVRIJ_JAAR,
  MAX_SCHADEVRIJE_JAREN,
  DUUR_VOERTUIG_GRENS,
  DUUR_VOERTUIG_OPSLAG,
} from './tarieven.js';

export class PremieFout extends Error {
  constructor(message) {
    super(message);
    this.name = 'PremieFout';
  }
}

/**
 * Berekent de maandpremie voor een autoverzekering.
 *
 * @param {object} aanvraag
 * @param {'wa'|'beperktCasco'|'allRisk'} aanvraag.dekking
 * @param {number} aanvraag.leeftijd            leeftijd van de bestuurder in jaren
 * @param {number} aanvraag.schadevrijeJaren    aantal schadevrije jaren
 * @param {string} aanvraag.postcode            Nederlandse postcode, bv. "1012AB"
 * @param {number} aanvraag.cataloguswaarde     cataloguswaarde van de auto in euro's
 * @returns {{ maandpremie: number, opbouw: object }}
 */
export function berekenPremie(aanvraag) {
  valideer(aanvraag);

  const basis = BASISPREMIE[aanvraag.dekking];
  const regio = regioFactor(aanvraag.postcode);
  const korting = schadevrijKorting(aanvraag.schadevrijeJaren);
  const voertuig = voertuigFactor(aanvraag.dekking, aanvraag.cataloguswaarde);

  const premie = basis * regio * voertuig * (1 - korting / 100);

  return {
    maandpremie: rondAf(premie),
    opbouw: { basis, regio, voertuig, kortingProcent: korting },
  };
}

export function schadevrijKorting(schadevrijeJaren) {
  const jaren = Math.min(schadevrijeJaren - 1, MAX_SCHADEVRIJE_JAREN);
  return Math.max(jaren, 0) * KORTING_PER_SCHADEVRIJ_JAAR;
}

export function regioFactor(postcode) {
  const regio = postcode.slice(0, 2);
  return REGIO_FACTOR[regio] ?? STANDAARD_REGIO_FACTOR;
}

function voertuigFactor(dekking, cataloguswaarde) {
  if (dekking === 'wa') return 1;
  return cataloguswaarde > DUUR_VOERTUIG_GRENS ? DUUR_VOERTUIG_OPSLAG : 1;
}

function rondAf(bedrag) {
  return Math.round(bedrag * 100) / 100;
}

function valideer(aanvraag) {
  if (!aanvraag || typeof aanvraag !== 'object') {
    throw new PremieFout('Aanvraag ontbreekt.');
  }
  if (!(aanvraag.dekking in BASISPREMIE)) {
    throw new PremieFout(`Onbekende dekking: ${aanvraag.dekking}`);
  }
  if (!Number.isInteger(aanvraag.leeftijd) || aanvraag.leeftijd < 18) {
    throw new PremieFout('De bestuurder moet minimaal 18 jaar zijn.');
  }
  if (!Number.isInteger(aanvraag.schadevrijeJaren) || aanvraag.schadevrijeJaren < 0) {
    throw new PremieFout('Schadevrije jaren moet een geheel getal van 0 of hoger zijn.');
  }
  if (typeof aanvraag.postcode !== 'string' || aanvraag.postcode.length < 4) {
    throw new PremieFout('Postcode ontbreekt of is te kort.');
  }
  if (typeof aanvraag.cataloguswaarde !== 'number' || aanvraag.cataloguswaarde <= 0) {
    throw new PremieFout('Cataloguswaarde moet een positief bedrag zijn.');
  }
}
