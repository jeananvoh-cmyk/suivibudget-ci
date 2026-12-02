# Recette Fonctionnelle de Clôture & Production — SuiviBudget Côte d’Ivoire

- **Date de recette live Production post-déploiement :** 2 décembre 2026 (`21:35Z` – `21:46Z`, Playwright Chromium réel)
- **URL de Production recettée :** **`https://suivibudget.vercel.app/`** (`HTTP 200 OK`, Déploiement Vercel **`8238855838`**, commit `master` **`6b4e3fc839a93ba86f4b782cf33f8c8fe3a0e6d4`**, bundle `assets/index-DyaSSNxV.js`)
- **Domaine personnalisé cible :** `https://suivibudget.ci` → **`ENOTFOUND`** (non encore configuré en DNS — suivi dans [actions_restantes.md](./actions_restantes.md))
- **Console navigateur & mise en page :** **`consoleErrors: []`** (`0` erreur), **`mobileOverflowX: false`** (`390×844` et `1280×800`).

---

## 1. Synthèse des 14 Parcours Obligatoires en Production (`6b4e3fc8` / `8238855838`)

| # | Parcours obligatoire | Avant fusion (`b9737c1`) | Après fusion en Production (`6b4e3fc8`, 2026-12-02) | Preuves live & de non-régression |
|---|---|---|---|---|
| **1** | **Accueil et indicateurs nationaux** | PASS | **PASS** — `17 350,2 Mds`, `4 195,7 Mds`, `3 279` projets, `232` collectivités, `0` erreur console | [prod_01_home_desktop.png](./evidence_production_20261202/prod_01_home_desktop.png), [prod_03_home_mobile.png](./evidence_production_20261202/prod_03_home_mobile.png) |
| **2** | **Budget de l’État** | PASS | **PASS** — LFI 2026 + PDF DGBF accessible (`HTTP 200 OK`, `13 706 025` octets) | [rapport_non_regression.md](./rapport_non_regression.md) |
| **3** | **Ministères (35)** | PASS | **PASS** — `35` ministères, 34 sections LFI, 161 programmes DPPD-PAP, MMPE `gov-008`, 10 `WITHHELD`, 2 `SCOPE_EXCEPTIONS` | [01_ministeres_desktop.png](./evidence_ministeres/01_ministeres_desktop.png), [recette_report.json](./evidence_ministeres/recette_report.json) |
| **4** | **Institutions (14)** | ÉCART (`Header` = `13`) | **PASS** — `headerHas14: true`, `headerHasOld13: false`, `14` fiches (`CESEC`, `Cour Suprême`) | Vérification DOM live `6b4e3fc8` + [04_institutions_desktop.png](./evidence_ministeres/04_institutions_desktop.png) |
| **5** | **Régulateurs (7, dont ARTCI & ANARE-CI)** | ÉCART (`ARTCIOfficiel` cassé) | **PASS** — ARTCI : `https://artci.ci/` (`true`), `https://www.facebook.com/artcipageofficielle` (`true`), `ARTCIOfficiel` (`false`), `Non documenté` (`true`), `"pour cette autorité de régulation"` (`true`). ANARE-CI : `Non documenté` (`https://anare.ci/` rétabli en `200 OK` sans budget 2026 publié). | [post_04_artci_live.png](./evidence_production_20261202/post_04_artci_live.png), [prod_04_anare_restored_live.png](./evidence_production_20261202/prod_04_anare_restored_live.png) |
| **6** | **Mairies et collectivités (201 communes + 31 régions)** | ÉCART CRITIQUE (Cocody `19 764 660 000`) | **PASS** — Cocody rétabli à **`Environ 19,7 Milliards FCFA`** (`cocodyCardHasApprox: true`, `cocodyCardHasWrongExact: false`, `cocodyCardHasAmberNotice: true`) ; 46 `OFFICIAL_PRIMITIVE_BUDGETS`, 47 collectivités avec Tiassalé, 48 fiches avec Bingerville V1/V2 | Avant : [prod_02_cocody_pre_merge.png](./evidence_production_20261202/prod_02_cocody_pre_merge.png) → Après : [post_01_cocody_live.png](./evidence_production_20261202/post_01_cocody_live.png) |
| **7** | **Détail des budgets communaux (Cocody, Bingerville, Tiassalé)** | ÉCART CRITIQUE | **PASS** — voir Section 2 ci-dessous (100 % conforme en direct sur les 3 communes sensibles) | [post_01_cocody_live.png](./evidence_production_20261202/post_01_cocody_live.png), [post_02_tiassale_history_live.png](./evidence_production_20261202/post_02_tiassale_history_live.png) |
| **8** | **Recherche et filtres (Spotlight & pages sectorielles)** | ÉCART ROUTAGE | **PASS** — `spotlightHasRegulatorsSection: true` ; recherche `ARTCI` dans Spotlight route directement vers `/institutions/regulateurs` | Vérification live Playwright `6b4e3fc8` |
| **9** | **Comparateur budgétaire LFI** | PARTIEL | **PASS** — Bingerville (`1 017 785 296 FCFA`, `#page=207`) vs Cocody (`Non documenté`, `Écart non calculable`, `#page=207`), aucun montant inventé | [post_03_comparator_live.png](./evidence_production_20261202/post_03_comparator_live.png) |
| **10** | **Sources et traçabilité (`/documents` & CAIDP)** | PASS | **PASS** — `/documents` (LFI 2026 + CA 2024 Cocody 44 p.), portails CAIDP ARTCI alignés sur `https://artci.ci`, SHA-256 exposé dans l’export Cocody | [post_cocody_ca2024_live.json](./evidence_production_20261202/post_cocody_ca2024_live.json) |
| **11** | **Téléchargements et exports (CSV / JSON)** | ÉCART CRITIQUE | **PASS** — exports téléchargés en direct en Production : Cocody CA 2024 JSON (`50 508` octets, `SHA-256 = 941c399b...`, `0` `"Suivi interne"`) et Tiassalé Historique JSON (`3 509` octets, `0` `"Suivi interne"`) | [post_cocody_ca2024_live.json](./evidence_production_20261202/post_cocody_ca2024_live.json), [post_tiassale_hist_live.json](./evidence_production_20261202/post_tiassale_hist_live.json) |
| **12** | **Affichage mobile (`390×844`) et desktop (`1280×800`)** | PASS | **PASS** — `mobileOverflowX: false`, `consoleErrors: []` sur `/institutions/mairies` (Cocody) et `/` | [post_05_mobile_cocody_live.png](./evidence_production_20261202/post_05_mobile_cocody_live.png) |
| **13** | **Authentification et administration (`/admin/login`)** | PASS | **PASS** — `/admin/login` opérationnel, RBAC `profiles.role` + RLS autoritaire | Contrôle live `2026-12-02` + audit RLS |
| **14** | **Dépendances Supabase (`cdesuvcozcetdtvibgqs`)** | RISQUE ÉCRASEMENT | **PASS** — `mergePublishedLocalBudgets()` neutralise en direct la ligne legacy Cocody `EXACT` sans aucune écriture en base (`remoteSupabaseWrites: 0`) | [post_01_cocody_live.png](./evidence_production_20261202/post_01_cocody_live.png), [preuves_github_supabase_vercel.md](./preuves_github_supabase_vercel.md) |

---

## 2. Preuves Détaillées sur les 3 Parcours Financiers Sensibles (Production `6b4e3fc8`)

### 2.1 Cocody (`inst-com-cocody`)
- **Carte & Modale BP 2026 :** affiche **`Environ 19,7 Milliards FCFA`** (`cocodyCardHasApprox: true`, `cocodyModalHasApprox: true`, `cocodyCardHasWrongExact: false`, `cocodyModalHasWrongExact: false`) + encart ambre d’avertissement presse + mention LFI `Non documenté` (`Vérifier dans la Loi de Finances 2026 (PDF p. 207)`) — [post_01_cocody_live.png](./evidence_production_20261202/post_01_cocody_live.png).
- **Export JSON CA 2024 téléchargé en Production :** [post_cocody_ca2024_live.json](./evidence_production_20261202/post_cocody_ca2024_live.json) (`50 508` octets) contient `"source_document_sha256": "941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf"` et **`0`** occurrence `"Suivi interne"`.

### 2.2 Bingerville (`inst-com-bingerville`)
- **Versions BP 2026 :** V2 courante (`4 046 222 000 FCFA`, `AUTORISATION_EXECUTION`) et V1 archivée (`4 144 682 000 FCFA`, `PRIMITIF_ADOPTE`) toutes deux vérifiées en direct (`bingervilleHasV2: true`, `bingervilleHasV1: true`, `bingervilleHasSuiviInterne: false`).
- **Lien LFI 2026 :** `https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf#page=207` (`Loi de Finances 2026 (PDF p. 207)`) vérifié en fiche et dans le comparateur ([post_03_comparator_live.png](./evidence_production_20261202/post_03_comparator_live.png)).

### 2.3 Tiassalé (`inst-com-tiassale`)
- **CA 2024 archivé :** affiche **`Résultat de clôture à confirmer`** en ambre (`tiassaleHasUnconfirmed: true`, `tiassaleHasFakeZero: false`, `tiassaleHasSuiviInterne: false`) — [post_02_tiassale_history_live.png](./evidence_production_20261202/post_02_tiassale_history_live.png).
- **Export JSON Historique téléchargé en Production :** [post_tiassale_hist_live.json](./evidence_production_20261202/post_tiassale_hist_live.json) (`3 509` octets), `0` occurrence `"Suivi interne"`.
