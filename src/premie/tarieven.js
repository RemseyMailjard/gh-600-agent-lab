// Tarieven van de fictieve verzekeraar Veilig Verzekerd.
// Alle bedragen in euro's per maand.

export const BASISPREMIE = {
  wa: 28,
  beperktCasco: 41,
  allRisk: 63,
};

// Opslag per regio, op basis van de eerste twee cijfers van de postcode.
export const REGIO_FACTOR = {
  10: 1.25, // Amsterdam
  11: 1.2,
  20: 1.1,
  30: 1.2, // Rotterdam
  35: 1.05,
  50: 0.95,
  60: 0.9,
  80: 0.85,
  90: 0.85,
};

export const STANDAARD_REGIO_FACTOR = 1.0;

// Korting voor schadevrije jaren: 5% per jaar, maximaal 75% (vanaf 15 jaar).
export const KORTING_PER_SCHADEVRIJ_JAAR = 5;
export const MAX_SCHADEVRIJE_JAREN = 15;

// Cataloguswaarde boven deze grens geeft een opslag op casco-dekkingen.
export const DUUR_VOERTUIG_GRENS = 40000;
export const DUUR_VOERTUIG_OPSLAG = 1.15;
