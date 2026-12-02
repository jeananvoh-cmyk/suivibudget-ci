# Preuves Techniques GitHub, Supabase & Vercel — SuiviBudget Côte d’Ivoire

- **Date de collecte vérifiée :** 2 décembre 2026 (UTC)
- **Méthode :** API REST GitHub (TLS vérifié), commandes Git locales (`fetch --all --prune`, `merge-tree --write-tree`), requêtes SQL Supabase strictement en lecture seule (`cdesuvcozcetdtvibgqs`, `0` écriture), `npm run verify:supabase:read-only`, résolutions DNS et contrôles HTTP/Playwright en direct.

---

## 1. Preuves GitHub & Réconciliation des PR #89, #90, #91 et #92

### 1.1 État réel de `origin/master` et des 4 PR au 2 décembre 2026

- **Branche de référence `origin/master` :** `b9737c1abc487a60ade16796548e018e9e904805` *(inchangée, `0` fusion, `0` push direct)*.

| PR | Branche source → Base | HEAD SHA contrôlé | État / Mergeable | Revues GitHub | CI `Quality / verify` | Vercel Preview | Fichiers modifiés |
|---|---|---|---|---|---|---|---|
| **[#89](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89)** | `fix/municipal-budget-display-reliability` → `master` | `cc30cf85b67504316f68b6e9bb770790ca8c9912` | `OPEN`, `merged: false`, `mergeable: true`, `clean` | `[]` *(revue technique dans PR #92)* | **`SUCCESS`** ([Job `142255089004`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46534018538/job/142255089004)) | **`SUCCESS`** (`BtDgzKoyrTSUGPoMXXk7ecdDSjhZ`) | `25` |
| **[#90](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90)** | `fix/spotlight-routing-and-institution-ui-consistency` → `master` | `7e4dc823820caf4344c7de4043d4c047f3f8a779` | `OPEN`, `merged: false`, `mergeable: true`, `clean` | `[]` *(revue technique dans PR #92)* | **`SUCCESS`** ([Job `141522129936`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46318890081/job/141522129936)) | **`SUCCESS`** (`5GyTSbJ3RSDcEMXra5FW5sw9XcTH`) | `13` |
| **[#91](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91)** | `fix/artci-official-links` → `master` | `0af5c34870ff4be99b04ca56f94991058f9679cd` | `OPEN`, `merged: false`, `mergeable: true`, `clean` | `[]` *(revue technique dans PR #92)* | **`SUCCESS`** ([Job `141523827463`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46319420563/job/141523827463)) | **`SUCCESS`** (`AFZbPFys2YPLwcjBPH36LBD6MGuk`) | `3` |
| **[#92](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/92)** | `docs/closing-handoff-20261129` → `master` | `56e323d76864bc39f09ccb1cf4a0f73e8b8743ec` *(avant ajout des 5 livrables)* | `OPEN`, `merged: false`, `mergeable: true`, `clean` | `[]` | **`SUCCESS`** (`Job 142319808788`) | **`SUCCESS`** (`E7JFibVMWVXdHq6Qa4eQuX5vgA7g`) | `84` *(avant ce commit)* |

### 1.2 Dépendances, recouvrement et fusion à blanc séquentielle (`git merge-tree --write-tree`)

- **Recouvrement des fichiers entre PR :** seuls `2` fichiers sont modifiés à la fois par PR #89 et PR #90 (`src/components/LocalBudgetHistoryView.tsx` et `src/components/SpotlightSearchModal.tsx`), dans des zones disjointes sans aucune contradiction sémantique. PR #91 (`3` fichiers) et PR #92 (`docs/audits/cloture/*`) n’ont aucun fichier partagé avec les autres PR.
- **Simulation séquentielle exécutée le 2 décembre 2026 (sans modification de branche) :**
  1. `origin/master` + `#89` → exit **`0`**, arbre `a229596414f0c951603efb7ee2ef2d1efc77b3f2`
  2. `origin/master` + `#89` + `#90` → exit **`0`**, arbre `3c0a52fae36886bee92c3757e38ee0782c1f783c`
  3. `origin/master` + `#89` + `#90` + `#91` → exit **`0`**, arbre `7205cb9dde3c6cb106095c4749f160c6484b52ce` *(validé en worktree isolé : `86/86` fichiers, `1 038/1 038` tests PASS, `tsc --noEmit` exit `0`, `npm run build` & `build:review` PASS — voir [rapport_revue_independante_pr89_90_91.md](./rapport_revue_independante_pr89_90_91.md))*
  4. `origin/master` + `#89` + `#90` + `#91` + `#92` (`56e323d`) → exit **`0`**, arbre `cb7bd6fe3badf5803d3d00535d01f6b581111c67`
- **Ordre d’intégration recommandé :** **`#89` → `#90` → `#91` → `#92`** (avec contrôle `verify` sur `master` après chaque fusion ; **aucune fusion exécutée sans autorisation explicite du propriétaire**).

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

*(Correction factuelle par rapport à des formulations intermédiaires antérieures : `strict`, `dismiss_stale_reviews` et `required_conversation_resolution` sont bien `false` sur l’API live le 2 décembre 2026.)*

---

## 2. Audit Supabase en Lecture Seule (`cdesuvcozcetdtvibgqs`)

### 2.1 État global, migrations et RLS (2026-12-02)

- **Projet autorisé :** `cdesuvcozcetdtvibgqs` (`eu-west-1`).
- **Garde-fou lecture seule :** `npm run verify:supabase:read-only` → **`PASS`** (`remoteSupabaseWrites: 0`).
- **Migrations :** **`34/34`** migrations appliquées en Production, strictement synchronisées 1:1 avec `supabase/migrations/` (`0` migration en attente, `0` dérive).
- **Activation RLS :**
  - **`34/34`** tables du schéma `public.*` ont `rowsecurity = true`.
  - **`2/2`** tables du schéma `private.*` (`admin_document_file_checks`, `document_delivery_receipts`) ne sont pas exposées à PostgREST et portent `acl = {postgres=arwdDxtm/postgres}`.
- **Politiques sensibles contrôlées :**
  - `budget_revenue_sources` et `budget_sources` : accès public conditionné à `EXISTS (SELECT 1 FROM local_budgets lb WHERE lb.status = 'PUBLISHED')` (`0` ligne).
  - `projects`, `site_settings`, `sources` : accès restreint au personnel habilité (`private.has_staff_role(...)`, `0` ligne).
  - Tables intentionnellement publiques (`apec_cycles`, `budget_glossary`, `proof_confirmations`, `caidp_document_requests_log`, `newsletter_subscribers`) : politiques `SELECT`/`INSERT` conformes aux parcours citoyens.

### 2.2 Audit des données communales en base (lecture seule)

| Table | Volume | Détail vérifié le 2026-12-02 | Incidence & doublons |
|---|---|---|---|
| `public.institutions` | `4` lignes | `inst-com-abobo`, `inst-com-bingerville`, `inst-com-cocody`, `inst-com-tiassale` (`total_budget_fcfa: null`, `publication_status: 'PUBLISHED'`) | Cohérent (`0` montant inventé) |
| `public.local_budgets` | `3` lignes | 1. `inst-com-bingerville` 2026 `AUTORISATION_EXECUTION` v2 (`4 046 222 000`, `EXACT`, `SECONDARY_TO_CORROBORATE`, `is_current_version: false`)<br>2. `inst-com-cocody` 2026 `PRIMITIF_ADOPTE` v1 (**`19 764 660 000`, `amount_precision: "EXACT"`**, `SECONDARY_TO_CORROBORATE`, `is_current_version: false`)<br>3. `inst-com-tiassale` 2024 `PRIMITIF_ADOPTE` v1 (`820 150 000`, `APPROXIMATE`, `notes` commençant par `"Suivi interne : BP 2024..."`) | **`0` doublon / `0` version courante concurrente** (`current_flags: 0`). **La ligne Cocody `EXACT` explique l’écrasement encore visible sur Production `b9737c1` et est neutralisée côté code par PR #89.** |
| `public.administrative_accounts` | `4` lignes | `ca-abobo-2024` (`VERIFIED`, masqué par RLS), `ca-bingerville-2024` (`VERIFIED`, masqué par RLS), `ca-cocody-2024` (`PUBLISHED`, `RECONCILED`, `source_document_id: doc-dff4865a-c6a8-418e-8895-626258e409d0`), `ca-tiassale-2024` (`PUBLISHED`, `SOURCE_ANOMALY`, `surplus_or_deficit: 0`, `notes` commençant par `"Suivi interne : CA 2024 officiel..."`) | Cohérent avec les garde-fous PR #89 (`Résultat de clôture à confirmer`, filtrage `"Suivi interne"`, résolution SHA-256) |
| `public.public_documents` | `1` ligne | `doc-dff4865a-c6a8-418e-8895-626258e409d0` (CA 2024 Cocody, `PUBLISHED`, `page_count: 44`, `checksum_sha256: 941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf`) | Intégrité SHA-256 confirmée |

### 2.3 Classification réglementaire des constats Supabase (4 catégories)

1. **Anomalies bloquantes :** **`0`**.
2. **Avertissements de sécurité :** **`1`** (`WARN` — `auth_leaked_password_protection` : protection contre les mots de passe compromis HaveIBeenPwned non activée dans Supabase Auth ; **`0` erreur RLS**, `0` exposition non autorisée).
3. **Recommandations de performance :**
   - `15` `WARN` (`multiple_permissive_policies` — politiques RLS permissives combinées déjà triées dans [SUPABASE_ADVISOR_TRIAGE_20261115.md](../SUPABASE_ADVISOR_TRIAGE_20261115.md)) ;
   - `8` `INFO` (`unindexed_foreign_keys`) ;
   - `30` `INFO` (`unused_index`).
4. **Réserves nécessitant une intervention du propriétaire :**
   - Activer **Leaked Password Protection** dans le Dashboard Supabase (`cdesuvcozcetdtvibgqs` → *Authentication → Attack Protection*).
   - *(Optionnel, après fusion de PR #89 et sous autorisation explicite)* Aligner en base la ligne legacy `public.local_budgets` de Cocody (`19 764 660 000` / `EXACT` → `19 700 000 000` / `APPROXIMATE`) pour hygiène de données.

---

## 3. Déploiements Vercel et Résolution DNS (2026-12-02)

| Cible | État vérifié le 2026-12-02 | Détails techniques |
|---|---|---|
| **Production Vercel (`8136562133`)** | **`ACTIVE` sur `b9737c1`** | Créé le `2026-11-28T22:27:54Z` ; SHA `b9737c1abc487a60ade16796548e018e9e904805` ; alias public **`https://suivibudget.vercel.app/`** répond **`HTTP 200 OK`** (bundle `assets/index-CPLGygoS.js`). L’URL de déploiement interne `https://suivibudget-mz0o2rd0c-jeananvoh-8596s-projects.vercel.app` est protégée par SSO Vercel. |
| **Domaine cible `https://suivibudget.ci`** | **`ENOTFOUND` (DNS absent)** | `suivibudget.ci` et `www.suivibudget.ci` échouent en résolution DNS (`Le nom DNS n'existe pas`). `suivibudget-ci.vercel.app` renvoie `HTTP 404`. |
| **Previews PR #89, #90, #91, #92** | **`SUCCESS` (SSO Vercel)** | Les 4 builds/déploiements Preview sont `SUCCESS` côté GitHub Deployments/Checks (`BtDgzKoy...`, `5GyTSbJ3...`, `AFZbPFys...`, `E7JFibVM...`). **Limitation d’accès explicitement signalée (Étape 6) :** les URLs individuelles de Preview Vercel sont protégées par *Vercel Deployment Protection (SSO)*, ce qui empêche une visite anonyme directe sans session Vercel authentifiée ; les contrôles navigateur complets du candidat ont donc été exécutés sur le build de production local (`vite build` + `vite preview`) et complétés par une visite live directe sur `https://suivibudget.vercel.app/`. |
