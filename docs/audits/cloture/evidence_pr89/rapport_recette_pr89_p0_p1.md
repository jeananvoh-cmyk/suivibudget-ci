# Rapport final — Correctif ciblé PR #89 (P0 Notes internes & P1 Bingerville V2)

> [!NOTE]
> **Archive historique (snapshot `6c5d280`)** : Ce document est archivé pour traçabilité du correctif ciblé P0/P1 sur le commit `6c5d280` de la PR #89, complété ensuite par les lots `c7c9f0b` et le commit `cc30cf85` (R1 & R2) ; se référer à [rapport_recette_transversale_pr89.md](../rapport_recette_transversale_pr89.md) pour le bilan courant validé.

> [!TIP]
> **Statut global : `PASS`** — Les deux anomalies P0 et P1 sont corrigées, couvertes par des tests dédiés, validées en CI GitHub (`verify`: `pass`) et vérifiées par recette navigateur réelle + inspection des exports JSON sur le Preview Vercel du commit `6c5d280`.

---

## A. GitHub

| Champ | Valeur |
|---|---|
| **Dépôt** | `jeananvoh-cmyk/suivibudget-ci` |
| **PR** | https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89 (`state: "OPEN"`, `mergedAt: null`) |
| **Branche** | `fix/municipal-budget-display-reliability` |
| **SHA initial contrôlé** | `d2b09d92c64e31bcab4c6aca825a369f300eafb9` |
| **Nouveau SHA** | `6c5d28024afb6dfedebd28940f79942a88eb939d` |
| **Message du commit** | `fix(security,finance): isolate internal budget notes from public UI/JSON and preserve Bingerville v2 current flag` |

### Fichiers modifiés / créés (7 fichiers)
1. [localBudget.ts](../../../../src/types/localBudget.ts) — Ajout de `public_note`, `internal_note` et de l’interface à liste blanche `PublicLocalBudgetExport`.
2. [localBudgetsReferential.ts](../../../../src/data/localBudgetsReferential.ts) — Ajout de `isInternalTechnicalNote()`, `getValidatedPublicBudgetNote()`, `toPublicLocalBudgetExport()`, `exportLocalBudgetsToJson()` à liste blanche, notes publiques validées (`public_note`) pour Cocody 2026, Tiassalé 2026 et Bingerville V2, et mise à jour P1 de `mergePublishedLocalBudgets()`.
3. [administrativeAccountsService.ts](../../../../src/services/administrativeAccountsService.ts) — Hydratation de `row.notes` Supabase dans `internal_note` sans jamais promouvoir automatiquement `row.notes` en `public_note`.
4. [dataStore.ts](../../../../src/services/dataStore.ts) — `enrichInstitutionsWithBudgets()` n’alimente plus `primitive_budget.session_notes` avec `current.notes` brut (uniquement `getValidatedPublicBudgetNote(current) || baselinePrimitive?.session_notes || undefined`).
5. [LocalBudgetHistoryView.tsx](../../../../src/components/LocalBudgetHistoryView.tsx) — Remplacement de l’affichage direct de `b.notes` par `getValidatedPublicBudgetNote(b)` uniquement.
6. [AdministrativeAccountView.tsx](../../../../src/components/AdministrativeAccountView.tsx) — Garde-fou `!isInternalTechnicalNote(currentCA.notes)` empêchant l’exposition de la note interne `"Suivi interne : ..."` présente sur `ca-tiassale-2024` dans Supabase, tout en conservant la note documentaire publique de Cocody CA 2024.
7. [localBudgetSecurityAndMerge.test.tsx](https://github.com/jeananvoh-cmyk/suivibudget-ci/blob/cc30cf85b67504316f68b6e9bb770790ca8c9912/src/components/__tests__/localBudgetSecurityAndMerge.test.tsx) *(nouveau)* — 7 tests couvrant P0 (notes internes UI/JSON/CSV + avertissements publics Cocody/Tiassalé) et P1 (Bingerville V2 courante vs V1 ancienne + non-régression Cocody & sources officielles).

---

## B. Anomalie P0 — Protection des notes internes

- **Cause identifiée :**
  1. La ligne Supabase `public.local_budgets` de Tiassalé 2024 (`import-d48c41af0cd3e5853efeafdb5058e7e71f971c12a10740c0d4a11a65a9e7e8dc`, `amount_precision = 'APPROXIMATE'`) contenait `notes: "Suivi interne : BP 2024 adopté le 12/03/2024... Ne pas exposer cette note technique dans la restitution citoyenne."` ; `LocalBudgetHistoryView.tsx` affichait directement `b.notes` pour les budgets `APPROXIMATE`.
  2. `exportLocalBudgetsToJson()` sérialisait `JSON.stringify(budgets, null, 2)`, exposant `notes`, `internal_note`, `import_provenance`, `session_notes`, `revision_history`, etc.
  3. De plus, `dataStore.ts:485` propageait `current.notes` vers `primitive_budget.session_notes`, et `ca-tiassale-2024` dans `public.administrative_accounts` contenait également une note `"Suivi interne : ..."` rendue par `AdministrativeAccountView.tsx:1606`.
- **Correction appliquée :**
  - Séparation explicite `public_note` (seul champ autorisé côté citoyen et export public) vs `internal_note` / `notes` (conservés en mémoire pour l’administration et la traçabilité interne, jamais exposés au public).
  - Garde-fou `getValidatedPublicBudgetNote()` + `isInternalTechnicalNote()` bloquant en défense en profondeur tout marqueur interne (`suivi interne`, `note interne`, `ne pas exposer`, `usage interne`, `note technique`).
  - Export JSON public reconstruit via liste blanche stricte (`toPublicLocalBudgetExport` — 27 champs publics documentaires et financiers uniquement).
  - Avertissements publics validés de Cocody (incohérence d’unité `19 764 660 milliards`, montant `Environ 19,7 Milliards FCFA`, lien Abidjan.net) et de Tiassalé 2026 explicitement conservés dans `public_note`.
- **Tests ajoutés :** 4 tests dédiés dans [localBudgetSecurityAndMerge.test.tsx](https://github.com/jeananvoh-cmyk/suivibudget-ci/blob/cc30cf85b67504316f68b6e9bb770790ca8c9912/src/components/__tests__/localBudgetSecurityAndMerge.test.tsx) (`P0 — Protection des notes internes et exports publics à liste blanche`).
- **Preuve live (UI + export JSON réel) :**
  - Rendu navigateur Tiassalé (`Historique & Traçabilité` et `Exécution 2024 CA Certifié`) : `"Suivi interne"`, `"Ne pas exposer"` et `"note technique"` strictement absents (`false`).
  - Export JSON réel téléchargé sur le Preview : [historique_budgets_Mairie_de_Tiassale.json](./historique_budgets_Mairie_de_Tiassale.json) (`3 509` octets, 3 exercices `2026`, `2025`, `2024`) : **27 clés publiques exactes**, `public_note: null` sur 2024 (`import-d48c...`), note publique autorisée présente sur 2026, **zéro** `notes`, `internal_note`, `import_provenance`, `session_notes`, `revision_history` ni `Suivi interne`.

---

## C. Anomalie P1 — Préservation de Bingerville V2

- **Correction appliquée :**
  - Dans `mergePublishedLocalBudgets()` ([localBudgetsReferential.ts](../../../../src/data/localBudgetsReferential.ts#L1578-L1622)), lorsqu’une ligne distante `PUBLISHED` correspond à une ligne curée locale sur la même clé `(institution_id, fiscal_year, budget_type, version_number)` :
    - `is_current_version: matchingLocal.is_current_version ? true : Boolean(remote.is_current_version)` préserve `is_current_version=true` si établi dans le référentiel local (Bingerville V2), sans jamais transformer une ancienne version (`false`) en courante.
    - Les montants distants, la provenance documentaire distante (`import_provenance`, `document_url`, `primary_source_label`, `primary_source_url`, dates) et le statut de vérification (`SECONDARY_TO_CORROBORATE`) restent intégralement inchangés.
    - La protection Cocody `APPROXIMATE` contre une ligne distante secondaire `EXACT` ainsi que la priorité des délibérations officielles/primaires sont conservées intactes.
- **Tests ajoutés :** 3 tests dédiés dans [localBudgetSecurityAndMerge.test.tsx](https://github.com/jeananvoh-cmyk/suivibudget-ci/blob/cc30cf85b67504316f68b6e9bb770790ca8c9912/src/components/__tests__/localBudgetSecurityAndMerge.test.tsx) (`P1 — Préservation de is_current_version=true pour Bingerville V2 lors de la fusion`).
- **Preuve live (UI + export JSON réel) :**
  - Capture #2 (`Historique & Traçabilité` de Bingerville) : `VERSION 2 : BUDGET EXÉCUTOIRE AUTORISÉ` (`4 046 222 000 FCFA`) porte le seul badge `Version Actuelle` (`versionActuelleMatches = 1`), tandis que `VERSION 1 : BUDGET PRIMITIF ADOPTÉ (CONSEIL)` (`4 144 682 000 FCFA`) ne porte pas le badge.
  - Export JSON réel téléchargé sur le Preview : [historique_budgets_Mairie_de_Bingerville.json](./historique_budgets_Mairie_de_Bingerville.json) (`2 494` octets) confirme `version_number: 2` → `is_current_version: true` (`total_amount: 4046222000`, `verification_status: "SECONDARY_TO_CORROBORATE"`) et `version_number: 1` → `is_current_version: false` (`total_amount: 4144682000`).

---

## D. Non-régression & Qualification des 46 BP

- **Qualification des 46 BP catalogués :** intégralement préservée (`46` entrées `SECONDARY_MEDIA` : `34 REPORTED`, `9 APPROXIMATE`, `3 LOWER_BOUND`, `0` délibération primaire fabriquée, `100 %` des URLs et provenances AIP / KOACI / Fraternité Matin / Abidjan.net conservées — validé par `dualReferentialVerification.test.ts`, `collectivityPrimitiveBudgetsReconciled2026.test.ts`, `publicBudgetExports2026.test.ts` et `publicIndicators.test.tsx`).
- **Tests ciblés (P0, P1, comparateur, 46 BP, open data) :** **PASS** — `6 / 6` fichiers, `69 / 69` tests (`12.45s`).
- **`npm test` :** **PASS** — **`81 / 81` fichiers**, **`1 021 / 1 021` tests passés**, `0` échec (`129.69s`).
- **`npm run build` (`tsc && vite build`) :** **PASS** — `1 772` modules transformés, `0` erreur TypeScript (`21.04s`).
- **`npm run build:review` :** **PASS** — `39` modules transformés (`2.82s`).
- **CI GitHub (`verify`) :** **`pass`** (`1m10s`) — https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46265753797/job/141355223126
- **Preview Vercel (`Vercel`) :** **`pass` / `Ready` (`Deployment has completed`)** — https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/95EfSBjdzKuGtZedzjZ7tTcMbbgV (`2026-11-29T13:07:57Z`).

---

## E. Recette navigateur réelle sur le Preview (`6c5d280`)

- **URL Preview testée :** https://suivibudget-ci-git-fix-municipa-f3a0d3-jeananvoh-8596s-projects.vercel.app/institutions/mairies (`1366 × 768`, synchronisée avec Supabase `local_budgets` et `administrative_accounts` HTTP `200`).

| Parcours testé | Résultat | Preuve | Observations clés |
|---|---|---|---|
| **Tiassalé — Historique, export JSON & CA 2024** | **PASS** | [Capture #1](./01_tiassale_historique_sans_note_interne.png) · [JSON](./historique_budgets_Mairie_de_Tiassale.json) | Exercices 2026, 2025, 2024 (Supabase) et CA 2024 affichés sans aucune note interne (`Suivi interne` / `Ne pas exposer` absents) ; note publique 2026 visible ; JSON limité aux 27 champs publics (`public_note: null` en 2024). |
| **Bingerville — Historique V2/V1, export JSON & BP/LFI** | **PASS** | [Capture #2](./02_bingerville_historique_v2_courante_vs_v1.png) · [JSON](./historique_budgets_Mairie_de_Bingerville.json) | V2 (`4 046 222 000 FCFA`) marquée `Version Actuelle`, V1 (`4 144 682 000 FCFA`) non courante, note v2 renvoie vers v1 sans `4 144 152 000`, LFI `1 017 785 296 FCFA` (`#page=207`) distincte. |
| **Cocody — BP approximatif, avertissement, provenance & CA 2024** | **PASS** | [Capture #3](./03_cocody_bp2026_approximatif_provenance.png) | `Environ 19,7 Milliards FCFA` sans second libellé contradictoire, avertissement ambré d’incohérence d’unité, ventilation masquée, lien Abidjan.net, LFI distincte, CA 2024 (`75,08 %`) intact. |
| **Comparateur communal (3 paires LFI)** | **PASS** | [Capture #4](./04_comparateur_bingerville_cocody_corrige.png) | Paires `Bingerville / Abobo`, `Cocody / Yopougon` et `Bingerville / Cocody` : titre exact `Crédits de l'État documentés (LFI 2026)`, Bingerville `1 017 785 296 FCFA` + `#page=207`, texte `Non documenté` + badge complémentaire `Autonomie fiscale (quote-part d'impôts DGI)` sur Cocody/Abobo/Yopougon, bloc `Écart non calculable` toujours affiché, `0` faux zéro / `NaN` / `undefined`. |
| **Console / Réseau applicatif** | **PASS** *(hors préexistants)* | Logs navigateur | `0` erreur JS applicative, `0` erreur API/Supabase. Seuls 2 éléments préexistants hors PR #89 observés : blocage CSP du script toolbar Vercel Preview (`vercel.live`) et image portrait externe Cocody `404`/`ORB` (repli `YJ`). |

### Captures de recette vérifiées (`1366 × 768`)

![Capture 1 — Tiassalé Historique sans note interne](./01_tiassale_historique_sans_note_interne.png)

![Capture 2 — Bingerville V2 Version Actuelle vs V1](./02_bingerville_historique_v2_courante_vs_v1.png)

![Capture 3 — Cocody BP 2026 approximatif et provenance](./03_cocody_bp2026_approximatif_provenance.png)

![Capture 4 — Comparateur Bingerville vs Cocody corrigé](./04_comparateur_bingerville_cocody_corrige.png)

---

## F. Gouvernance — Confirmation explicite

- **PR #89 toujours ouverte :** `state: "OPEN"`, `mergedAt: null` (vérifié via `gh pr view 89`).
- **Aucun merge effectué.**
- **Aucun déploiement en Production** (uniquement Preview Vercel de la branche PR #89).
- **Aucune écriture ni modification sur Supabase Production** (uniquement des requêtes `SELECT` en lecture seule pour diagnostic).
- **Aucune migration exécutée sur Supabase Production.**
- **Aucune modification des montants financiers sans source justificative ni suppression des liens/sources des 46 BP.**
