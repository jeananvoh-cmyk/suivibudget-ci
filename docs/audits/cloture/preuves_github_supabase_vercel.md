# Preuves Techniques GitHub, Supabase & Vercel — SuiviBudget Côte d’Ivoire

- **Date de collecte finale vérifiée :** 2 décembre 2026 (`21:46Z`, post-fusion autorisée et déploiement Production)
- **Méthode :** API REST GitHub (TLS vérifié), fusion séquentielle PR par PR sous contrôle `verify`, requêtes SQL Supabase strictement en lecture seule (`cdesuvcozcetdtvibgqs`, `0` écriture), `npm run verify:supabase:read-only`, résolutions DNS et recette Playwright en direct sur la Production déployée.

---

## 1. Preuves GitHub & Intégration Séquentielle Autorisée (`#89` → `#90` → `#91` → `#92`)

### 1.1 Journal séquentiel exact des fusions sur `master` (2 décembre 2026)

- **Base initiale `origin/master` avant intégration :** `b9737c1abc487a60ade16796548e018e9e904805` (28 nov. 2026).

| Ordre | PR | Branche → Base | HEAD PR fusionné | Commit de fusion sur `master` | CI `Quality / verify` sur `master` | Déploiement Vercel Production |
|---|---|---|---|---|---|---|
| **1** | **[#89](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89)** (`MERGED`) | `fix/municipal-budget-display-reliability` → `master` | `cc30cf85b67504316f68b6e9bb770790ca8c9912` | **`35b29195e521e919a6cfe717065ddf7994ecdb4d`** | **`SUCCESS`** ([Job `143792818621`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46973050905/job/143792818621)) | **`SUCCESS`** (`8FrNEABYDh7xLs6E6T27tDGPRz7A`) |
| **2** | **[#90](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90)** (`MERGED`) | `fix/spotlight-routing-and-institution-ui-consistency` → `master` | `7e4dc823820caf4344c7de4043d4c047f3f8a779` | **`fe2f0207ecc49b394752a0b8477592749c7fd269`** | **`SUCCESS`** ([Job `143794893898`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46973620139/job/143794893898)) | **`SUCCESS`** (Dep. `8238761098`, `75C58Evg5RCsU5W8jRRQYR4BvwWe`) |
| **3** | **[#91](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91)** (`MERGED`) | `fix/artci-official-links` → `master` | `0af5c34870ff4be99b04ca56f94991058f9679cd` | **`6b4e3fc839a93ba86f4b782cf33f8c8fe3a0e6d4`** | **`SUCCESS`** ([Job `143797339049`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46974298900/job/143797339049)) | **`SUCCESS`** (**Dep. `8238855838`**, `JqQFwYCFwsS11t3xpq3nRnLtfoLw`, `2026-12-02T21:27:14Z`) |
| **4** | **[#92](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/92)** (`OPEN` → clôture) | `docs/closing-handoff-20261129` → `master` | Commit final des 5 livrables + preuves live | Fusion immédiate après validation `verify` | Check `verify` requis avant merge | Déploiement docs-only final |

### 1.2 Vérification d’absence de conflit & suite de tests combinée

- Les 2 seuls fichiers partagés entre PR #89 et PR #90 (`src/components/LocalBudgetHistoryView.tsx` et `src/components/SpotlightSearchModal.tsx`) ont fusionné sans aucun conflit (0 conflit sur les 3 merges successifs).
- Exécution combinée complète validée dans [rapport_revue_independante_pr89_90_91.md](./rapport_revue_independante_pr89_90_91.md) et reconfirmée par le job CI `Quality / verify` (`143797339049`) sur `master` `6b4e3fc8` : `86/86` fichiers (`1 038/1 038` tests PASS), `tsc --noEmit`, `npm run build` et `npm run build:review` = **`SUCCESS`**.

### 1.3 Protection de branche `master` (données API réelles du 2026-12-02)

Requête `GET /repos/jeananvoh-cmyk/suivibudget-ci/branches/master/protection` → **`HTTP 200 OK`** :
- `required_status_checks.contexts` : **`["verify"]`**
- `required_status_checks.strict` : **`false`**
- `enforce_admins.enabled` : **`true`**
- `required_pull_request_reviews.required_approving_review_count` : **`0`**
- `required_pull_request_reviews.dismiss_stale_reviews` : **`false`**
- `required_conversation_resolution.enabled` : **`false`**
- `allow_force_pushes.enabled` : **`false`**
- `allow_deletions.enabled` : **`false`**

---

## 2. Audit Supabase en Lecture Seule (`cdesuvcozcetdtvibgqs`)

### 2.1 État global, migrations et RLS (2026-12-02)

- **Projet autorisé :** `cdesuvcozcetdtvibgqs` (`eu-west-1`).
- **Garde-fou lecture seule :** `npm run verify:supabase:read-only` → **`PASS`** (`remoteSupabaseWrites: 0`, `0` migration exécutée).
- **Migrations :** **`34/34`** migrations appliquées en Production, strictement synchronisées 1:1 avec `supabase/migrations/` (`0` migration en attente).
- **Activation RLS :** **`34/34`** tables `public.*` avec `rowsecurity = true` ; **`2/2`** tables `private.*` (`admin_document_file_checks`, `document_delivery_receipts`) non exposées à PostgREST (`acl = {postgres=arwdDxtm/postgres}`).
- **Politiques sensibles :** `budget_revenue_sources` et `budget_sources` filtrées sur `local_budgets.status = 'PUBLISHED'` (`0` ligne) ; `projects`, `site_settings`, `sources` restreintes au staff (`private.has_staff_role(...)`, `0` ligne).

### 2.2 Audit des données communales en base (lecture seule)

| Table | Volume | Détail vérifié le 2026-12-02 | Incidence post-PR #89 |
|---|---|---|---|
| `public.institutions` | `4` lignes | `inst-com-abobo`, `inst-com-bingerville`, `inst-com-cocody`, `inst-com-tiassale` (`total_budget_fcfa: null`, `PUBLISHED`) | Cohérent (`0` montant inventé) |
| `public.local_budgets` | `3` lignes | Bingerville 2026 v2 (`4 046 222 000`, `is_current_version: false`), Cocody 2026 v1 (`19 764 660 000`, `EXACT`, `is_current_version: false`), Tiassalé 2024 v1 (`820 150 000`, `APPROXIMATE`, note `"Suivi interne : ..."`) | **`0` doublon / `0` version courante concurrente** (`current_flags: 0`). La ligne legacy Cocody `EXACT` et la note `"Suivi interne"` Tiassalé sont **neutralisées en Production** par `6b4e3fc8` sans aucune écriture Supabase. |
| `public.administrative_accounts` | `4` lignes | `ca-abobo-2024` (`VERIFIED`, masqué RLS), `ca-bingerville-2024` (`VERIFIED`, masqué RLS), `ca-cocody-2024` (`PUBLISHED`/`RECONCILED`), `ca-tiassale-2024` (`PUBLISHED`/`SOURCE_ANOMALY`, `surplus_or_deficit: 0`, note `"Suivi interne : ..."`) | Garde-fous `Résultat de clôture à confirmer`, SHA-256 et anti-fuite actifs en Production (`6b4e3fc8`). |
| `public.public_documents` | `1` ligne | `doc-dff4865a-c6a8-418e-8895-626258e409d0` (CA 2024 Cocody, `PUBLISHED`, `44` pages, `checksum_sha256: 941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf`) | Vérifié dans l’export JSON Production live. |

### 2.3 Classification réglementaire des constats Supabase (4 catégories)

1. **Anomalies bloquantes :** **`0`**.
2. **Avertissements de sécurité :** **`1`** (`WARN` — `auth_leaked_password_protection` ; **`0` erreur RLS**).
3. **Recommandations de performance :** `15` `WARN` (`multiple_permissive_policies` — triées dans [SUPABASE_ADVISOR_TRIAGE_20261115.md](../SUPABASE_ADVISOR_TRIAGE_20261115.md)), `8` `INFO` (`unindexed_foreign_keys`), `30` `INFO` (`unused_index`).
4. **Réserves nécessitant une intervention du propriétaire :** activer `Leaked Password Protection` dans le Dashboard Supabase Auth (`cdesuvcozcetdtvibgqs`) ; alignement optionnel ultérieur de la ligne legacy Cocody dans `public.local_budgets`.

---

## 3. Déploiements Vercel et Résolution DNS (2026-12-02)

| Cible | État vérifié le 2026-12-02 (`21:35Z`) | Détails techniques |
|---|---|---|
| **Production Vercel (`8238855838`)** | **`ACTIVE / SUCCESS` sur `6b4e3fc8`** | Créé le `2026-12-02T21:27:14Z` ; SHA **`6b4e3fc839a93ba86f4b782cf33f8c8fe3a0e6d4`** ; alias public **`https://suivibudget.vercel.app/`** répond **`HTTP 200 OK`** et sert le nouveau bundle **`assets/index-DyaSSNxV.js`** (remplaçant `assets/index-CPLGygoS.js` de `b9737c1`). L’URL interne `https://suivibudget-fvlry9dr0-jeananvoh-8596s-projects.vercel.app` est protégée par SSO Vercel. |
| **Domaine cible `https://suivibudget.ci`** | **`ENOTFOUND` (DNS absent)** | `suivibudget.ci` et `www.suivibudget.ci` ne résolvent pas dans le DNS ; `suivibudget-ci.vercel.app` renvoie `HTTP 404`. Action registrar `.ci` / Vercel Custom Domain à la main du propriétaire. |
