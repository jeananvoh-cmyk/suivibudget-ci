/**
 * Documented scope exceptions from the LFI 2026 reconciliation register.
 * These are explanations, not inferred budget allocations or additional credits.
 */
export const SCOPE_EXCEPTIONS: Record<string, string> = {
  'gov-007': 'Ce ministère regroupe plusieurs sections budgétaires (322 et 328) dont la répartition définitive reste à confirmer.',
  'gov-010': 'Ce montant correspond à la section Transports (340), sans inclure les Affaires maritimes (section 440).',
  'gov-023': 'Ce montant correspond à la section Emploi et Protection sociale (362), sans inclure l’Enseignement technique (section 334).',
  'gov-024': 'Ce ministère couvre plusieurs sections budgétaires (331 et 334) dont la répartition exacte reste à publier.',
  'gov-035': 'Ce ministère délégué partage le budget de la section Agriculture (229) et n’est pas compté une seconde fois.',
};


/** Sections with an unresolved numeric difference between the 2026 directory
 * and the CP total in the LFI reconciliation register. No implied correction. */
export const MINISTRY_DOCUMENTARY_DISCREPANCIES: Readonly<Record<string, string>> = Object.freeze({
  'gov-001': '108',
  'gov-006': '323',
  'gov-009': '229',
  'gov-011': '366',
  'gov-012': '357',
  'gov-013': '335',
  'gov-014': '358',
  'gov-022': '333',
  'gov-029': '346',
});

/** Candidate section CP amounts transcribed from the 2026 LFI reconciliation
 * register, not certified as the amount allocated to the current portfolio. */
export const MINISTRY_CANDIDATE_CP_2026: Readonly<Record<string, number>> = Object.freeze({
  'gov-001': 71326766299,
  'gov-006': 945963329452,
  'gov-009': 333878089526,
  'gov-011': 502893150963,
  'gov-012': 81484195624,
  'gov-013': 808992158914,
  'gov-014': 123247714398,
  'gov-022': 338779408246,
  'gov-029': 37598620420,
});

/** Legacy directory totals withheld until independent section attribution is evidenced. */
export const WITHHELD_MINISTRY_PORTFOLIO_IDS: ReadonlySet<string> = new Set([
  ...Object.keys(MINISTRY_DOCUMENTARY_DISCREPANCIES),
  'gov-035',
]);
