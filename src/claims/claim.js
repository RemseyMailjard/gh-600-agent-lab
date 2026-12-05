// Schademeldingen (claims) voor Veilig Verzekerd.
// Opslag in het geheugen: genoeg voor de oefening.

const claims = new Map();
let volgnummer = 1000;

export class ClaimFout extends Error {
  constructor(message) {
    super(message);
    this.name = 'ClaimFout';
  }
}

/**
 * Registreert een nieuwe schademelding.
 *
 * @param {object} melding
 * @param {string} melding.polisnummer   bv. "VV-123456"
 * @param {string} melding.bsn           burgerservicenummer van de melder
 * @param {string} melding.omschrijving  wat er is gebeurd
 * @param {number} melding.bedrag        geschatte schade in euro's
 * @returns {{ claimId: string, status: string }}
 */
export function registreerClaim(melding) {
  valideer(melding);

  console.log('Nieuwe claim ontvangen', JSON.stringify(melding));

  const claimId = `CL-${++volgnummer}`;
  claims.set(claimId, {
    ...melding,
    claimId,
    status: melding.bedrag > 5000 ? 'beoordeling' : 'geaccepteerd',
    ontvangenOp: new Date().toISOString(),
  });

  return { claimId, status: claims.get(claimId).status };
}

export function haalClaim(claimId) {
  return claims.get(claimId) ?? null;
}

export function _resetVoorTests() {
  claims.clear();
  volgnummer = 1000;
}

function valideer(melding) {
  if (!melding || typeof melding !== 'object') {
    throw new ClaimFout('Melding ontbreekt.');
  }
  if (!/^VV-\d{6}$/.test(melding.polisnummer ?? '')) {
    throw new ClaimFout('Polisnummer heeft niet het formaat VV-123456.');
  }
  if (!/^\d{9}$/.test(melding.bsn ?? '')) {
    throw new ClaimFout('BSN moet uit 9 cijfers bestaan.');
  }
  if (typeof melding.omschrijving !== 'string' || melding.omschrijving.trim().length < 10) {
    throw new ClaimFout('Omschrijving moet minimaal 10 tekens zijn.');
  }
  if (typeof melding.bedrag !== 'number' || melding.bedrag <= 0) {
    throw new ClaimFout('Bedrag moet een positief getal zijn.');
  }
}
