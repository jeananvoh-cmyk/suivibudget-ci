# Registre des Réserves Corrigées et Suivies — SuiviBudget Côte d’Ivoire

- **Date de mise à jour :** 2 décembre 2026 (`21:46Z`, post-fusion autorisée et recette live Production)
- **Intégration `master` :** [PR #89](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89) → `35b29195` | [PR #90](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90) → `fe2f0207` | [PR #91](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91) → **`6b4e3fc8`** (Production Vercel `8238855838`, `assets/index-DyaSSNxV.js`) | [PR #92](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/92) (documentation finale)
- **Convention de statut :**
  - `DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION` : fusionnée sur `master`, CI `verify` `SUCCESS`, vérifiée en direct sur `https://suivibudget.vercel.app/` (`6b4e3fc8`).
  - `LEVÉE` : contrôle réalisé et validé sans modification Production restante.
  - `EXTERNE / DOCUMENTAIRE` : dépendance institutionnelle externe, affichée honnêtement dans l’interface sans invention de données.
  - `OUVERTE (ACTION PROPRIÉTAIRE)` : requiert une intervention directe du propriétaire (registrar DNS `.ci` / Dashboard Vercel ou Supabase).

---

## 1. Réserves Financières et Communales (Étape 2)

| ID | Collectivité / Périmètre | Anomalie / Réserve initiale | Correction déployée (`PR #89` → `35b29195`) | Preuve live Production (`6b4e3fc8` / `8238855838`) | Statut au 2026-12-02 |
|---|---|---|---|---|---|
| **FIN-01** | **Cocody — BP 2026 approximatif & provenance secondaire** | `19 764 660 000 FCFA` (source presse avec incohérence d’unité) écrasé en Production par la ligne Supabase `local_budgets` marquée `EXACT`. | `src/data/localBudgetsReferential.ts` + `src/data/officialPrimitiveBudgets.ts` : `19_700_000_000` (`APPROXIMATE`), ventilation `null`, affichage `Environ 19,7 Milliards FCFA` + encart ambre ; `mergePublishedLocalBudgets()` immunisé contre l’écrasement distant `EXACT`. | Avant fusion (`b9737c1`) : [prod_02_cocody_pre_merge.png](./evidence_production_20261202/prod_02_cocody_pre_merge.png). **Après fusion (`6b4e3fc8`) :** `cocodyCardHasApprox: true`, `cocodyCardHasWrongExact: false`, `cocodyModalHasApprox: true`, [post_01_cocody_live.png](./evidence_production_20261202/post_01_cocody_live.png). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |
| **FIN-02** | **Cocody — Export JSON CA 2024 sans SHA-256 (R2)** | L’export JSON CA 2024 Cocody retournait `source_document_sha256: null`. | `src/components/AdministrativeAccountView.tsx` : résolution `source_document_sha256` via `findMatchingCADocument()` / `dataStore.getDocuments()`. | Export JSON téléchargé en direct en Production ([post_cocody_ca2024_live.json](./evidence_production_20261202/post_cocody_ca2024_live.json), `50 508` octets) : `SHA-256 = 941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf`, `0` `"Suivi interne"`. | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |
| **FIN-03** | **Bingerville — Cohérence versions BP 2026 V1 vs V2** | Risque d’inversion de `is_current_version` entre V2 courante (`4 046 222 000 FCFA`, 28/01/2026) et V1 archivée (`4 144 682 000 FCFA`, 20/11/2025). | `src/data/localBudgetsReferential.ts` (`b9ee5da`) : priorité au drapeau local curé `is_current_version` (V2=`true`, V1=`false`) sans fusion de montants contradictoires. | Vérifié en direct en Production (`bingervilleHasV2: true`, `bingervilleHasV1: true`, `bingervilleHasSuiviInterne: false`) + `localBudgetSecurityAndMerge.test.tsx` (`8/8`). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |
| **FIN-04** | **Bingerville — Lien PDF LFI 2026 vers la page 207** | Vérifier le lien explicite `#page=207` pour la dotation LFI (`1 017 785 296 FCFA`, action `78016001901`). | `src/data/lfiLocalGrants2026.ts` (`lfi_pdf_page: 207`), `MinistryBudgetHeader.tsx:168`, `CommuneComparatorModal.tsx:194`. | Vérifié en direct en Production : `https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf#page=207` en fiche Bingerville et en comparateur + PDF DGBF `HTTP 200 OK` (`13,7 Mo`). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |
| **FIN-05** | **Tiassalé — BP 2026 approximatif & CA 2024 (faux `+0 FCFA`, R1)** | Vignette CA 2024 archivée (`SOURCE_ANOMALY`) affichait `+0 FCFA` dans `LocalBudgetHistoryView.tsx`. | `src/utils/budgetCalculations.ts` (`isClosingResultUnconfirmed()`) partagé entre `AdministrativeAccountView.tsx` et `LocalBudgetHistoryView.tsx`. | Vérifié en direct en Production : `tiassaleHasUnconfirmed: true` (`Résultat de clôture à confirmer`), `tiassaleHasFakeZero: false`, [post_02_tiassale_history_live.png](./evidence_production_20261202/post_02_tiassale_history_live.png). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |
| **FIN-06** | **Notes internes & rapprochements DGMP dans UI/exports** | Risque de fuite des notes `"Suivi interne"` (Tiassalé) dans l’UI ou les exports CSV/JSON. | Filtrage `isInternalTechnicalNote()` et liste blanche stricte dans `localBudgetsReferential.ts` et `AdministrativeAccountView.tsx` + statut `TO_VERIFY` sur marchés DGMP. | Vérifié en direct en Production : `0` occurrence `"Suivi interne"` dans l’UI et dans les 2 exports live ([post_cocody_ca2024_live.json](./evidence_production_20261202/post_cocody_ca2024_live.json), [post_tiassale_hist_live.json](./evidence_production_20261202/post_tiassale_hist_live.json)). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |
| **FIN-07** | **Comparateur LFI — Cocody, Abobo, Yopougon** | Vérifier l’affichage `Non documenté` + `Écart non calculable` sans montant inventé. | `src/components/CommuneComparatorModal.tsx` + `src/utils/institutionBudgetHelper.ts` (`pdf_page: 207`). | Vérifié en direct en Production (`comparatorHasNonDoc: true`, `comparatorHasEcartNonCalc: true`, liens `#page=207`), [post_03_comparator_live.png](./evidence_production_20261202/post_03_comparator_live.png). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |

---

## 2. Réserves Navigation, Spotlight et Cohérence UI (`PR #90` → `fe2f0207`)

| ID | Périmètre | Correction déployée | Preuve live Production (`6b4e3fc8`) | Statut au 2026-12-02 |
|---|---|---|---|---|
| **UI-01 (A1)** | **Spotlight — Indexation régulateurs & routage/filtres** | Indexation `REGULATORY_AUTHORITIES_DATA`, routage `MAIRIE`/`REGION`/`NATIONAL`/`REGULATOR`/`MINISTER`, synchronisation `initialSearchQuery`. | Vérifié en direct en Production : `spotlightHasRegulatorsSection: true`, clic `ARTCI` route sur `https://suivibudget.vercel.app/institutions/regulateurs`. | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |
| **UI-02 (A3/A4)** | **Compteur `Header` (`14`) & libellés de portée historique** | `Header.tsx` dynamique (`NATIONAL_INSTITUTIONS_DATA.length = 14`) ; `getEntityScopeLabel(type)` dans `LocalBudgetHistoryView.tsx`. | Vérifié en direct en Production : `headerHas14: true`, `headerHasOld13: false`, `artciHistoryScopeLabelOk: true` (`"pour cette autorité de régulation"`), [post_04_artci_live.png](./evidence_production_20261202/post_04_artci_live.png). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** |
| **UI-03 (A2)** | **Qualification `SCOPE_EXCEPTIONS` (`gov-007`, `gov-024`)** | Documentation versée sur PR #92 (`56e323d`) avec captures `./evidence_ministeres/03_gov007_modal_discrepancy.png` et `03b_gov024_modal_discrepancy.png`. | Conforme à la transparence `TO_VERIFY`. | **`LEVÉE`** |

---

## 3. Réserve ARTCI et ANARE-CI (Vérification HTTP & Live Production du 2026-12-02)

| Entité | URL contrôlée | Date | Résultat vérifié | Statut au 2026-12-02 |
|---|---|---|---|---|
| **ARTCI — Portail officiel** | `https://artci.ci` (`www.artci.ci` → `301`) | `2026-12-02T20:49Z` & `21:45Z` | HTTP **`200 OK`** (`310 495` octets) + présent en direct dans la modale Production (`artciHasCanonicalSite: true`, [post_04_artci_live.png](./evidence_production_20261202/post_04_artci_live.png)). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** (`PR #91` → `6b4e3fc8`) |
| **ARTCI — Facebook officiel** | `https://www.facebook.com/artcipageofficielle` | `2026-12-02T21:45Z` | Présent en direct en Production (`artciHasOfficialFb: true`, `artciHasBrokenFb: false`, remplacement complet d’`ARTCIOfficiel`). | **`DÉPLOYÉE & VÉRIFIÉE EN PRODUCTION`** (`PR #91` → `6b4e3fc8`) |
| **ARTCI — Budget 2026** | Fiche `aai-artci` | `2026-12-02T21:45Z` | `artciHasNonDoc: true` (`Non documenté`, `null`) vérifié en Production. | **`EXTERNE / DOCUMENTAIRE`** |
| **ANARE-CI — Portail officiel** | `https://www.anare.ci` → `https://anare.ci/` | `2026-12-02T20:49Z` & `21:02Z` | **`HTTP 200 OK`** (`461 545` octets, **site rétabli** après panne `500` du 29 nov., [prod_04_anare_restored_live.png](./evidence_production_20261202/prod_04_anare_restored_live.png)) ; sous-pages `/pages/contact/` & `/documents/rapports-dactivites/` en `200 OK`. | **`LEVÉE`** (site rétabli) / **`EXTERNE / DOCUMENTAIRE`** (0 budget 2026 publié → `Non documenté` conservé) |
| **ANARE-CI — Facebook** | `AnareCiOfficiel` (cassé) vs `@leregulateur.anare.ci` (vu sur hero `anare.ci`) | `2026-12-02` | Maintenu en suivi post-clôture non bloquant (à vérifier avant future PR dédiée). | **`EXTERNE / DOCUMENTAIRE`** |

---

## 4. Réserves Gouvernance, Infrastructure et Sécurité

| ID | Sujet | État vérifié au 2026-12-02 | Statut au 2026-12-02 |
|---|---|---|---|
| **GOV-01 (R3)** | Revue technique 3-way & autorisation propriétaire | Revue consignée ([rapport_revue_independante_pr89_90_91.md](./rapport_revue_independante_pr89_90_91.md)) + autorisation explicite propriétaire reçue et fusion séquentielle exécutée. | **`LEVÉE`** |
| **GOV-02 (R4)** | Preuves auto-portantes sur GitHub | Toutes les captures et exports (pré-merge et post-déploiement live `2026-12-02`) sont versionnés sous `docs/audits/cloture/`. | **`LEVÉE`** |
| **GOV-03 (R5)** | Protection branche `master` | Active (`HTTP 200 OK`, check `verify`, `enforce_admins: true`, force-push/suppression interdits ; `strict: false`, `required_approving_review_count: 0`). | **`LEVÉE`** |
| **INFRA-01** | Synchronisation Production (`master` === Vercel) | Déploiement **`8238855838`** sur **`6b4e3fc8`** actif sur `https://suivibudget.vercel.app/` (`assets/index-DyaSSNxV.js`). | **`LEVÉE`** |
| **INFRA-02** | Domaine personnalisé `https://suivibudget.ci` | Toujours **`ENOTFOUND`** dans le DNS au 2026-12-02 (nécessite action registrar `.ci` + Vercel Custom Domain par le propriétaire). | **`OUVERTE (ACTION PROPRIÉTAIRE)`** |
| **SUP-01** | Supabase Auth — `auth_leaked_password_protection` | Unique avertissement sécurité `WARN` restant (`0` erreur RLS ; réglage Dashboard Auth propriétaire). | **`OUVERTE (ACTION PROPRIÉTAIRE)`** |
