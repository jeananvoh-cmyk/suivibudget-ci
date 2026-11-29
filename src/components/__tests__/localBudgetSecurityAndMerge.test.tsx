import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { LocalBudgetHistoryView } from '../LocalBudgetHistoryView';
import { BudgetReferenceHeader } from '../institutions/MinistryBudgetHeader';
import { ALL_COMMUNES_DATA } from '../../data/officialDataFromCsv';
import {
  exportLocalBudgetsToCsv,
  exportLocalBudgetsToJson,
  getLocalBudgetsForInstitution,
  getValidatedPublicBudgetNote,
  isInternalTechnicalNote,
  mergePublishedLocalBudgets,
  setPublishedLocalBudgets,
} from '../../data/localBudgetsReferential';
import type { LocalBudget } from '../../types/localBudget';
import type { Institution } from '../../types';

function decodeHtml(html: string): string {
  return html
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ');
}

function getCommune(id: string): Institution {
  const inst = ALL_COMMUNES_DATA.find(c => c.id === id);
  if (!inst) {
    throw new Error(`Commune introuvable: ${id}`);
  }
  return inst;
}

const REMOTE_TIASSALE_2024_INTERNAL: LocalBudget = {
  id: 'import-d48c41af0cd3e5853efeafdb5058e7e71f971c12a10740c0d4a11a65a9e7e8dc',
  institution_id: 'inst-com-tiassale',
  institution_type: 'COMMUNE',
  institution_name: 'Mairie de Tiassalé',
  fiscal_year: 2024,
  budget_type: 'PRIMITIF_ADOPTE',
  status: 'PUBLISHED',
  is_current_version: false,
  version_number: 1,
  total_amount: 820_150_000,
  operating_amount: null,
  investment_amount: null,
  operating_percentage: null,
  investment_percentage: null,
  amount_precision: 'APPROXIMATE',
  adoption_date: '2024-03-12',
  publication_date: '2024-03-13',
  source_access_date: '2026-10-04',
  verification_status: 'SECONDARY_TO_CORROBORATE',
  confidence_level: 'MEDIUM',
  notes:
    'Suivi interne : BP 2024 adopté le 12/03/2024. Source de corroboration AIP du 13/03/2024. Budget modifié lors de la session du 24/05/2024. Ne pas exposer cette note technique dans la restitution citoyenne.',
  internal_note:
    'Suivi interne : BP 2024 adopté le 12/03/2024. Source de corroboration AIP du 13/03/2024. Budget modifié lors de la session du 24/05/2024. Ne pas exposer cette note technique dans la restitution citoyenne.',
  sources: [],
  primary_source_label: 'Agence Ivoirienne de Presse (AIP)',
  primary_source_url:
    'https://www.aip.ci/cote-divoire-aip-le-budget-primitif-2024-de-la-commune-de-tiassale-en-hausse-de-pres-de-6/?amp=1',
  import_provenance: {
    import_id: 'import-d48c41af0cd3e5853efeafdb5058e7e71f971c12a10740c0d4a11a65a9e7e8dc',
    precision: { total_amount: 'APPROXIMATE', operating_amount: 'UNKNOWN', investment_amount: 'UNKNOWN' },
    source: {
      name: 'Agence Ivoirienne de Presse (AIP)',
      reference: 'AIP-TIASSALE-BP-2024-20240313',
      date: '2024-03-13',
      date_kind: 'PUBLISHED',
      url: 'https://www.aip.ci/cote-divoire-aip-le-budget-primitif-2024-de-la-commune-de-tiassale-en-hausse-de-pres-de-6/?amp=1',
    },
  },
  created_at: '2026-10-04T16:42:05Z',
  updated_at: '2026-10-04T17:03:30Z',
};

const REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT: LocalBudget = {
  id: 'import-ccb778ee347fbbe513105fde95313fe697d4e2423b9e9c481ee63d28d4a26c7d',
  institution_id: 'inst-com-bingerville',
  institution_type: 'COMMUNE',
  institution_name: 'Mairie de Bingerville',
  fiscal_year: 2026,
  budget_type: 'AUTORISATION_EXECUTION',
  status: 'PUBLISHED',
  is_current_version: false,
  version_number: 2,
  total_amount: 4_046_222_000,
  operating_amount: 1_877_888_000,
  investment_amount: 2_168_334_000,
  operating_percentage: (1_877_888_000 / 4_046_222_000) * 100,
  investment_percentage: (2_168_334_000 / 4_046_222_000) * 100,
  amount_precision: 'EXACT',
  adoption_date: '2026-01-27',
  tutelle_approval_date: '2025-12-04',
  publication_date: '2026-01-28',
  verification_status: 'SECONDARY_TO_CORROBORATE',
  confidence_level: 'HIGH',
  notes: 'Prévisions budgétaires 2026 après révision par la commission d’approbation ; note brute distante.',
  internal_note: 'Prévisions budgétaires 2026 après révision par la commission d’approbation ; note brute distante.',
  sources: [],
  primary_source_label: 'AIP — Budget primitif 2026 de Bingerville',
  primary_source_url:
    'https://www.aip.ci/cote-divoire-aip-le-budget-primitif-2026-de-la-commune-de-bingerville-arrete-a-plus-de-4-milliards-fcfa/',
  document_url:
    'https://www.aip.ci/cote-divoire-aip-le-budget-primitif-2026-de-la-commune-de-bingerville-arrete-a-plus-de-4-milliards-fcfa/',
  import_provenance: {
    import_id: 'import-ccb778ee347fbbe513105fde95313fe697d4e2423b9e9c481ee63d28d4a26c7d',
    precision: { total_amount: 'EXACT', operating_amount: 'EXACT', investment_amount: 'EXACT' },
    source: {
      name: 'AIP — Budget primitif 2026 de Bingerville',
      reference: 'Dépêche du 28 janvier 2026, paragraphes 1 à 3',
      date: '2026-01-28',
      date_kind: 'PUBLISHED',
      url: 'https://www.aip.ci/cote-divoire-aip-le-budget-primitif-2026-de-la-commune-de-bingerville-arrete-a-plus-de-4-milliards-fcfa/',
    },
  },
  created_at: '2026-10-01T20:00:41Z',
  updated_at: '2026-10-01T20:00:41Z',
};

const REMOTE_COCODY_2026_EXACT_SECONDARY: LocalBudget = {
  id: 'import-e6d25d636215ab4f3f5006bcb1f7ef9eb3d9798aea446915d4fad4e0ddf51c79',
  institution_id: 'inst-com-cocody',
  institution_type: 'COMMUNE',
  institution_name: 'Mairie de Cocody',
  fiscal_year: 2026,
  budget_type: 'PRIMITIF_ADOPTE',
  status: 'PUBLISHED',
  is_current_version: false,
  version_number: 1,
  total_amount: 19_764_660_000,
  operating_amount: null,
  investment_amount: null,
  operating_percentage: null,
  investment_percentage: null,
  amount_precision: 'EXACT',
  adoption_date: '2026-02-25',
  publication_date: '2026-02-25',
  verification_status: 'SECONDARY_TO_CORROBORATE',
  confidence_level: 'MEDIUM',
  notes: 'Source de presse nationale classée SECONDARY_TO_CORROBORATE.',
  internal_note: 'Source de presse nationale classée SECONDARY_TO_CORROBORATE.',
  sources: [],
  primary_source_label: 'Abidjan.net / Le Nouveau Réveil',
  primary_source_url:
    'https://news.abidjan.net/articles/746842/1ere-session-du-conseil-municipal-de-cocody-un-budget-primitif-de-197-milliards-pour-booster-les-travaux-innovants',
  created_at: '2026-10-02T12:48:43Z',
  updated_at: '2026-10-02T12:48:43Z',
};

afterEach(() => {
  setPublishedLocalBudgets([]);
});

describe('P0 — Protection des notes internes et exports publics à liste blanche', () => {
  it('bloque toute note interne (cas Tiassalé 2024 « Suivi interne ») dans le rendu citoyen tout en conservant les notes publiques validées', () => {
    setPublishedLocalBudgets([REMOTE_TIASSALE_2024_INTERNAL]);

    const tiassale = getCommune('inst-com-tiassale');
    const budgets = getLocalBudgetsForInstitution('inst-com-tiassale');
    const bp2024 = budgets.find(b => b.fiscal_year === 2024);
    const bp2026 = budgets.find(b => b.fiscal_year === 2026);

    // La traçabilité interne reste préservée en mémoire pour l'administration
    expect(bp2024).toBeDefined();
    expect(bp2024!.notes).toContain('Suivi interne');
    expect(bp2024!.internal_note).toContain('Suivi interne');
    expect(getValidatedPublicBudgetNote(bp2024)).toBeNull();

    // La note publique validée de Tiassalé 2026 reste exposable
    expect(bp2026).toBeDefined();
    expect(getValidatedPublicBudgetNote(bp2026)).toContain('1,76 milliard FCFA');

    // Rendu citoyen de LocalBudgetHistoryView : aucune fuite de note interne
    const html = decodeHtml(
      renderToStaticMarkup(<LocalBudgetHistoryView institution={tiassale} onOpenDocRequest={() => {}} />)
    );
    expect(html).not.toContain('Suivi interne');
    expect(html).not.toContain('Ne pas exposer cette note technique');
    expect(html).toContain('Exercice 2024');
    expect(html).toContain('Environ 820 150 000 FCFA');
    expect(html).toContain("Montant approximatif rapporté par l'AIP");
    expect(html).toContain('Agence Ivoirienne de Presse (AIP)');
  });

  it('applique une liste blanche stricte dans exportLocalBudgetsToJson et exportLocalBudgetsToCsv sans exposer aucun champ interne', () => {
    setPublishedLocalBudgets([
      REMOTE_TIASSALE_2024_INTERNAL,
      REMOTE_COCODY_2026_EXACT_SECONDARY,
    ]);

    const tiassaleBudgets = getLocalBudgetsForInstitution('inst-com-tiassale');
    const jsonRaw = exportLocalBudgetsToJson(tiassaleBudgets);
    const csvRaw = exportLocalBudgetsToCsv(tiassaleBudgets);

    // Aucune note interne ni champ technique dans JSON et CSV
    expect(jsonRaw).not.toContain('Suivi interne');
    expect(jsonRaw).not.toContain('Ne pas exposer');
    expect(jsonRaw).not.toContain('internal_note');
    expect(jsonRaw).not.toContain('"notes"');
    expect(jsonRaw).not.toContain('session_notes');
    expect(jsonRaw).not.toContain('import_provenance');
    expect(jsonRaw).not.toContain('import_id');
    expect(jsonRaw).not.toContain('revision_history');
    expect(jsonRaw).not.toContain('source_access_date');
    expect(jsonRaw).not.toContain('confidence_level');

    expect(csvRaw).not.toContain('Suivi interne');
    expect(csvRaw).not.toContain('Ne pas exposer');
    expect(csvRaw).not.toContain('import_provenance');

    const parsed = JSON.parse(jsonRaw) as Array<Record<string, unknown>>;
    const row2024 = parsed.find(r => r.fiscal_year === 2024);
    const row2026 = parsed.find(r => r.fiscal_year === 2026);

    expect(row2024).toBeDefined();
    expect(row2024!.public_note).toBeNull();
    expect(row2024!.primary_source_label).toBe('Agence Ivoirienne de Presse (AIP)');
    expect(row2024!.primary_source_url).toBe(REMOTE_TIASSALE_2024_INTERNAL.primary_source_url);
    expect(row2024!.verification_status).toBe('SECONDARY_TO_CORROBORATE');
    expect(row2024!.amount_precision).toBe('APPROXIMATE');
    expect(row2024).not.toHaveProperty('notes');
    expect(row2024).not.toHaveProperty('internal_note');
    expect(row2024).not.toHaveProperty('import_provenance');

    expect(row2026).toBeDefined();
    expect(row2026!.public_note).toBeTypeOf('string');
    expect(String(row2026!.public_note)).toContain('1,76 milliard FCFA');
  });

  it('préserve les avertissements publics validés de Cocody dans l’interface et l’export JSON', () => {
    setPublishedLocalBudgets([REMOTE_COCODY_2026_EXACT_SECONDARY]);

    const cocody = getCommune('inst-com-cocody');
    const cocodyBudgets = getLocalBudgetsForInstitution('inst-com-cocody');

    const historyHtml = decodeHtml(
      renderToStaticMarkup(<LocalBudgetHistoryView institution={cocody} onOpenDocRequest={() => {}} />)
    );
    expect(historyHtml).toContain('Environ 19,7 Milliards FCFA');
    expect(historyHtml).toMatch(/incohérence d'unité/i);
    expect(historyHtml).toContain('Abidjan.net / Le Nouveau Réveil');
    expect(historyHtml).not.toContain('Suivi interne');

    const headerHtml = decodeHtml(
      renderToStaticMarkup(<BudgetReferenceHeader institution={cocody} />)
    );
    expect(headerHtml).toContain('Environ 19,7 Milliards FCFA');
    expect(headerHtml).toMatch(/Montant approximatif rapporté par la presse/i);
    expect(headerHtml).toMatch(/incohérence d[’']unité/i);

    const parsed = JSON.parse(exportLocalBudgetsToJson(cocodyBudgets)) as Array<Record<string, unknown>>;
    const bp2026 = parsed.find(r => r.fiscal_year === 2026);
    expect(bp2026).toBeDefined();
    expect(bp2026!.total_amount).toBe(19_700_000_000);
    expect(bp2026!.amount_precision).toBe('APPROXIMATE');
    expect(String(bp2026!.public_note)).toMatch(/incohérence d'unité/i);
    expect(bp2026!.primary_source_url).toBe(REMOTE_COCODY_2026_EXACT_SECONDARY.primary_source_url);
  });

  it('rejette en défense en profondeur une note interne même si elle était placée par erreur dans public_note', () => {
    expect(isInternalTechnicalNote('Suivi interne : contrôle CA 2024')).toBe(true);
    expect(isInternalTechnicalNote('Ne pas exposer cette note technique')).toBe(true);
    expect(
      getValidatedPublicBudgetNote({
        public_note: 'Suivi interne : ne pas afficher en public',
      })
    ).toBeNull();
    expect(
      getValidatedPublicBudgetNote({
        public_note: 'Montant approximatif rapporté par la presse (source AIP).',
      })
    ).toBe('Montant approximatif rapporté par la presse (source AIP).');
  });
});

describe('P1 — Préservation de is_current_version=true pour Bingerville V2 lors de la fusion', () => {
  it('préserve is_current_version=true sur Bingerville V2 sans altérer montants, provenance ni statut distants, tout en gardant V1 à false', () => {
    setPublishedLocalBudgets([REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT]);

    const bingervilleBudgets = getLocalBudgetsForInstitution('inst-com-bingerville');
    const v2 = bingervilleBudgets.find(
      b => b.fiscal_year === 2026 && b.budget_type === 'AUTORISATION_EXECUTION' && b.version_number === 2
    );
    const v1 = bingervilleBudgets.find(
      b => b.fiscal_year === 2026 && b.budget_type === 'PRIMITIF_ADOPTE' && b.version_number === 1
    );

    expect(v2).toBeDefined();
    expect(v2!.id).toBe(REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT.id);
    expect(v2!.is_current_version).toBe(true);

    // Montants, provenance et statut distants préservés sans modification ni promotion officielle
    expect(v2!.total_amount).toBe(4_046_222_000);
    expect(v2!.operating_amount).toBe(1_877_888_000);
    expect(v2!.investment_amount).toBe(2_168_334_000);
    expect(v2!.adoption_date).toBe('2026-01-27');
    expect(v2!.primary_source_label).toBe('AIP — Budget primitif 2026 de Bingerville');
    expect(v2!.primary_source_url).toBe(REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT.primary_source_url);
    expect(v2!.import_provenance?.import_id).toBe(REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT.id);
    expect(v2!.verification_status).toBe('SECONDARY_TO_CORROBORATE');

    // Version 1 historique reste non courante
    expect(v1).toBeDefined();
    expect(v1!.is_current_version).toBe(false);
    expect(v1!.total_amount).toBe(4_144_682_000);

    // Rendu UI de LocalBudgetHistoryView : un seul badge "Version Actuelle", porté par V2
    const bingerville = getCommune('inst-com-bingerville');
    const html = decodeHtml(
      renderToStaticMarkup(<LocalBudgetHistoryView institution={bingerville} onOpenDocRequest={() => {}} />)
    );
    expect(html.match(/Version Actuelle/g)).toHaveLength(1);
    const idxV2 = html.indexOf('Version 2 :');
    const idxV1 = html.indexOf('Version 1 :');
    const idxCurrentBadge = html.indexOf('Version Actuelle');
    expect(idxV2).toBeGreaterThan(-1);
    expect(idxV1).toBeGreaterThan(idxV2);
    expect(idxCurrentBadge).toBeGreaterThan(idxV2);
    expect(idxCurrentBadge).toBeLessThan(idxV1);
  });

  it('maintient impérativement is_current_version=false lorsque la version locale V1 est false et la version distante V1 est true', () => {
    const remoteStaleCurrentV1: LocalBudget = {
      ...REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT,
      id: 'remote-bingerville-2026-v1-stale-true',
      budget_type: 'PRIMITIF_ADOPTE',
      version_number: 1,
      is_current_version: true,
      total_amount: 4_144_682_000,
      operating_amount: 1_475_739_000,
      investment_amount: 2_668_943_000,
      adoption_date: '2025-11-20',
      primary_source_label: 'Conseil Municipal de Bingerville & AIP',
      primary_source_url: 'https://www.aip.ci/session-initiale-bingerville-2026',
      verification_status: 'AIP_REPORTED',
    };

    const merged = mergePublishedLocalBudgets([
      remoteStaleCurrentV1,
      REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT,
    ]);
    const v1 = merged.find(b => b.id === 'remote-bingerville-2026-v1-stale-true');
    const v2 = merged.find(b => b.id === REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT.id);

    // V1 locale false + distante true => résultat fusionné impérativement false
    expect(v1).toBeDefined();
    expect(v1!.is_current_version).toBe(false);
    // Montants, provenance et statut documentaire distants de V1 inchangés
    expect(v1!.total_amount).toBe(4_144_682_000);
    expect(v1!.operating_amount).toBe(1_475_739_000);
    expect(v1!.investment_amount).toBe(2_668_943_000);
    expect(v1!.primary_source_label).toBe('Conseil Municipal de Bingerville & AIP');
    expect(v1!.primary_source_url).toBe('https://www.aip.ci/session-initiale-bingerville-2026');
    expect(v1!.verification_status).toBe('AIP_REPORTED');

    // V2 locale true + distante false => résultat fusionné toujours true
    expect(v2).toBeDefined();
    expect(v2!.is_current_version).toBe(true);
  });

  it('ne transforme jamais une version ancienne (locale false + distante false) en version courante', () => {
    const remoteOldV1: LocalBudget = {
      ...REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT,
      id: 'remote-bingerville-2026-v1',
      budget_type: 'PRIMITIF_ADOPTE',
      version_number: 1,
      is_current_version: false,
      total_amount: 4_144_682_000,
      operating_amount: 1_475_739_000,
      investment_amount: 2_668_943_000,
    };

    const merged = mergePublishedLocalBudgets([remoteOldV1, REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT]);
    const v1 = merged.find(b => b.id === 'remote-bingerville-2026-v1');
    const v2 = merged.find(b => b.id === REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT.id);

    expect(v1).toBeDefined();
    expect(v1!.is_current_version).toBe(false);
    expect(v2).toBeDefined();
    expect(v2!.is_current_version).toBe(true);
  });

  it('maintient la protection Cocody APPROXIMATE contre une ligne distante secondaire EXACT et laisse la priorité aux sources officielles/primaires', () => {
    const mergedSecondary = mergePublishedLocalBudgets([
      REMOTE_COCODY_2026_EXACT_SECONDARY,
      REMOTE_BINGERVILLE_2026_V2_NOT_CURRENT,
    ]);
    const cocodyProtected = mergedSecondary.find(
      b => b.institution_id === 'inst-com-cocody' && b.fiscal_year === 2026
    );
    expect(cocodyProtected).toBeDefined();
    expect(cocodyProtected!.amount_precision).toBe('APPROXIMATE');
    expect(cocodyProtected!.total_amount).toBe(19_700_000_000);
    expect(cocodyProtected!.is_current_version).toBe(true);

    // Une délibération officielle/primaire publiée conserve sa priorité
    const officialCocody: LocalBudget = {
      ...REMOTE_COCODY_2026_EXACT_SECONDARY,
      id: 'official-cocody-2026',
      total_amount: 19_750_000_000,
      verification_status: 'OFFICIAL_DOCUMENT',
      source_role: 'PRIMARY',
      is_current_version: false,
    };
    const mergedOfficial = mergePublishedLocalBudgets([officialCocody]);
    const cocodyOfficial = mergedOfficial.find(
      b => b.institution_id === 'inst-com-cocody' && b.fiscal_year === 2026
    );
    expect(cocodyOfficial).toBeDefined();
    expect(cocodyOfficial!.id).toBe('official-cocody-2026');
    expect(cocodyOfficial!.total_amount).toBe(19_750_000_000);
    expect(cocodyOfficial!.verification_status).toBe('OFFICIAL_DOCUMENT');
    expect(cocodyOfficial!.is_current_version).toBe(true);
  });
});
