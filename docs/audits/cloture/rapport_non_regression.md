# Rapport de Non-Régression — Clôture SuiviBudget Côte d’Ivoire (`rapport_non_regression.md`)

- **Date :** 29 novembre 2026
- **Dépôt :** `jeananvoh-cmyk/suivibudget-ci` ([workspace](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci))
- **Base de référence (`origin/master` / Production actuelle) :** `b9737c1abc487a60ade16796548e018e9e904805`

---

## 1. Synthèse des 3 PR de Clôture, Commits, Checks CI & Previews Vercel

Aucune des trois PR n’a été fusionnée (`state: "OPEN"`, `mergedAt: null`). La Production Vercel (`id 8136562133`) demeure strictement sur `master` (`b9737c1abc487a60ade16796548e018e9e904805`, déployée le `2026-11-28T22:27:54Z`).

| PR | Branche | Base | Commit HEAD | Statut PR | Check GitHub Actions `Quality / verify` | Déploiement Vercel Preview |
|---|---|---|---|---|---|---|
| **[PR #89](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89)** | `fix/municipal-budget-display-reliability` | `master` (`b9737c1`) | **`c7c9f0b009063114cc67a92cb777553ee394a8ed`** | `OPEN` (`mergedAt: null`) | **`SUCCESS`** ([run `46288368640`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46288368640/job/141426073720), `1m40s`) | **`SUCCESS`** — Deployment `8148525921` ([`8EQJv5xPdEDzKq2uj7N6ERbEv2BY`](https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/8EQJv5xPdEDzKq2uj7N6ERbEv2BY))<br>Preview : https://suivibudget-b7lfl66ti-jeananvoh-8596s-projects.vercel.app |
| **[PR #90](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90)** | `fix/spotlight-routing-and-institution-ui-consistency` | `master` (`b9737c1`) | **`7e4dc823820caf4344c7de4043d4c047f3f8a779`** *(parent `144a3c7f343ff7b5a4e836ab97e258788da97729`)* | `OPEN` (`mergedAt: null`) | **`SUCCESS`** ([run `46318890081`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46318890081/job/141522129936), `1m10s`) | **`SUCCESS`** — Deployment `8151898288` ([`5GyTSbJ3RSDcEMXra5FW5sw9XcTH`](https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/5GyTSbJ3RSDcEMXra5FW5sw9XcTH))<br>Preview : https://suivibudget-jzeb4pz9k-jeananvoh-8596s-projects.vercel.app |
| **[PR #91](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91)** | `fix/artci-official-links` | `master` (`b9737c1`) | **`0af5c34870ff4be99b04ca56f94991058f9679cd`** | `OPEN` (`mergedAt: null`) | **`SUCCESS`** ([run `46319420563`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46319420563/job/141523827463), `1m13s`) | **`SUCCESS`** — Deployment `8152642190` ([`AFZbPFys2YPLwcjBPH36LBD6MGuk`](https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/AFZbPFys2YPLwcjBPH36LBD6MGuk))<br>Preview : https://suivibudget-o3krzqzub-jeananvoh-8596s-projects.vercel.app |

---

## 2. Fichiers Modifiés par PR et Analyse des Chevauchements (Étape B)

### 2.1 PR #89 — `fix/municipal-budget-display-reliability` (`24` fichiers, `+1 654 / -183`)
- **Code applicatif & données (`14` fichiers) :**
  - `public/data/budgets-entites-2026.csv`
  - `src/components/AdministrativeAccountView.tsx`
  - `src/components/CommuneComparatorModal.tsx`
  - `src/components/LocalBudgetHistoryView.tsx`
  - `src/components/SpotlightSearchModal.tsx`
  - `src/components/institutions/MinistryBudgetHeader.tsx`
  - `src/data/localBudgetsReferential.ts`
  - `src/data/officialPrimitiveBudgets.ts`
  - `src/services/administrativeAccountsService.ts`
  - `src/services/dataStore.ts`
  - `src/types/localBudget.ts`
  - `src/utils/formatters.ts`
  - `src/utils/institutionBudgetHelper.ts`
- **Suites de tests (`10` fichiers) :**
  - `src/components/__tests__/communeComparatorModal.test.tsx`
  - `src/components/__tests__/localBudgetSecurityAndMerge.test.tsx`
  - `src/components/__tests__/municipalFinancialJourneyRecette.test.tsx`
  - `src/utils/__tests__/budgetCycleEngine.test.ts`
  - `src/utils/__tests__/dualReferentialVerification.test.ts`
  - `src/utils/__tests__/financialIntegrity.test.ts`
  - `src/utils/__tests__/formatters.test.ts`
  - `src/utils/__tests__/ministryBudgetArchitecture.test.ts`
  - `src/utils/__tests__/publicIndicators.test.tsx`
  - `src/utils/__tests__/realPilotChain.test.ts`
  - `src/utils/__tests__/tiassaleCaReconciliation.test.ts`

### 2.2 PR #90 — `fix/spotlight-routing-and-institution-ui-consistency` (`13` fichiers, `+669 / -21`)
- **Commit `144a3c7f343ff7b5a4e836ab97e258788da97729` (`10` fichiers applicatifs, `+146 / -21`) :**
  - [App.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/App.tsx) : réinitialisation `setSearchQuery('')` dans `handleNavigateToAnnuaireSection`, passage de `onSectionChange={setAnnuaireView}` à `InstitutionsPage`, routage explicite par type (`MAIRIE` → `'MUNICIPAL'`, `REGION` → `'REGIONAL'`, `NATIONAL` → `'INSTITUTIONS'`, `REGULATOR` → `'REGULATORS'`, `onSelectOfficial` → `setSearchQuery(official.name)` + `'MINISTRIES'`).
  - [Header.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/components/Header.tsx) : badge dynamique `{NATIONAL_INSTITUTIONS_DATA.length}` (`14` au lieu de `13` en dur) — **A4**.
  - [LocalBudgetHistoryView.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/components/LocalBudgetHistoryView.tsx) : helper `getEntityScopeLabel(type)` (`pour cette institution`, `pour cette autorité de régulation`, `pour ce ministère`, `pour cette collectivité`) — **A5**.
  - [SpotlightSearchModal.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/components/SpotlightSearchModal.tsx) : indexation des champs réels `leader_name`, `leader_title`, `mission_summary`, `info_officer_name` sur `NATIONAL_INSTITUTIONS_DATA` ; ajout de `REGULATORY_AUTHORITIES_DATA` (`type: 'REGULATOR'`, section `Autorités & Régulateurs`) — **A1**.
  - [InstitutionsPage.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/pages/InstitutionsPage.tsx) : propagation de `initialSearchQuery={searchQuery}` aux 5 sous-pages et synchronisation `onSectionChange?.(view)` — **A1**.
  - [MinistriesPage.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/pages/institutions/MinistriesPage.tsx), [MunicipalitiesPage.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/pages/institutions/MunicipalitiesPage.tsx), [NationalInstitutionsPage.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/pages/institutions/NationalInstitutionsPage.tsx), [RegionalCouncilsPage.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/pages/institutions/RegionalCouncilsPage.tsx), [RegulatoryAuthoritiesPage.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/pages/institutions/RegulatoryAuthoritiesPage.tsx) : prise en compte de `initialSearchQuery` + ajout de `baseAuthorities` dans le `useMemo` de `RegulatoryAuthoritiesPage.tsx:136` (**A3**).
- **Commit `7e4dc823820caf4344c7de4043d4c047f3f8a779` (`3` fichiers de tests, `+523`) :**
  - `src/components/__tests__/headerAndHistoryLabels.test.tsx` (`3` tests couvrant A4 et A5)
  - `src/components/__tests__/spotlightSearchModal.test.tsx` (`3` tests couvrant A1)
  - `src/pages/institutions/__tests__/regulatoryAuthoritiesPage.test.tsx` (`1` test couvrant A3)

### 2.3 PR #91 — `fix/artci-official-links` (`3` fichiers, `+38 / -4`)
- **Commit `0af5c34870ff4be99b04ca56f94991058f9679cd` :**
  - [regulatoryAuthoritiesData.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/regulatoryAuthoritiesData.ts#L172-L173) : `aai-artci.website = "https://artci.ci"`, `aai-artci.facebook_url = "https://www.facebook.com/artcipageofficielle"`.
  - [caidpDocumentsCatalog.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/caidpDocumentsCatalog.ts#L633-L646) : `officialPortalUrl = 'https://artci.ci'` sur les 2 entrées ARTCI.
  - [regulatorOfficialLinks.test.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/utils/__tests__/regulatorOfficialLinks.test.ts) : `3` tests de non-régression.

### 2.4 Analyse de Compatibilité et Chevauchements (`git merge-tree --write-tree`)
- **PR #89 ↔ PR #90 :** seuls **2 fichiers** sont touchés par les deux branches :
  1. `src/components/LocalBudgetHistoryView.tsx` : PR #89 modifie les lignes `2–10` (import `getValidatedPublicBudgetNote`) et `224–234` (affichage de la note publique validée) ; PR #90 modifie les lignes `27–41` (`getEntityScopeLabel`), `179` et `278` (libellés des états vides).
  2. `src/components/SpotlightSearchModal.tsx` : PR #89 modifie les lignes `9`, `232` et `278` (`formatQualifiedFCFA` sur le résumé BP des mairies/régions) ; PR #90 modifie les lignes `3`, `7`, `58–86`, `120–123`, `141`, `174` et `359–398` (indexation institutions/régulateurs et section `Autorités & Régulateurs`).
  - Test `git merge-tree --write-tree origin/fix/municipal-budget-display-reliability origin/fix/spotlight-routing-and-institution-ui-consistency` → arbre `94c23661d1b57d3e584a60bc603aad84e123d98f`, **code de sortie `0` (0 conflit)**.
- **PR #91 ↔ PR #89 :** **0 fichier en commun**. `git merge-tree --write-tree` → arbre `805279a9549fd3c62a31eb523f9e148113bfdb98`, **code de sortie `0` (0 conflit)**.
- **PR #91 ↔ PR #90 :** **0 fichier en commun**. `git merge-tree --write-tree` → arbre `4058726dbe534c11d629cb66abc93d1cb5e97678`, **code de sortie `0` (0 conflit)**.

---

## 3. Résultats Exacts des Tests et Builds Exécutés

| Branche / SHA | Commande exécutée | Résultat exact | Durée |
|---|---|---|---|
| **PR #89** (`c7c9f0b009063114cc67a92cb777553ee394a8ed`) | `npm test` (Vitest complet) | **`82 passed (82)` fichiers — `1 026 passed (1 026)` tests, `0` échec, `0` skip** | `160.70s` |
| **PR #89** (`c7c9f0b009063114cc67a92cb777553ee394a8ed`) | `npm run build` (`tsc && vite build`) | **PASS** (`1 772` modules transformés, `0` erreur TypeScript) | `43.78s` |
| **PR #89** (`c7c9f0b009063114cc67a92cb777553ee394a8ed`) | `npm run build:review` | **PASS** (`39` modules transformés) | `8.43s` |
| **PR #90** (`7e4dc823820caf4344c7de4043d4c047f3f8a779`) | `npx vitest run spotlightSearchModal.test.tsx regulatoryAuthoritiesPage.test.tsx headerAndHistoryLabels.test.tsx` | **`3 passed (3)` fichiers — `7 passed (7)` tests** | `8.71s` |
| **PR #90** (`7e4dc823820caf4344c7de4043d4c047f3f8a779`) | `npm test` (Vitest complet + CI GitHub `46318890081`) | **`82 passed (82)` fichiers — `1 015 passed (1 015)` tests, `0` échec** | `153.00s` (local) / `1m10s` (CI) |
| **PR #90** (`7e4dc823820caf4344c7de4043d4c047f3f8a779`) | `npm run build` & `npm run build:review` | **PASS** (`1 772` modules / `39` modules) | `43.24s` / `5.54s` |
| **PR #91** (`0af5c34870ff4be99b04ca56f94991058f9679cd`) | `npx vitest run regulatorOfficialLinks.test.ts regulator2026ProvenanceGate.test.ts budgetBreakdownIntegrityGate.test.ts institutionReconciliationE2E.test.ts` | **`4 passed (4)` fichiers — `77 passed (77)` tests** | `9.43s` |
| **PR #91** (`0af5c34870ff4be99b04ca56f94991058f9679cd`) | `npm test` (Vitest complet + CI GitHub `46319420563`) | **`80 passed (80)` fichiers — `1 011 passed (1 011)` tests, `0` échec** | `113.45s` (local) / `1m13s` (CI) |
| **PR #91** (`0af5c34870ff4be99b04ca56f94991058f9679cd`) | `npm run build` & `npm run build:review` | **PASS** (`1 772` modules / `39` modules) | `22.51s` / `2.71s` |
| **Garde-fou Supabase** | `npm run verify:supabase:read-only` | **`PASS`** (`clientInitialized: true`, `allowedMethods: ["GET","HEAD"]`, `remoteSupabaseWrites: 0`) | `1.8s` |

---

## 4. Évaluation des Risques de Régression

1. **Risque financier / comptable :** **Nul (`0`)**. Aucune donnée budgétaire n’est modifiée dans les PR #90 et #91 (`git diff origin/master..7e4dc82 -- src/data/ public/data/ supabase/` est vide ; la PR #91 ne modifie que `website`, `facebook_url` et `officialPortalUrl` pour `aai-artci` tout en maintenant ses montants à `null`). Sur la PR #89, tous les garde-fous financiers (`Cocody APPROXIMATE 19,7 Mds`, `Bingerville V2 courante`, `9 communes sans ligne nominative LFI`, `CA 2024 réconciliés et masquage des notes internes`) sont couverts par `1 026` tests unitaires et d’intégration.
2. **Risque de conflit à la fusion séquentielle des PR #89 → #90 → #91 :** **Très faible (`0` conflit git)**. Les simulations `git merge-tree --write-tree` confirment une fusion automatique sans conflit quel que soit l’ordre d’intégration. Après fusion de la première PR sur `master`, il est recommandé de rebaser ou mettre à jour les suivantes pour que la CI `Quality / verify` s’exécute sur l’arbre combiné avant chaque fusion finale.
3. **Risque base de données / RLS / Storage Supabase :** **Nul (`0`)**. Aucune migration SQL n’est ajoutée ni modifiée dans les PR #89, #90 et #91 ; les `34` migrations du dépôt correspondent exactement aux `34` migrations appliquées sur `cdesuvcozcetdtvibgqs`.
