import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { OFFICIAL_PRIMITIVE_BUDGETS, getPrimitiveBudgetCatalogStats } from '../../data/officialPrimitiveBudgets';
import {
  LOCAL_BUDGETS_REFERENTIAL,
  exportLocalBudgetsToCsv,
  exportLocalBudgetsToJson,
  mergePublishedLocalBudgets,
} from '../../data/localBudgetsReferential';
import { LFI_LOCAL_GRANTS_2026 } from '../../data/lfiLocalGrants2026';
import { ALL_COMMUNES_DATA, ALL_REGIONS_DATA } from '../../data/officialDataFromCsv';
import { ADMINISTRATIVE_ACCOUNTS_DATA } from '../../data/administrativeAccountsData';
import { exportInstitutionBudget, resolveInstitutionBudgetPresentation } from '../../utils/institutionBudgetHelper';
import { BudgetReferenceHeader } from '../institutions/MinistryBudgetHeader';
import { CommuneComparatorModal } from '../CommuneComparatorModal';
import {
  AdministrativeAccountView,
  buildCaOperationsCsvContent,
  buildPublicAdministrativeAccountJson,
  isProcurementMatchPendingVerification,
} from '../AdministrativeAccountView';
import type { AdministrativeAccount, Institution } from '../../types';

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
  if (!inst) throw new Error(`Commune introuvable: ${id}`);
  return inst;
}

const FORBIDDEN_PUBLIC_EXPORT_MARKERS = [
  'Suivi interne',
  'Ne pas exposer',
  'internal_note',
  'session_notes',
  'import_provenance',
] as const;

const NINE_NON_NOMINATIVE_COMMUNE_IDS = [
  'inst-com-abobo',
  'inst-com-adjame',
  'inst-com-cocody',
  'inst-com-koumassi',
  'inst-com-marcory',
  'inst-com-plateau',
  'inst-com-port-bouet',
  'inst-com-treichville',
  'inst-com-yopougon',
] as const;

afterEach(() => {
  ADMINISTRATIVE_ACCOUNTS_DATA.splice(0, ADMINISTRATIVE_ACCOUNTS_DATA.length);
});

describe('Recette transversale Lots 1–6 — Parcours financiers communaux (PR #89)', () => {
  it('LOT 1 : valide les 46 BP canoniques, 47 collectivités 2026, 48 enregistrements 2026 et les cas Cocody, Bingerville, Tiassalé', () => {
    const stats = getPrimitiveBudgetCatalogStats();
    expect(stats.totalEntries).toBe(46);
    expect(stats.communesCount).toBe(30);
    expect(stats.regionsCount).toBe(16);
    expect(stats.bySourceType.SECONDARY_MEDIA).toBe(46);
    expect(stats.byVerificationStatus).toEqual({ REPORTED: 34, APPROXIMATE: 9, LOWER_BOUND: 3 });

    const all2026 = LOCAL_BUDGETS_REFERENTIAL.filter(b => b.fiscal_year === 2026);
    const current2026 = all2026.filter(b => b.is_current_version);
    expect(all2026).toHaveLength(48);
    expect(current2026).toHaveLength(47);

    // Cocody
    expect(OFFICIAL_PRIMITIVE_BUDGETS['inst-com-cocody'].total_voted_fcfa).toBe(19_700_000_000);
    expect(OFFICIAL_PRIMITIVE_BUDGETS['inst-com-cocody'].precision).toBe('APPROXIMATE');
    expect(OFFICIAL_PRIMITIVE_BUDGETS['inst-com-cocody'].functioning_voted_fcfa).toBeNull();
    expect(OFFICIAL_PRIMITIVE_BUDGETS['inst-com-cocody'].investment_voted_fcfa).toBeNull();

    // Bingerville V1 + V2
    const bingerville2026 = all2026.filter(b => b.institution_id === 'inst-com-bingerville');
    expect(bingerville2026).toHaveLength(2);
    expect(bingerville2026.find(b => b.version_number === 2)?.is_current_version).toBe(true);
    expect(bingerville2026.find(b => b.version_number === 1)?.is_current_version).toBe(false);

    // Tiassalé 2026
    const tiassale2026 = current2026.find(b => b.institution_id === 'inst-com-tiassale');
    expect(tiassale2026).toBeDefined();
    expect(tiassale2026!.total_amount).toBe(1_760_000_000);
    expect(tiassale2026!.amount_precision).toBe('APPROXIMATE');
    expect(tiassale2026!.public_note).toBeTruthy();
  });

  it('LOT 2 : valide les 234 collectivités LFI 2026 et le libellé « Non documenté » des 9 communes sans ligne nominative', () => {
    const all234 = [...ALL_COMMUNES_DATA, ...ALL_REGIONS_DATA];
    expect(ALL_COMMUNES_DATA).toHaveLength(201);
    expect(ALL_REGIONS_DATA.filter(r => r.type === 'REGION')).toHaveLength(31);
    expect(ALL_REGIONS_DATA.filter(r => r.type === 'DISTRICT')).toHaveLength(2);
    expect(all234).toHaveLength(234);
    expect(Object.keys(LFI_LOCAL_GRANTS_2026)).toHaveLength(234);

    for (const id of NINE_NON_NOMINATIVE_COMMUNE_IDS) {
      const commune = getCommune(id);
      const lfi = LFI_LOCAL_GRANTS_2026[id];
      expect(lfi.status, id).toBe('NO_NOMINATIVE_LFI_LINE');
      expect(lfi.total_cp_fcfa, id).toBeNull();

      const view = resolveInstitutionBudgetPresentation(commune);
      expect(view.lfi_grant?.status, id).toBe('NO_NOMINATIVE_LFI_LINE');
      expect(view.lfi_grant?.total_cp_fcfa, id).toBeNull();

      const headerHtml = decodeHtml(
        renderToStaticMarkup(<BudgetReferenceHeader institution={commune} />)
      );
      expect(headerHtml, id).toContain('Non documenté');
      expect(headerHtml, id).toMatch(/ne signifie pas zéro ressource publique/i);
      expect(headerHtml, id).not.toMatch(/(?<![0-9\s])0 FCFA/);
    }
  });

  it('LOT 3 : valide les 5 combinaisons du comparateur (dont Attécoubé / Bingerville et 2 communes LFI vérifiées) sans jamais utiliser total_budget_fcfa', () => {
    const sourceCode = readFileSync('src/components/CommuneComparatorModal.tsx', 'utf8');
    expect(sourceCode).not.toMatch(/\btotal_budget_fcfa\b/);
    expect(sourceCode).not.toMatch(/\bbudget_functioning_fcfa\b/);
    expect(sourceCode).not.toMatch(/\bbudget_investment_fcfa\b/);

    const bingerville = getCommune('inst-com-bingerville');
    const attecoube = getCommune('inst-com-attecoube');
    const agboville = getCommune('inst-com-agboville');

    const renderPair = (a: Institution, b: Institution) =>
      decodeHtml(
        renderToStaticMarkup(
          <CommuneComparatorModal
            isOpen
            onClose={() => {}}
            institutions={ALL_COMMUNES_DATA}
            projects={[]}
            initialCommuneA={a}
            initialCommuneB={b}
            onNavigateToProjects={() => {}}
          />
        )
      );

    // 4. Attécoubé / Bingerville : Attécoubé a une ligne LFI vérifiée (500 000 000 FCFA, p. 207) + autonomie fiscale
    const htmlAttecoubeBingerville = renderPair(attecoube, bingerville);
    expect(htmlAttecoubeBingerville).toContain('500 000 000 FCFA');
    expect(htmlAttecoubeBingerville).toContain('1 017 785 296 FCFA');
    expect(htmlAttecoubeBingerville).toContain("Autonomie fiscale (quote-part d'impôts DGI)");
    expect(htmlAttecoubeBingerville).toContain('Fonctionnement : 60%');
    expect(htmlAttecoubeBingerville).toContain('Investissement : 40%');
    expect(htmlAttecoubeBingerville).toContain('Fonctionnement : 22%');
    expect(htmlAttecoubeBingerville).toContain('Investissement : 78%');
    expect(htmlAttecoubeBingerville).toContain('517 785 296 FCFA');
    expect(htmlAttecoubeBingerville).toContain('Loi-de-Finances-2026.pdf#page=207');
    expect(htmlAttecoubeBingerville).not.toContain('Écart non calculable');
    expect(htmlAttecoubeBingerville).not.toContain('NaN');
    expect(htmlAttecoubeBingerville).not.toContain('undefined');

    // 5. Deux communes avec lignes LFI vérifiées : Agboville (876 802 183, p. 206) / Bingerville (1 017 785 296, p. 207)
    const htmlAgbovilleBingerville = renderPair(agboville, bingerville);
    expect(htmlAgbovilleBingerville).toContain('1 017 785 296 FCFA');
    expect(htmlAgbovilleBingerville).toContain('Loi-de-Finances-2026.pdf#page=207');
    expect(htmlAgbovilleBingerville).not.toContain('Écart non calculable');
    expect(htmlAgbovilleBingerville).not.toContain('0 FCFA');
    expect(htmlAgbovilleBingerville).not.toContain('NaN');
    expect(htmlAgbovilleBingerville).not.toContain('undefined');
  });

  it('LOT 5 & 6 : affiche les rapprochements DGMP TO_VERIFY comme « à vérifier », signale la couverture partielle de Tiassalé, masque les CA non publiés et nettoie tous les exports publics', () => {
    const tiassaleCa2024: AdministrativeAccount = {
      id: 'ca-tiassale-2024',
      institution_id: 'inst-com-tiassale',
      institution_type: 'COMMUNE',
      institution_name: 'Mairie de Tiassalé',
      fiscal_year: 2024,
      status: 'PUBLISHED',
      operating_planned: 618_000_000,
      operating_realized: 726_260_304,
      operating_revenue_realized: 883_184_725,
      investment_planned: 389_841_000,
      investment_realized: 332_995_454,
      investment_revenue_realized: 333_151_833,
      total_planned: 1_007_841_000,
      total_realized: 1_059_255_758,
      total_revenue_collected: 1_216_336_558,
      total_expenditure_engaged: 1_059_255_758,
      surplus_or_deficit: 0,
      arithmetic_difference: 157_080_800,
      reconciliation_status: 'SOURCE_ANOMALY',
      source_document: 'COMMUNE DE TIASSALE — Compte administratif 2024',
      verification_status: 'TO_VERIFY',
      notes:
        'Suivi interne : CA 2024 officiel transmis et exploité par SuiviBudget. Ne pas exposer cette note technique.',
      import_provenance: {
        import_id: 'import-internal-ca-tiassale',
        precision: { total_realized: 'EXACT' },
      },
      operations: [
        {
          id: 'op-t-1',
          ca_id: 'ca-tiassale-2024',
          institution_id: 'inst-com-tiassale',
          fiscal_year: 2024,
          operation_reference: 'OP-T1',
          title: 'Travaux école primaire 1',
          sector: 'Éducation',
          planned_amount: 24_000_000,
          executed_amount: 14_000_000,
          notes: 'Suivi interne : ligne op 1',
          procurement_match: {
            id: 'm-t-1',
            procurement_object: 'École primaire 1',
            contractor: 'ENTREPRISE TEST',
            award_amount: 14_000_000,
            match_level: 'STRONG',
            verification_status: 'TO_VERIFY',
            source: 'DGMP',
            notes: 'Suivi interne : match 1',
          },
        },
        {
          id: 'op-t-2',
          ca_id: 'ca-tiassale-2024',
          institution_id: 'inst-com-tiassale',
          fiscal_year: 2024,
          operation_reference: 'OP-T2',
          title: 'Travaux santé 2',
          sector: 'Santé',
          planned_amount: 24_000_000,
          executed_amount: 13_263_660,
          procurement_match: {
            id: 'm-t-2',
            procurement_object: 'Centre de santé 2',
            contractor: 'ENTREPRISE SANTE',
            award_amount: 13_263_660,
            match_level: 'PARTIAL',
            verification_status: 'TO_VERIFY',
            source: 'DGMP',
          },
        },
        {
          id: 'op-t-3',
          ca_id: 'ca-tiassale-2024',
          institution_id: 'inst-com-tiassale',
          fiscal_year: 2024,
          operation_reference: 'OP-T3',
          title: 'Hydraulique villageoise 3',
          sector: 'Hydraulique',
          planned_amount: 24_000_000,
          executed_amount: 13_000_000,
        },
      ],
      created_at: '2026-09-29T11:24:30Z',
      updated_at: '2026-10-04T17:03:30Z',
    };

    expect(isProcurementMatchPendingVerification(tiassaleCa2024.operations[0].procurement_match)).toBe(true);
    expect(isProcurementMatchPendingVerification({ match_level: 'STRONG', verification_status: 'VERIFIED' })).toBe(false);

    ADMINISTRATIVE_ACCOUNTS_DATA.splice(0, ADMINISTRATIVE_ACCOUNTS_DATA.length, tiassaleCa2024);

    // 1. Tiassalé CA 2024 rendu citoyen : couverture partielle explicite, matches TO_VERIFY jamais en vert vérifié, aucune note interne
    const tiassaleHtml = decodeHtml(
      renderToStaticMarkup(<AdministrativeAccountView institution={getCommune('inst-com-tiassale')} onOpenDocRequest={() => {}} />)
    );
    expect(tiassaleHtml).toContain('Couverture partielle des investissements');
    expect(tiassaleHtml).toContain('3 opérations sont documentées');
    expect(tiassaleHtml).toContain('40 263 660 FCFA');
    expect(tiassaleHtml).toContain('332 995 454 FCFA');
    expect(tiassaleHtml).toContain("ne couvrent pas l'ensemble des dépenses d'investissement");
    expect(tiassaleHtml).toContain('Rapprochement DGMP à vérifier');
    expect(tiassaleHtml).toContain('Rapprochement Partiel — à vérifier');
    expect(tiassaleHtml).not.toContain('Marché DGMP Retrouvé');
    expect(tiassaleHtml).not.toContain('Suivi interne');
    expect(tiassaleHtml).not.toContain('Ne pas exposer');

    // 2. Bingerville & Abobo (aucun CA PUBLISHED) : ne jamais exposer de dossier non publié
    const bingervilleCaHtml = decodeHtml(
      renderToStaticMarkup(<AdministrativeAccountView institution={getCommune('inst-com-bingerville')} onOpenDocRequest={() => {}} />)
    );
    expect(bingervilleCaHtml).toMatch(/non disponible dans le référentiel public/i);
    expect(bingervilleCaHtml).not.toContain('2 536 937 245');

    const aboboCaHtml = decodeHtml(
      renderToStaticMarkup(<AdministrativeAccountView institution={getCommune('inst-com-abobo')} onOpenDocRequest={() => {}} />)
    );
    expect(aboboCaHtml).toMatch(/non disponible dans le référentiel public/i);
    expect(aboboCaHtml).not.toContain('5 908 280 159');

    // 3. LOT 6 — Tous les exports publics exempts des 5 chaînes internes interdites
    const caJson = buildPublicAdministrativeAccountJson(tiassaleCa2024);
    const caOpsCsv = buildCaOperationsCsvContent(tiassaleCa2024);
    const bpJson = exportLocalBudgetsToJson(mergePublishedLocalBudgets([]));
    const bpCsv = exportLocalBudgetsToCsv(mergePublishedLocalBudgets([]));
    const instBudgetJson = exportInstitutionBudget(getCommune('inst-com-cocody'), 'JSON');
    const instBudgetCsv = exportInstitutionBudget(getCommune('inst-com-cocody'), 'CSV');

    for (const payload of [caJson, caOpsCsv, bpJson, bpCsv, instBudgetJson, instBudgetCsv]) {
      for (const marker of FORBIDDEN_PUBLIC_EXPORT_MARKERS) {
        expect(payload).not.toContain(marker);
      }
    }

    const parsedCa = JSON.parse(caJson) as Record<string, unknown>;
    expect(parsedCa.public_note).toBeNull();
    expect(parsedCa.operations_count).toBe(3);
    expect(parsedCa).not.toHaveProperty('notes');
    expect(parsedCa).not.toHaveProperty('import_provenance');
    expect(parsedCa).not.toHaveProperty('source_document_id');
  });
});
