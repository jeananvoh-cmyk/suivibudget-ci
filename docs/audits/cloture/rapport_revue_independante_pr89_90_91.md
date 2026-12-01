# Rapport de Revue Indépendante (PR #89, #90, #91) & Activation de la Protection `master` (R3 & R5)

**Dépôt** : `jeananvoh-cmyk/suivibudget-ci`  
**Base Production vérifiée (`origin/master`)** : `b9737c1abc487a60ade16796548e018e9e904805` (inchangée)  
**Date de vérification** : 2026-11-30  
**Statut global** : **REVUE R3 VALIDÉE — PROTECTION R5 ACTIVE** (sans merge sur `master`, sans déploiement Production, sans écriture sur Supabase Production `cdesuvcozcetdtvibgqs`).

---

## 1. Synthèse Exécutive & Verdicts Explicites

| Élément évalué | Référence / HEAD SHA | Verdict explicite | Synthèse des contrôles |
|---|---|---|---|
| **PR #89** (`fix/municipal-budget-display-reliability`) | `cc30cf85b67504316f68b6e9bb770790ca8c9912` | **APPROVE / COMPATIBLE** | Correctifs R1 (Tiassalé CA 2024 : suppression du faux `+0 FCFA`) & R2 (Cocody CA 2024 : `source_document_sha256` dans l'export JSON) + durcissement intégrité/sécurité (`AGENTS.md`). CI `verify` : `SUCCESS` (`1m23s`), Vercel : `SUCCESS`. |
| **PR #90** (`fix/spotlight-routing-and-institution-ui-consistency`) | `7e4dc823820caf4344c7de4043d4c047f3f8a779` | **APPROVE / COMPATIBLE** | Routage Spotlight complet (`MAIRIE`, `REGION`, `NATIONAL`, `REGULATOR`, `official`), synchronisation des filtres, compteur dynamique `NATIONAL_INSTITUTIONS_DATA.length` (14), libellés de portée contextuels dans l'historique. CI `verify` : `SUCCESS` (`1m10s`), Vercel : `SUCCESS`. |
| **PR #91** (`fix/artci-official-links`) | `0af5c34870ff4be99b04ca56f94991058f9679cd` | **APPROVE / COMPATIBLE** | Alignement URL canonique ARTCI (`https://artci.ci`) et page Facebook officielle vérifiée (`https://www.facebook.com/artcipageofficielle`), portails CAIDP alignés, aucune donnée budgétaire inventée (`null` conservés). CI `verify` : `SUCCESS` (`1m13s`), Vercel : `SUCCESS`. |
| **Intégration combinée 3-way (`#89 + #90 + #91`)** | Arbre Git `7205cb9dde3c6cb106095c4749f160c6484b52ce` | **APPROVE / COMPATIBLE** | Zéro conflit (`git merge-tree --write-tree` exit `0`), 2 fichiers chevauchants (`LocalBudgetHistoryView.tsx`, `SpotlightSearchModal.tsx`) sans régression sémantique. Worktree isolé `%TEMP%` (`npm ci --ignore-scripts`) : `npm test` **86 fichiers / 1 038 tests passés** (exit `0`), `npx tsc --noEmit` (exit `0`), `npm run build` (exit `0`), `npm run build:review` (exit `0`). |
| **R5 — Protection de branche `master`** | `branches/master/protection` | **PROTECTION ACTIVE** | Passage de `HTTP 404 (Branch not protected)` / `rulesets: []` à une protection classique active (`HTTP 200 OK`) : check requis `"verify"` (`app_id: 15368`, `strict: false`), PR requises (`required_approving_review_count: 0`), `enforce_admins: true`, `allow_force_pushes: false`, `allow_deletions: false`. PR #89, #90, #91 et #92 restent toutes `MERGEABLE` / `CLEAN`. |

> **Note de gouvernance sur les références SHA** : Le document initial mentionnait `c7c9f0b009063114cc67a92cb777553ee394a8ed` pour la PR #89. Ce commit est désormais le parent direct du HEAD courant de la PR #89 (`cc30cf85b67504316f68b6e9bb770790ca8c9912`, poussé le `2026-11-30T23:09:11Z`), qui porte les correctifs R1 et R2 vérifiés ci-dessous.

---

## 2. Revue Détaillée par Pull Request (R3)

### 2.1 Vue d'ensemble CI & Vercel Previews (vérifiée via `gh pr view` / `gh pr checks`)

| PR | Branche | HEAD SHA | Base SHA | CI `Quality / verify` | Statut Vercel & URL de Preview |
|---|---|---|---|---|---|
| **#89** | `fix/municipal-budget-display-reliability` | `cc30cf85b67504316f68b6e9bb770790ca8c9912` | `b9737c1abc487a60ade16796548e018e9e904805` | **PASS** (`1m23s`)<br>[Run 46534018538 / Job 142255089004](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46534018538/job/142255089004) | **PASS** — [Déploiement Vercel](https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/BtDgzKoyrTSUGPoMXXk7ecdDSjhZ)<br>Preview : https://suivibudget-ci-git-fix-municipa-f3a0d3-jeananvoh-8596s-projects.vercel.app |
| **#90** | `fix/spotlight-routing-and-institution-ui-consistency` | `7e4dc823820caf4344c7de4043d4c047f3f8a779` | `b9737c1abc487a60ade16796548e018e9e904805` | **PASS** (`1m10s`)<br>[Run 46318890081 / Job 141522129936](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46318890081/job/141522129936) | **PASS** — [Déploiement Vercel](https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/5GyTSbJ3RSDcEMXra5FW5sw9XcTH)<br>Preview : https://suivibudget-ci-git-fix-spotligh-9f0fd5-jeananvoh-8596s-projects.vercel.app |
| **#91** | `fix/artci-official-links` | `0af5c34870ff4be99b04ca56f94991058f9679cd` | `b9737c1abc487a60ade16796548e018e9e904805` | **PASS** (`1m13s`)<br>[Run 46319420563 / Job 141523827463](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46319420563/job/141523827463) | **PASS** — [Déploiement Vercel](https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/AFZbPFys2YPLwcjBPH36LBD6MGuk)<br>Preview : https://suivibudget-ci-git-fix-artci-of-02b2ae-jeananvoh-8596s-projects.vercel.app |

*(Sur chacune des 3 PR, `Vercel Preview Comments` est également `SUCCESS`.)*

---

### 2.2 PR #89 — `fix/municipal-budget-display-reliability`

- **URL** : https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89
- **HEAD SHA** : `cc30cf85b67504316f68b6e9bb770790ca8c9912`
- **Base SHA** : `b9737c1abc487a60ade16796548e018e9e904805`
- **Volumétrie du diff (`git diff --stat b9737c1a..cc30cf85`)** : `25 files changed, 2080 insertions(+), 238 deletions(-)`
- **Historique des commits (`30` commits)** :
  - `cc30cf8` `fix(ca): guard unconfirmed closing balance in history and resolve sha256 in json export`
  - `c7c9f0b` `fix(ca,exports): whitelist public CA JSON export, flag TO_VERIFY DGMP matches, and disclose partial investment coverage`
  - `b9ee5da` `fix(finance): enforce curated local is_current_version over stale remote true on historical versions`
  - `6c5d280` `fix(security,finance): isolate internal budget notes from public UI/JSON and preserve Bingerville v2 current flag`
  - `d2b09d9` `fix(finance): harden Cocody approximate display, comparator LFI fallback, and Bingerville v2 note`
  - Plus 25 commits antérieurs (`e5b526c` à `2641657`) sur la fiabilisation de Cocody (BP 2026 approximatif `~19,7 milliards FCFA`), preuve documentaire LFI de Bingerville et durcissement du comparateur.
- **Fichiers modifiés (25)** :
  - Données : `public/data/budgets-entites-2026.csv`, `src/data/localBudgetsReferential.ts`, `src/data/officialPrimitiveBudgets.ts`
  - Composants : `src/components/AdministrativeAccountView.tsx`, `src/components/CommuneComparatorModal.tsx`, `src/components/LocalBudgetHistoryView.tsx`, `src/components/SpotlightSearchModal.tsx`, `src/components/institutions/MinistryBudgetHeader.tsx`
  - Services / Types / Utilitaires : `src/services/administrativeAccountsService.ts`, `src/services/dataStore.ts`, `src/types/localBudget.ts`, `src/utils/budgetCalculations.ts`, `src/utils/formatters.ts`, `src/utils/institutionBudgetHelper.ts`
  - Tests (11 fichiers) : `src/components/__tests__/communeComparatorModal.test.tsx`, `src/components/__tests__/localBudgetSecurityAndMerge.test.tsx`, `src/components/__tests__/municipalFinancialJourneyRecette.test.tsx`, `src/utils/__tests__/budgetCycleEngine.test.ts`, `src/utils/__tests__/dualReferentialVerification.test.ts`, `src/utils/__tests__/financialIntegrity.test.ts`, `src/utils/__tests__/formatters.test.ts`, `src/utils/__tests__/ministryBudgetArchitecture.test.ts`, `src/utils/__tests__/publicIndicators.test.tsx`, `src/utils/__tests__/realPilotChain.test.ts`, `src/utils/__tests__/tiassaleCaReconciliation.test.ts`.
- **Revue fonctionnelle, conformité `AGENTS.md`, R1 et R2** :
  - **R1 (Tiassalé CA 2024 — suppression du faux `+0 FCFA`)** : `src/utils/budgetCalculations.ts` centralise `resolveArithmeticDifference()` et `isClosingResultUnconfirmed()`, utilisés de façon identique par `AdministrativeAccountView.tsx` et `LocalBudgetHistoryView.tsx`. Lorsque `surplus_or_deficit == null`, `reconciliation_status === 'SOURCE_ANOMALY'`, `amountPrecision(ca, 'surplus_or_deficit') === 'UNKNOWN'`, ou `(surplus_or_deficit === 0 && arithmeticDiffResolved !== 0)`, `LocalBudgetHistoryView.tsx` affiche **`Résultat de clôture à confirmer`** au lieu de `+0 FCFA`.
  - **R2 (Cocody CA 2024 — `source_document_sha256` dans l'export JSON)** : `AdministrativeAccountView.tsx` extrait `isInstitutionCADoc()` et `findMatchingCADocument()`, et met à jour `buildPublicAdministrativeAccountJson(account, options?)` pour résoudre `source_document_sha256` dans l'ordre `options?.sourceDocumentSha256 ?? account.source_document_sha256 ?? resolvedMatchingDoc?.checksum_sha256 ?? null` (avec repli automatique sur `dataStore.getDocuments()` lors d'un appel à 1 argument).
  - **Sécurité & liste blanche des exports (`AGENTS.md` §3.2, §4)** : `toPublicLocalBudgetExport()` (`src/data/localBudgetsReferential.ts`) et `buildPublicAdministrativeAccountJson()` appliquent une liste blanche stricte, filtrent les notes internes via `isInternalTechnicalNote()`, excluent `import_provenance`, `source_document_id`, `reconciled_*`, valident les URLs avec `isSafeUrl()`, et exposent explicitement `verification_status` (`?? 'TO_VERIFY'`) sur les rapprochements DGMP (`isProcurementMatchPendingVerification`).
  - **Intégrité financière (`BP != CA`, `FINANCIAL != PHYSICAL`, absence d'invention de données)** : Cocody 2026 BP est qualifié en `APPROXIMATE` (`Environ 19,7 Milliards FCFA`, `operating_amount: null`, `investment_amount: null`), les répartitions non prouvées par la LFI sont bloquées dans `CommuneComparatorModal.tsx`, la couverture partielle des opérations d'investissement est signalée dans `AdministrativeAccountView.tsx`, et `mergePublishedLocalBudgets()` empêche les lignes distantes obsolètes d'écraser `is_current_version`.
- **Couverture de tests (exécutée sur l'arbre combiné)** :
  - `municipalFinancialJourneyRecette.test.tsx` (`6 tests`), `localBudgetSecurityAndMerge.test.tsx` (`8 tests`), `communeComparatorModal.test.tsx` (`4 tests`), `tiassaleCaReconciliation.test.ts` (`12 tests`), `financialIntegrity.test.ts` (`28 tests`), `formatters.test.ts` (`11 tests`), `budgetCycleEngine.test.ts` (`16 tests`), `dualReferentialVerification.test.ts` (`22 tests`), `ministryBudgetArchitecture.test.ts` (`13 tests`), `publicIndicators.test.tsx` (`17 tests`), `realPilotChain.test.ts` (`5 tests`).
- **Verdict PR #89** : **APPROVE / COMPATIBLE**.

---

### 2.3 PR #90 — `fix/spotlight-routing-and-institution-ui-consistency`

- **URL** : https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90
- **HEAD SHA** : `7e4dc823820caf4344c7de4043d4c047f3f8a779`
- **Base SHA** : `b9737c1abc487a60ade16796548e018e9e904805`
- **Volumétrie du diff (`git diff --stat b9737c1a..7e4dc823`)** : `13 files changed, 669 insertions(+), 21 deletions(-)`
- **Historique des commits (`2` commits)** :
  - `144a3c7` `fix(spotlight,institutions): route Spotlight selections, sync filters, fix header count and history scope labels`
  - `7e4dc82` `test(spotlight,institutions): add targeted regression tests for A1, A3, A4, A5`
- **Fichiers modifiés (13)** :
  - `src/App.tsx`, `src/components/Header.tsx`, `src/components/LocalBudgetHistoryView.tsx`, `src/components/SpotlightSearchModal.tsx`
  - `src/pages/InstitutionsPage.tsx`, `src/pages/institutions/MinistriesPage.tsx`, `src/pages/institutions/MunicipalitiesPage.tsx`, `src/pages/institutions/NationalInstitutionsPage.tsx`, `src/pages/institutions/RegionalCouncilsPage.tsx`, `src/pages/institutions/RegulatoryAuthoritiesPage.tsx`
  - Tests (3 nouveaux fichiers) : `src/components/__tests__/headerAndHistoryLabels.test.tsx`, `src/components/__tests__/spotlightSearchModal.test.tsx`, `src/pages/institutions/__tests__/regulatoryAuthoritiesPage.test.tsx`.
- **Revue fonctionnelle & conformité `AGENTS.md`** :
  - `src/App.tsx` : routage explicite des sélections Spotlight (`MAIRIE` → `'MUNICIPAL'`, `REGION` → `'REGIONAL'`, `NATIONAL` → `'INSTITUTIONS'`, `REGULATOR` → `'REGULATORS'`, `official` → `'MINISTRIES'`), réinitialisation de `searchQuery` lors de `handleNavigateToAnnuaireSection`, et passage de `onSectionChange={setAnnuaireView}`.
  - `src/pages/InstitutionsPage.tsx` et les 5 pages sectorielles : propagation de `initialSearchQuery={searchQuery}` avec synchronisation par `useEffect`, et correction des dépendances `useMemo` dans `RegulatoryAuthoritiesPage.tsx` (`[baseAuthorities, searchQuery, selectedCategory]`).
  - `src/components/Header.tsx` : remplacement du compteur codé en dur `13` par `{NATIONAL_INSTITUTIONS_DATA.length}` (`14`).
  - `src/components/SpotlightSearchModal.tsx` : ajout de la recherche et de la section `Autorités & Régulateurs` (`REGULATORY_AUTHORITIES_DATA`, type `'REGULATOR'`), et alignement des champs des institutions nationales (`leader_name`, `leader_title`, `mission_summary`, `info_officer_name`).
  - `src/components/LocalBudgetHistoryView.tsx` : ajout de `getEntityScopeLabel(type)` adaptant le message d'absence d'archive selon le type d'entité (`institution`, `autorité de régulation`, `ministère`, `collectivité`).
- **Couverture de tests** : `headerAndHistoryLabels.test.tsx` (`3 tests`), `spotlightSearchModal.test.tsx` (`3 tests`), `regulatoryAuthoritiesPage.test.tsx` (`1 test`).
- **Verdict PR #90** : **APPROVE / COMPATIBLE**.

---

### 2.4 PR #91 — `fix/artci-official-links`

- **URL** : https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91
- **HEAD SHA** : `0af5c34870ff4be99b04ca56f94991058f9679cd`
- **Base SHA** : `b9737c1abc487a60ade16796548e018e9e904805`
- **Volumétrie du diff (`git diff --stat b9737c1a..0af5c348`)** : `3 files changed, 38 insertions(+), 4 deletions(-)`
- **Historique des commits (`1` commit)** :
  - `0af5c34` `fix(regulators): align ARTCI canonical website and verified official Facebook URL`
- **Fichiers modifiés (3)** :
  - `src/data/caidpDocumentsCatalog.ts` : mise à jour de `officialPortalUrl` pour les 2 entrées ARTCI (`https://www.artci.ci` → `https://artci.ci`).
  - `src/data/regulatoryAuthoritiesData.ts` : mise à jour de `aai-artci` (`website: "https://artci.ci"`, `facebook_url: "https://www.facebook.com/artcipageofficielle"`).
  - `src/utils/__tests__/regulatorOfficialLinks.test.ts` : nouveau fichier de test (`3 tests`).
- **Revue fonctionnelle & conformité `AGENTS.md`** :
  - Suppression du lien Facebook obsolète `ARTCIOfficiel` au profit de `artcipageofficielle`, et alignement strict sur le domaine canonique `https://artci.ci`.
  - Respect du principe « absence de donnée != donnée d'absence » et non-invention de chiffres : les champs `total_budget_fcfa`, `budget_functioning_fcfa`, `budget_investment_fcfa` restent explicitement `null` pour ARTCI et ANARE-CI.
- **Couverture de tests** : `regulatorOfficialLinks.test.ts` (`3 tests`).
- **Verdict PR #91** : **APPROVE / COMPATIBLE**.

---

## 3. Analyse de Compatibilité Combinée 3-Way (`#89 + #90 + #91`)

### 3.1 Recouvrement des fichiers & contrôle `git merge-tree --write-tree`

Parmi les 41 modifications de fichiers cumulées (`25 + 13 + 3`), **seuls 2 fichiers se chevauchent**, uniquement entre la PR #89 et la PR #90 (la PR #91 n'a aucun recouvrement de fichier avec #89 ni #90) :

1. **`src/components/LocalBudgetHistoryView.tsx`**
   - PR #89 : importe `getValidatedPublicBudgetNote` et `isClosingResultUnconfirmed`, ajoute le garde-fou « Résultat de clôture à confirmer » (R1) et la note publique de BP validée.
   - PR #90 : exporte `getEntityScopeLabel()` et remplace « pour cette collectivité » dans les états vides CA et BP.
   - Inspection après fusion : les deux jeux de modifications cohabitent dans des zones disjointes sans aucune collision syntaxique ou sémantique.
2. **`src/components/SpotlightSearchModal.tsx`**
   - PR #89 : importe `formatQualifiedFCFA` (ligne 10) et l'utilise pour formater les résumés BP des Mairies et Régions.
   - PR #90 : importe `ShieldCheck` et `REGULATORY_AUTHORITIES_DATA` (lignes 3 et 7), ajoute `regulatorsResults`, le type `'REGULATOR'` et la section `4b. Regulatory Authorities`.
   - Inspection après fusion : ligne 10 et corps du composant intacts ; de plus, la section `Autorités & Régulateurs` ajoutée par la PR #90 consomme directement `REGULATORY_AUTHORITIES_DATA` mis à jour par la PR #91 (`https://artci.ci`, `artcipageofficielle`).

Résultats `git merge-tree --write-tree` (base `b9737c1abc487a60ade16796548e018e9e904805`) :

| Combinaison | Code de sortie | Arbre Git résultant (`tree`) | Conflits |
|---|---|---|---|
| `#89 + #90` | `0` | `3c0a52fae36886bee92c3757e38ee0782c1f783c` | `0` |
| `#89 + #91` | `0` | `964e9ce5f991702290e1a0d229123c3718b4bec0` | `0` |
| `#90 + #91` | `0` | `4058726dbe534c11d629cb66abc93d1cb5e97678` | `0` |
| **`#89 + #90 + #91`** (`--merge-base=b9737c1a`) | **`0`** | **`7205cb9dde3c6cb106095c4749f160c6484b52ce`** | **`0`** |

### 3.2 Exécution complète des tests et builds en worktree isolé `%TEMP%`

Conformément à la gouvernance (aucune modification du dépôt principal), un worktree Git détaché a été créé dans `%TEMP%` à partir de `b9737c1abc487a60ade16796548e018e9e904805`, puis les trois PR ont été fusionnées séquentiellement (`git merge --no-ff --no-edit` sur `cc30cf85`, `7e4dc823`, `0af5c348` — toutes à code de sortie `0`).

> **Observation technique d'environnement** : Une première exécution via jonction NTFS (`mklink /J "$wt\node_modules"`) a validé `npx tsc --noEmit`, `npm run build` et `npm run build:review` (exit `0`), mais `vitest` a échoué sur les 86 suites (`TypeError: Cannot read properties of undefined (reading 'config')`) en raison de la résolution ESM de `vitest` à travers une jonction NTFS hors racine. Conformément à la procédure de repli CI, une seconde exécution isolée dans `%TEMP%` avec `npm ci --ignore-scripts` (identique à `.github/workflows/ci.yml`) a été réalisée :

| Commande (dans worktree isolé `%TEMP%`, `npm ci --ignore-scripts`) | Code de sortie | Résultat exact |
|---|---|---|
| `npm ci --ignore-scripts` | `0` | `added 184 packages, and audited 185 packages in 59s` |
| **`npm test`** (`vitest run`) | **`0`** | **`Test Files  86 passed (86)` \| `Tests  1038 passed (1038)`** (`Duration 121.92s`) |
| **`npx tsc --noEmit`** | **`0`** | Aucune erreur TypeScript |
| **`npm run build`** (`tsc && vite build`) | **`0`** | `✓ 1772 modules transformed.` — `✓ built in 20.39s` |
| **`npm run build:review`** (`vite build --config vite.review.config.ts`) | **`0`** | `✓ 39 modules transformed.` — `✓ built in 2.73s` |

Le worktree temporaire a ensuite été supprimé (`git worktree remove --force`) et `git worktree list` confirme qu'il ne reste que le dépôt principal.

---

## 4. Réserve R5 — Configuration et Vérification de la Protection de Branche `master`

### 4.1 État AVANT configuration (`BEFORE`)

1. `gh api -i repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection` (code de sortie `1`) :
   ```http
   HTTP/2.0 404 Not Found
   Content-Type: application/json; charset=utf-8
   Date: Mon, 30 Nov 2026 23:43:25 GMT
   X-Github-Api-Version-Selected: 2022-11-28

   {"message":"Branch not protected","documentation_url":"https://docs.github.com/rest/branches/branch-protection#get-branch-protection","status":"404"}
   ```
2. `gh api -i repos/jeananvoh-cmyk/suivibudget-ci/rulesets` (code de sortie `0`) :
   ```http
   HTTP/2.0 200 OK
   Content-Type: application/json; charset=utf-8
   Date: Mon, 30 Nov 2026 23:43:30 GMT

   []
   ```

### 4.2 Configuration appliquée (`PUT /branches/master/protection`)

Commande exécutée (`PUT_EXIT=0`) :

```powershell
@'
{
  "required_status_checks": {
    "strict": false,
    "checks": [
      {
        "context": "verify",
        "app_id": 15368
      }
    ]
  },
  "enforce_admins": true,
  "required_pull_request_reviews": {
    "dismiss_stale_reviews": false,
    "require_code_owner_reviews": false,
    "required_approving_review_count": 0
  },
  "restrictions": null,
  "allow_force_pushes": false,
  "allow_deletions": false
}
'@ | gh api -X PUT repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection `
  -H "Accept: application/vnd.github+json" `
  -H "X-GitHub-Api-Version: 2022-11-28" `
  --input -
```

### 4.3 État APRÈS configuration (`AFTER` — relecture `GET`)

`gh api -i repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection` (code de sortie `0`) :

```http
HTTP/2.0 200 OK
Content-Type: application/json; charset=utf-8
Date: Mon, 30 Nov 2026 23:43:35 GMT
Etag: W/"a4e833d7eb6b4d1b56b0738b333873b8d98cb4aac75524e96047d69662466ddd"
X-Github-Api-Version-Selected: 2022-11-28
```

```json
{
  "url": "https://api.github.com/repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection",
  "required_status_checks": {
    "url": "https://api.github.com/repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection/required_status_checks",
    "strict": false,
    "contexts": ["verify"],
    "contexts_url": "https://api.github.com/repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection/required_status_checks/contexts",
    "checks": [{"context": "verify", "app_id": 15368}]
  },
  "required_pull_request_reviews": {
    "url": "https://api.github.com/repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection/required_pull_request_reviews",
    "dismiss_stale_reviews": false,
    "require_code_owner_reviews": false,
    "require_last_push_approval": false,
    "required_approving_review_count": 0
  },
  "required_signatures": {
    "url": "https://api.github.com/repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection/required_signatures",
    "enabled": false
  },
  "enforce_admins": {
    "url": "https://api.github.com/repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection/enforce_admins",
    "enabled": true
  },
  "required_linear_history": {"enabled": false},
  "allow_force_pushes": {"enabled": false},
  "allow_deletions": {"enabled": false},
  "block_creations": {"enabled": false},
  "required_conversation_resolution": {"enabled": false},
  "lock_branch": {"enabled": false},
  "allow_fork_syncing": {"enabled": false}
}
```

### 4.4 Vérifications post-protection : immutabilité de `master`, fusionnabilité PR #89–#92 et intégrité locale

1. **Immutabilité de `origin/master`** :
   - `git ls-remote origin refs/heads/master` → `b9737c1abc487a60ade16796548e018e9e904805	refs/heads/master` (aucun merge, aucun push).
2. **Fusionnabilité des PR sous protection active (`gh pr view`)** :

| PR | Branche (`headRefName`) | `headRefOid` | `mergeable` | `mergeStateStatus` | `reviewDecision` |
|---|---|---|---|---|---|
| **#89** | `fix/municipal-budget-display-reliability` | `cc30cf85b67504316f68b6e9bb770790ca8c9912` | `MERGEABLE` | `CLEAN` | `""` |
| **#90** | `fix/spotlight-routing-and-institution-ui-consistency` | `7e4dc823820caf4344c7de4043d4c047f3f8a779` | `MERGEABLE` | `CLEAN` | `""` |
| **#91** | `fix/artci-official-links` | `0af5c34870ff4be99b04ca56f94991058f9679cd` | `MERGEABLE` | `CLEAN` | `""` |
| **#92** | `docs/closing-handoff-20261129` | `fa7526a11a38b971ffb33dc0361e49deb572e652` | `MERGEABLE` | `CLEAN` | `""` |

3. **Intégrité du répertoire de travail principal** :
   - `git status --short` confirme que seuls les 3 éléments non suivis préexistants sont présents et intacts (`?? .agents/`, `?? scripts/adversarial-stress-m4-rep.mjs`, `?? scripts/adversarial-stress-m4.mjs`), et `git worktree list` n'affiche que le dépôt principal.
