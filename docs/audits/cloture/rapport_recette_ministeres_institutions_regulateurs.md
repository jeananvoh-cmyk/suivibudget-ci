# Rapport Final — Recette Transversale Ciblée : Ministères (35), Institutions (Annexe 7), ARTCI & ANARE-CI

- **Date :** 2026-11-29
- **Dépôt :** `jeananvoh-cmyk/suivibudget-ci` ([workspace](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci))
- **Branche PR #89 contrôlée :** `fix/municipal-budget-display-reliability` — SHA `c7c9f0b009063114cc67a92cb777553ee394a8ed` (**intacte, 0 régression**)
- **Branche dédiée de correctifs (anomalies préexistantes hors périmètre PR #89) :** `fix/spotlight-routing-and-institution-ui-consistency` — SHA `7e4dc823820caf4344c7de4043d4c047f3f8a779` (sur `origin/master` `b9737c1abc487a60ade16796548e018e9e904805`, **poussée sur `origin` sans merge**)
- **Audit de clôture indépendant :** **`VICTORY CONFIRMED`** ([victory_auditor_1/handoff.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/ecd425af-c24c-4c24-b1be-46bddf98069c/scratch/.agents/teamwork/victory_auditor_1/handoff.md))

---

## 1. Tableau de Synthèse (Livrable Obligatoire)

| Périmètre | Déjà audité | Preuves réutilisées | Contrôles nouveaux | Anomalies | État |
|---|---|---|---|---|---|
| **Ministères (35)** | PR #25, #26, #27, #28, #31 (`eda34b4`), #41, #42, #58 (`18dba91`), #68 (`ae0fdcf`), #87 (`1b7a4cb`) — 34 sections LFI Art. 14–15, 161 programmes DPPD-PAP, C2D, Décret 2026-84, MMPE pilote (`gov-008`), 10 portefeuilles `WITHHELD` | **`VALIDÉ ANTÉRIEUREMENT`** pour l'intégrité des montants LFI, la section partagée `229` (`gov-009`/`gov-035`), le pilote MMPE, les C2D et les 10 portefeuilles retenus *(non re-audité documentairement)* | 11 suites `ministry*.test.ts` + `publicBudgetExports2026` + `institutionReconciliationE2E` + `npm run build` PASS sur `c7c9f0b` ; recette Playwright locale `vite preview` (`35` cartes, parité 6/29, MMPE 10 progs, `gov-035`/`009`, `gov-002` Art. 15, `gov-001`, `gov-007`/`024`, CSV 281/161, exports fiche CSV/JSON, mobile `390×844`, 0 erreur console) + vérifs post-fix Spotlight | **0 régression PR #89**.<br>**A1 (P1 préexistant)** : routage/filtre Spotlight vers `/institutions/ministeres` → **corrigé & vérifié** sur branche dédiée (`144a3c7`).<br>**A2 (`gov-007`/`gov-024`)** : écart carte vs modale (`Montant historique enregistré — TO_VERIFY`) confirmé comme réserve documentaire intentionnelle + divulgation progressive (`compact`). | **`VALIDÉ`** *(PR #89 sans régression ; A1 corrigé sur branche dédiée ; données/rapprochement **`VALIDÉ ANTÉRIEUREMENT`**)* |
| **Institutions** | PR #29, #31 (`eda34b4`), #38 (Annexe 7 89/89 p. `120 267 274 548 FCFA`), #55, #56 (`a915c51`), #58 (`18dba91`), #77, #87 (`1b7a4cb`) — 14 fiches, 13 LFI, HABG/IGE (sec. 103), CESEC, Cour Suprême | **`VALIDÉ ANTÉRIEUREMENT`** pour les 13 totaux LFI, 14 chapitres Annexe 7, non-additivité HABG/IGE (`13003`/`13004`), écart CESEC (`107 562 492 FCFA`), Cour Suprême `null` et neutralisation ventilations F/I *(non re-audité documentairement)* | Suites `institution2026ProvenanceGate`, `institution2026PdfBreakdownGate`, `institutionLfiDocumentaryEvidence`, `institutionReconciliationE2E`, `budgetBreakdownIntegrityGate`, `publicBudgetExports2026` + `npm run build` PASS sur `c7c9f0b` ; recette Playwright locale (`14` fiches, filtres, CESEC LFI vs Annexe 7, HABG/IGE, Cour Suprême `Non documenté`, AssNat 8 lignes, exports CSV/JSON sans notes internes, sous-onglets, mobile `390×844`) + vérifs post-fix | **0 régression PR #89**.<br>**A1 (P1 préexistant)** : Spotlight `leader_name` (`Aka Aouélé`) & routage ; **A4 (P3 préexistant)** : badge Header `13` vs `14` ; **A5 (P3 préexistant)** : libellé `"pour cette collectivité"` → tous **corrigés & vérifiés** sur branche dédiée (`144a3c7`, `7e4dc82`). | **`VALIDÉ`** *(PR #89 sans régression ; A1/A4/A5 corrigés sur branche dédiée ; données/Annexe 7 **`VALIDÉ ANTÉRIEUREMENT`**)* |
| **ARTCI** | PR #31 (`eda34b4`), #39 (Annexe 6 ASS), #40, #43 (`6563542`), #58 (`18dba91`) — isolation `aai-artci`, `reference.amount_fcfa: null`, barrière `REGULATORY_AUTHORITIES_BUDGET_LINES` | **`VALIDÉ ANTÉRIEUREMENT`** pour le retrait des montants historiques non prouvés, l'absence de lignes budgétaires inventées et le maintien en attente documentaire *(non élargi aux EPN)* | `regulator2026ProvenanceGate`, `budgetBreakdownIntegrityGate`, `institutionReconciliationE2E` + `npm run build` PASS sur `c7c9f0b` ; recette Playwright locale `/institutions/regulateurs` (carte & modale `Non documenté`, zéro `0 FCFA`, notice attente documentaire explicite, 0 ligne, exports CSV/JSON `UNKNOWN`, CAIDP, sous-onglets, mobile `390×844`) + vérifs post-fix | **0 régression PR #89**.<br>**A1 (P1 préexistant)** : absent de Spotlight ; **A3 (P2 latent préexistant)** : `useMemo` sans `baseAuthorities` ; **A5 (P3 préexistant)** : libellé `"pour cette collectivité"` → tous **corrigés & vérifiés** sur branche dédiée (`144a3c7`, `7e4dc82`). | **`VALIDÉ`** *(attente documentaire officielle préservée, sans estimation ; PR #89 sans régression ; A1/A3/A5 corrigés sur branche dédiée)* |
| **ANARE-CI** | PR #31 (`eda34b4`), #39 (Annexe 6 ASS), #40, #43 (`6563542`), #58 (`18dba91`) — isolation `aai-anare`, `reference.amount_fcfa: null`, barrière `REGULATORY_AUTHORITIES_BUDGET_LINES` | **`VALIDÉ ANTÉRIEUREMENT`** pour le retrait des montants historiques non prouvés, l'absence de lignes budgétaires inventées et le maintien en attente documentaire *(non élargi aux EPN)* | `regulator2026ProvenanceGate`, `budgetBreakdownIntegrityGate`, `institutionReconciliationE2E` + `npm run build` PASS sur `c7c9f0b` ; recette Playwright locale `/institutions/regulateurs` (recherche `ANARE`, carte & modale `Non documenté`, zéro `0 FCFA`, notice attente documentaire explicite, 0 ligne, exports CSV/JSON `UNKNOWN`, CAIDP, sous-onglets, mobile `390×844`) + vérifs post-fix Spotlight | **0 régression PR #89**.<br>**A1 (P1 préexistant)** : absent de Spotlight ; **A3 (P2 latent préexistant)** : `useMemo` sans `baseAuthorities` ; **A5 (P3 préexistant)** : libellé `"pour cette collectivité"` → tous **corrigés & vérifiés** sur branche dédiée (`144a3c7`, `7e4dc82`). | **`VALIDÉ`** *(attente documentaire officielle préservée, sans estimation ; PR #89 sans régression ; A1/A3/A5 corrigés sur branche dédiée)* |

---

## 2. Étape 1 — Inventaire de l'Existant et Matrice de Réutilisation des Preuves

Produite intégralement avant toute exécution de nouveaux tests dans [R1_INVENTORY_MATRIX.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/9e0c66e3-c417-454b-a487-da7395b6e9fe/scratch/.agents/teamwork/orchestrator/R1_INVENTORY_MATRIX.md) :

| Parcours | Travail antérieur | Commit / PR | Tests déjà réussis | Preuve réutilisable | Contrôle restant |
|---|---|---|---|---|---|
| **Ministères (35) — LFI 2026 (34 sections), 161 progs DPPD-PAP, C2D, Décret 2026-84, 10 `WITHHELD`** | Lots 2–5, réconciliation 35 portefeuilles (`CLOTURE_35_PORTEFEUILLES_34_SECTIONS.md`), unification `BudgetReferenceHeader` (`RAPPORT_CLOTURE_PR58.md`) | PR #25–#31 (`eda34b4`), #41, #42, #58 (`18dba91`), #68, #87 (`1b7a4cb`) | 11 suites `ministry*.test.ts`, `lot5*`, `pilotMinistries`, `pipeline`, `institutionReconciliationE2E` — PASS dans `npm test` (82/82) à `c7c9f0b` | **`VALIDÉ ANTÉRIEUREMENT`** (données LFI, section 229 non dupliquée, MMPE pilote, C2D, `WITHHELD`) | Recette navigateur post-`d2b09d9`/`c7c9f0b` + suites ciblées sur `/institutions/ministeres` (35 cartes, modales MMPE/sec. 229/Art. 15/`gov-007`/`gov-024`, exports, mobile, console) |
| **Institutions (14) & Annexe 7 — Sections LFI vs dotations directes, HABG/IGE, CESEC, Cour Suprême** | Audit Annexe 7 89/89 p., audit 14 fiches LFI, neutralisation F/I & lignes HABG/IGE (`ANNEXE7_DOTATIONS_2026_RAPPROCHEMENT.md`, `CONTROLE_PDF_LFI_ANNEXE7_14_FICHES.md`) | PR #29, #31 (`eda34b4`), #38, #55, #56 (`a915c51`), #58 (`18dba91`), #87 | `institution2026PdfBreakdownGate`, `institution2026ProvenanceGate`, `institutionBudgetIntegrity`, `institutionLfiDocumentaryEvidence`, `institutionReconciliationE2E` — PASS à `c7c9f0b` | **`VALIDÉ ANTÉRIEUREMENT`** (13 totaux LFI, 14 chapitres Annexe 7, non-additivité HABG/IGE, écart CESEC, Cour Suprême `null`) | Recette navigateur post-`d2b09d9`/`c7c9f0b` sur `/institutions/grandes-institutions` (14 fiches, badge Header, CESEC, HABG/IGE, Cour Suprême, AssNat, exports, notes internes, mobile, console) |
| **ARTCI (`aai-artci`) & ANARE-CI (`aai-anare`) (et 7 AAI)** | Retrait montants non prouvés, audit Annexe 6 ASS (`RAPPROCHEMENT_7_AUTORITES_ANNEXE6.md`), barrières `REGULATORY_AUTHORITIES_BUDGET_LINES` & `REGULATOR_2026_DOCUMENTED_SCOPES` | PR #31 (`eda34b4`), #39, #40, #43 (`6563542`), #58 (`18dba91`) | `regulator2026ProvenanceGate`, `budgetBreakdownIntegrityGate` (P2 #4), `institutionReconciliationE2E` — PASS à `c7c9f0b` | **`VALIDÉ ANTÉRIEUREMENT`** (isolation 7 AAI, `reference.amount_fcfa: null`, zéro ligne inventée, maintien attente doc) | Recette navigateur complète `/institutions/regulateurs` (filtres, `useMemo` `baseAuthorities`, ARTCI & ANARE-CI `Non documenté`, zéro EPN, exports, CAIDP, mobile, console) |
| **Exports Open Data & Recherche `SpotlightSearchModal`** | Validation CSV 281 lignes, durcissement CSV/JSON, modifs PR #89 `d2b09d9`/`c7c9f0b` (`budgets-entites-2026.csv`, `SpotlightSearchModal.tsx`, `institutionBudgetHelper.ts`) | PR #31, #47, #58, #68, PR #89 (`d2b09d9`, `c7c9f0b`) | `publicBudgetExports2026`, `exportIntegrityHardening`, `municipalFinancialJourneyRecette` — PASS à `c7c9f0b` | **`VALIDÉ ANTÉRIEUREMENT`** (structure 281 lignes CSV, garde-fous export) | Contrôle live `SpotlightSearchModal` (ministères, institutions par `leader_name`, ARTCI/ANARE-CI) + exports individuels CSV/JSON sans fuite de notes internes |
| **Périmètre communal (201 communes, Comparateur, BP 46/47/48, CA 2024)** *(hors réexécution)* | [rapport_audit_pr89.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/rapport_audit_pr89.md), [rapport_recette_pr89_p0_p1.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/rapport_recette_pr89_p0_p1.md), [rapport_recette_transversale_pr89.md](./rapport_recette_transversale_pr89.md) | PR #89 (`2641657`, `6c5d280`, `c7c9f0b`) | `82/82` fichiers (`1 026` tests), CI `verify` PASS, 4 captures Preview + 6 exports | **`VALIDÉ`** (sur `c7c9f0b`) | Aucun — hors réexécution (non dupliqué) |

---

## 3. Étape 6 — Analyse d'Impact des Changements Récents PR #89 (`c7c9f0b`)

Vérifié statiquement et empiriquement (`19/19` suites Vitest ciblées [`162/162` tests], `npm run build`, et recette Playwright locale `vite preview` avec 21 captures + 10 exports sur `c7c9f0b`) :
- [MinistryBudgetHeader.tsx](../../../src/components/institutions/MinistryBudgetHeader.tsx), [institutionBudgetHelper.ts](../../../src/utils/institutionBudgetHelper.ts), [formatters.ts](../../../src/utils/formatters.ts), [dataStore.ts](../../../src/services/dataStore.ts), [AdministrativeAccountView.tsx](../../../src/components/AdministrativeAccountView.tsx), [LocalBudgetHistoryView.tsx](../../../src/components/LocalBudgetHistoryView.tsx), [SpotlightSearchModal.tsx](../../../src/components/SpotlightSearchModal.tsx), [budgets-entites-2026.csv](../../../public/data/budgets-entites-2026.csv) : **0 régression introduite par la PR #89** sur Ministères (35), Institutions (14 / Annexe 7), ARTCI et ANARE-CI.
- Les ajustements `APPROXIMATE` / `NO_NOMINATIVE_LFI_LINE` restent strictement bornés aux collectivités locales (`MAIRIE`/`REGION`/`DISTRICT`).
- Les protections anti-exposition des notes internes dans les interfaces et exports CSV/JSON fonctionnent sur l'ensemble des périmètres (`0` fuite sur les 10 exports contrôlés).
- [CommuneComparatorModal.tsx](../../../src/components/CommuneComparatorModal.tsx) n'est monté que sur [MunicipalitiesPage.tsx](../../../src/pages/institutions/MunicipalitiesPage.tsx) (aucun mélange entre périmètres).

---

## 4. Étape 7 — Anomalies Constatées et Corrections Ciblées (P0–P3)

Aucune PR ou branche existante (vérification sur 83 branches distantes, 40 dernières PR et issues ouvertes #32/#34) ne corrigeait les anomalies ci-dessous. Toutes étant **préexistantes (hors périmètre PR #89)**, la PR #89 a été conservée strictement intacte et les correctifs ont été isolés sur la branche dédiée **`fix/spotlight-routing-and-institution-ui-consistency`** (issue d'`origin/master`, poussée sur `origin` sans merge) :
- Commit `144a3c7` : `fix(spotlight,institutions): route Spotlight selections, sync filters, fix header count and history scope labels`
- Commit `7e4dc82` : `test(spotlight,institutions): add targeted regression tests for A1, A3, A4, A5`

| ID | Gravité | Parcours précis | Cause | Correction / Branche | Tests & Preuves |
|---|---|---|---|---|---|
| **A1** | **P1** | `SpotlightSearchModal` → Ministères, Institutions (`leader_name` ex. `Aka Aouélé`), Régulateurs (`ARTCI`, `ANARE-CI`) et routage inter-sections | Préexistant : `SpotlightSearchModal.tsx:60` utilisait des clés inexistantes (`president_name`/`title`/`description`) et omettait `REGULATORY_AUTHORITIES_DATA` ; `App.tsx:380-399` n'avait pas de 2e paramètre `section` sur `handleTabChange` ; `InstitutionsPage.tsx:23-26` ignorait `searchQuery` et ne synchronisait pas `annuaireView` | Corrigé dans `144a3c7` sur `fix/spotlight-routing-and-institution-ui-consistency` (indexation `leader_name`/`leader_title`/`mission_summary`/`info_officer_name`, ajout `REGULATORY_AUTHORITIES_DATA`, routage explicite des 5 types, propagation `initialSearchQuery`, synchro `onSectionChange`) | `spotlightSearchModal.test.tsx` (3 tests), `npm test` `82/82` (`1015/1015`), captures Playwright post-fix (`2026-11-29-02` à `05`) |
| **A2** | **P2** *(constat visuel — non-bug documentaire)* | Ministères `gov-007` (Économie/Finances) & `gov-024` (Éducation Nationale) : carte liste vs onglet `Budget 2026` en modale | Préexistant & intentionnel : `WITHHELD_MINISTRY_PORTFOLIO_IDS` (`10` portefeuilles verrouillés) exclut `gov-007`/`gov-024`, et `institutionLfiDocumentaryEvidence.test.ts` asserte `NOT_DOCUMENTED` + l'écart avec `official.budget_fcfa`. La carte (`compact`) masque les `supplements`, tandis que la modale divulgue le montant historique sous statut explicite `TO_VERIFY` | Aucune donnée financière modifiée (conforme gouvernance) | Captures `03_gov007_modal_discrepancy.png`, `03b_gov024_modal_discrepancy.png`, `institutionLfiDocumentaryEvidence.test.ts` (PASS) |
| **A3** | **P2** *(latent)* | `/institutions/regulateurs` — `RegulatoryAuthoritiesPage` rafraîchissement asynchrone du store | Préexistant : `RegulatoryAuthoritiesPage.tsx:128` omettait `baseAuthorities` dans les dépendances du `useMemo` de `filteredAuthorities` | Corrigé dans `144a3c7` sur `fix/spotlight-routing-and-institution-ui-consistency` (`[baseAuthorities, searchQuery, selectedCategory]`) | `regulatoryAuthoritiesPage.test.tsx` (1 test) + sonde Challenger |
| **A4** | **P3** | Header menu `Budgets` → `Institutions de la République` | Préexistant : `Header.tsx:137` codait `13` en dur au lieu de `NATIONAL_INSTITUTIONS_DATA.length` (`14`) | Corrigé dans `144a3c7` (`{NATIONAL_INSTITUTIONS_DATA.length}`) | `headerAndHistoryLabels.test.tsx` + capture `2026-11-29-01-header-badge-14.png` |
| **A5** | **P3** | Modale Institutions / Régulateurs (`AssNat`, `ARTCI`, `ANARE-CI`) → `Historique & Traçabilité` | Préexistant : `LocalBudgetHistoryView.tsx:170,279` affichait `"pour cette collectivité"` pour toute entité `type !== 'MINISTERE'` | Corrigé dans `144a3c7` via helper `getEntityScopeLabel(type)` | `headerAndHistoryLabels.test.tsx` + sonde Challenger (7 types) + captures `05-history-artci.png`, `06-history-assnat.png` |

### Cas limites UX mineurs non bloquants (suivi optionnel ultérieur)
1. **Recherche `"Mairie du Plateau"` dans Spotlight** (préexistant, périmètre communal) : `officialDataFromCsv.ts` stocke `"Mairie de Le Plateau"` (`"Plateau"` fonctionne). Non touché pour ne pas interférer avec PR #89.
2. **Re-sélection identique dans Spotlight après effacement manuel du filtre local** : sans changement de section, `App.searchQuery` et `annuaireView` restent inchangés (améliorable via un nonce de sélection).
3. **Sensibilité aux accents de la recherche locale** (`NationalInstitutionsPage` / `MinistriesPage`) : `"cour supreme"` sans accent renvoie 0 carte localement alors que Spotlight la trouve.

---

## 5. Vérifications Indépendantes & Gouvernance

Vérifié de manière indépendante par le **Victory Auditor** ([victory_auditor_1/handoff.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/ecd425af-c24c-4c24-b1be-46bddf98069c/scratch/.agents/teamwork/victory_auditor_1/handoff.md)) :
- **Branche PR #89 (`fix/municipal-budget-display-reliability` @ `c7c9f0b009063114cc67a92cb777553ee394a8ed`, checkout local restauré) :**
  - `npm test` : **PASS** (`82/82` fichiers, `1 026/1 026` tests)
  - `npm run build` : **PASS** (`1 772` modules)
  - `npm run build:review` : **PASS** (`39` modules)
- **Branche dédiée (`origin/fix/spotlight-routing-and-institution-ui-consistency` @ `7e4dc823820caf4344c7de4043d4c047f3f8a779`) :**
  - 3 suites de régression ciblées : **PASS** (`3/3` fichiers, `7/7` tests)
  - `npm test` : **PASS** (`82/82` fichiers, `1 015/1 015` tests)
  - `npm run build` : **PASS** (`1 772` modules)
  - `npm run build:review` : **PASS** (`39` modules)
- **Gouvernance :**
  - Aucun merge effectué.
  - Aucun déploiement Production.
  - Aucune migration ni écriture sur Supabase Production.
  - Aucune modification dans `src/data/`, `public/data/` ou `supabase/` (`git diff origin/master..7e4dc82 -- supabase/ src/data/ public/data/` vide).
  - ARTCI et ANARE-CI conservés en `null` / `UNKNOWN` / `Non documenté` (attente documentaire officielle préservée, aucun élargissement aux EPN).
  - Les 3 éléments locaux non suivis préexistants (`.agents/`, `scripts/adversarial-stress-m4-rep.mjs`, `scripts/adversarial-stress-m4.mjs`) restent non indexés et intacts.

---

## 6. Bilan de Clôture & Niveau de Confiance

- **Travaux déjà couverts réutilisés (`VALIDÉ ANTÉRIEUREMENT`) :** Rapprochements LFI Art. 14–15 (35 ministères / 34 sections / 161 programmes / C2D / Décret 2026-84), Annexe 7 (14 institutions, 89/89 pages), Annexe 6 (isolation 7 régulateurs dont ARTCI et ANARE-CI), et recette transversale communale PR #89 (`c7c9f0b`).
- **Contrôles réellement nouveaux (`VALIDÉ`) :** 19 suites Vitest ciblées (`162/162`), recette Playwright locale complète sur `c7c9f0b` (21 captures + 10 exports CSV/JSON + desktop & mobile `390×844` + 0 erreur console), correctifs A1/A3/A4/A5 avec 3 nouvelles suites de régression et 6 captures post-fix sur branche dédiée, plus ré-exécution indépendante complète sur les 2 branches.
- **Défauts restant à corriger :** **0 régression sur PR #89** ; 4 anomalies préexistantes déjà corrigées et poussées sur `fix/spotlight-routing-and-institution-ui-consistency` (en attente de votre décision d'ouverture de PR) ; suivi documentaire ARTCI/ANARE-CI et 3 cas limites UX mineurs non bloquants.
- **Niveau de confiance de la recette :** **Élevé**.

### Dossiers sources complets (équipe Teamwork)
- [R1_INVENTORY_MATRIX.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/9e0c66e3-c417-454b-a487-da7395b6e9fe/scratch/.agents/teamwork/orchestrator/R1_INVENTORY_MATRIX.md)
- [orchestrator/handoff.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/9e0c66e3-c417-454b-a487-da7395b6e9fe/scratch/.agents/teamwork/orchestrator/handoff.md)
- [victory_auditor_1/handoff.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/ecd425af-c24c-4c24-b1be-46bddf98069c/scratch/.agents/teamwork/victory_auditor_1/handoff.md)
- [sentinel/handoff.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/9e0c66e3-c417-454b-a487-da7395b6e9fe/scratch/.agents/teamwork/sentinel/handoff.md)

