# Handoff de Clôture & Décision Finale — SuiviBudget Côte d’Ivoire (`handoff_GO_FINAL.md`)

- **Date :** 29 novembre – 1er décembre 2026
- **Dépôt :** `jeananvoh-cmyk/suivibudget-ci` ([suivibudget-ci](../../../README.md))
- **Projet Supabase autorisé :** `cdesuvcozcetdtvibgqs` (`eu-west-1` — **`0` écriture, `0` migration appliquée**)
- **Production Vercel actuelle (`master`) :** `b9737c1abc487a60ade16796548e018e9e904805` (Deployment `8136562133` — **non modifié**, branche protégée `HTTP 200 OK`)

---

## 1. Ce qui était déjà validé et simplement réutilisé (`VALIDÉ ANTÉRIEUREMENT`)

Conformément aux règles de gouvernance (Section 2), aucun audit antérieur valide n’a été recommencé :
1. **Indicateurs nationaux et page d’accueil** (`17 350,2 Mds FCFA` budget État, `4 195,7 Mds FCFA` investissements LFI 2026, `3 279` projets physiques réconciliés = `1 332,6 Mds FCFA`, `3 278` hors marché pluriannuel 2021 de `104,7 Mds FCFA`, `232` collectivités + `2` districts, redirections sectorielles 1:1, suppression des marqueurs IA) — validés par les PR #68, #85, #86 et #87 (`1b7a4cb`).
2. **Rapprochement documentaire des 35 ministères** (34 sections LFI Art. 14–15, 161 programmes DPPD-PAP, C2D, Décret 2026-84, ministère pilote MMPE `gov-008`, section partagée `229` non dupliquée, 10 portefeuilles retenus `WITHHELD`) — validé par les PR #25–#31 (`eda34b4`), #41, #42, #58 (`18dba91`) et la recette ciblée Teamwork ([rapport_recette_ministeres_institutions_regulateurs.md](./rapport_recette_ministeres_institutions_regulateurs.md)).
3. **Rapprochement des 14 Institutions de la République et de l’Annexe 7** (`89/89` pages, `13` sections LFI, non-additivité HABG/IGE dans la section `103`, écart documenté CESEC LFI vs Annexe 7, Cour Suprême `null`, neutralisation des ventilations fonctionnement/investissement non sourcées) — validé par les PR #38, #55, #56 (`a915c51`), #58 (`18dba91`) et la recette Teamwork.
4. **Isolation des 7 Autorités de régulation et retrait des montants historiques sans preuve** (Annexe 6 ASS pour ARCOP, HACA, CNDH, CAIDP ; subvention partielle AIRP ; maintien à `null` / `Non documenté` pour ARTCI et ANARE-CI sans élargissement aux EPN) — validé par les PR #39, #40, #43 (`6563542`) et #58.
5. **Recette transversale des Lots 1 à 8 des parcours financiers communaux sur la PR #89 (`c7c9f0b`, complétée par `cc30cf85` pour R1 & R2)** (46 BP `OFFICIAL_PRIMITIVE_BUDGETS` / 47 collectivités `LOCAL_BUDGETS_REFERENTIAL` + Tiassalé / 48 fiches + Bingerville V1/V2, 234 dotations LFI + 9 communes sans ligne nominative LFI, comparateur 5 paires, CA 2024 Cocody/Tiassalé/Bingerville/Abobo, ouverture réelle du PDF Cocody via `public-document-url` HTTP `200`, protection par liste blanche des exports CSV/JSON contre toute fuite de notes internes) — validée dans [rapport_recette_transversale_pr89.md](./rapport_recette_transversale_pr89.md).
6. **Sécurité backend Supabase, RLS et workflow administrateur** (`34` migrations, RBAC `profiles.role`, durcissement des 21 fonctions `SECURITY DEFINER`, stockage privé signé, pagination contrôlée Cocody `44` pages physiques / page `24/45` absente) — validés par les PR #62, #63, #65 et #68 ([AGENT_HANDOFF.md](../../../docs/AGENT_HANDOFF.md)).

---

## 2. Ce qui a réellement été contrôlé ou corrigé pendant cette mission (`VALIDÉ`)

1. **Étape A — Résolution de la réserve ARTCI et contrôle ANARE-CI ([rapport_reserve_artci.md](./rapport_reserve_artci.md)) :**
   - Audit exhaustif du code et de Supabase Production (`0` ligne distante pour `aai-artci` / `aai-anare` dans `institutions`, `public_documents` et `local_budgets`).
   - Tests HTTP réels (`HEAD` & `GET` User-Agent Chrome) et navigation Chromium réelle depuis l’application locale (`http://127.0.0.1:4173/institutions/regulateurs`) en desktop (`1280×800`) et mobile (`390×844`, `overflowX: false`, `0` erreur console), avec **8 captures datées** dans `./evidence_artci/`.
   - **Preuve ARTCI :** `https://www.artci.ci` n’est pas en 404 ; il redirige en `301` vers l’URL canonique **`https://artci.ci/`** (`HTTP 200 OK`, `311 840` octets, `<link rel="canonical" href="https://artci.ci/" />`, titre officiel vérifié ; blocage `NinjaFirewall 403` uniquement sous navigateur headless `HeadlessChrome`). En revanche, la page Facebook `https://www.facebook.com/ARTCIOfficiel` était réellement cassée (« Ce contenu n’est pas disponible pour le moment »).
   - **Correctif isolé ARTCI (PR #91, commit `0af5c34`) :** alignement de `aai-artci.website` et des 2 `officialPortalUrl` CAIDP sur l’URL canonique `https://artci.ci`, remplacement de `facebook_url` par la page officielle **`https://www.facebook.com/artcipageofficielle`** (extraite du HTML de `https://artci.ci/` et vérifiée visuellement en navigateur dans [02b_artci_facebook_officielle.png](./evidence_artci/02b_artci_facebook_officielle.png)), et ajout du test unitaire `src/utils/__tests__/regulatorOfficialLinks.test.ts` (`3/3` PASS).
   - **Preuve ANARE-CI :** domaine officiel `https://www.anare.ci` → `https://anare.ci/` confirmé par `gouv.ci` et `energie.gouv.ci` (sous-pages `/pages/contact/` et `/documents/rapports-dactivites/` en `HTTP 200 OK`), mais **la page d’accueil `https://anare.ci/` renvoie actuellement `HTTP 500 Internal Server Error` avec une erreur critique WordPress côté serveur ANARE-CI** ([05_anare_website_live.png](./evidence_artci/05_anare_website_live.png)) et `AnareCiOfficiel` est indisponible sans URL de remplacement vérifiée. Conformément à la règle 5, l’adresse officielle est conservée et l’indisponibilité externe est maintenue en réserve explicite.
2. **Étape B — Finalisation du circuit des corrections Spotlight ([rapport_non_regression.md](./rapport_non_regression.md)) :**
   - Vérification complète du diff des commits `144a3c7` et `7e4dc82` (confirmant les correctifs A1, A3, A4, A5 et leurs 3 suites de tests `7/7` PASS).
   - Vérification de compatibilité `git merge-tree --write-tree` entre PR #89, PR #90 et PR #91 : **code `0` (0 conflit)** sur les 2 seuls fichiers partagés (`LocalBudgetHistoryView.tsx` et `SpotlightSearchModal.tsx`).
   - Ouverture de la **PR dédiée #90** (sans fusion) et validation de son check GitHub Actions `Quality / verify` (**`SUCCESS`**, run `46318890081`) et de sa Preview Vercel (**`SUCCESS`**, `8151898288`).
3. **Étapes C, D & E — Vérification en lecture seule de Supabase Production, des PR, des checks CI et des Previews Vercel ([matrice_cloture_generale.md](./matrice_cloture_generale.md)) :**
   - Recoupement direct avec `public.local_budgets` sur `cdesuvcozcetdtvibgqs` confirmant l’efficacité en conditions réelles des protections de la PR #89 (Cocody, Bingerville V2, Tiassalé 2024).
   - Vérification `npm run verify:supabase:read-only` = **`PASS`** (`remoteSupabaseWrites: 0`), `34/34` migrations synchronisées (`0` migration en attente), `34/34` tables `public.*` avec RLS activé (`rowsecurity = true`), et inspection des advisors sécurité/performance.
4. **Étape F — Levée des 5 réserves de clôture (`R1`–`R5`) :**
   - **R1 & R2 (Correctifs PR #89 `cc30cf85`) :** suppression du faux `+0 FCFA` sur la vignette archivée Tiassalé CA 2024 (`LocalBudgetHistoryView.tsx` + `budgetCalculations.ts` → `Résultat de clôture à confirmer`, [tiassale_ca2024_history.png](./evidence_pr89/m1_r1_r2/tiassale_ca2024_history.png)) et résolution de `source_document_sha256` (`941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf`) dans l’export JSON Cocody CA 2024 ([cocody_ca2024_rubrique6.png](./evidence_pr89/m1_r1_r2/cocody_ca2024_rubrique6.png), [compte_administratif_Mairie_de_Cocody_2024.json (`cc30cf85`)](./evidence_pr89/m1_r1_r2/compte_administratif_Mairie_de_Cocody_2024.json)).
   - **R3 (Revue indépendante PR #89, #90, #91) :** revue complète des diffs, CI, Previews et exécution combinée 3-way en worktree isolé `%TEMP%` (`7205cb9dde3c6cb106095c4749f160c6484b52ce`, `0` conflit) : `npm test` **`86/86` fichiers (`1 038/1 038` tests) PASS**, `npx tsc --noEmit` exit `0`, `npm run build` (`1 772` modules) & `npm run build:review` (`39` modules) PASS — verdict **`APPROVE / COMPATIBLE`** consigné dans [rapport_revue_independante_pr89_90_91.md](./rapport_revue_independante_pr89_90_91.md).
   - **R4 (Preuves auto-portantes & clarification A2) :** rapatriement complet des captures, exports et rapports dans `./evidence_pr89/`, `./evidence_ministeres/`, `./evidence_artci/` et `./preuves_teamwork/` (`0` chemin local absolu ni lien local) et précision de la qualification `SCOPE_EXCEPTIONS` de `gov-007`/`gov-024`.
   - **R5 (Protection de branche `master`) :** passage vérifié de `HTTP 404` (`Branch not protected`) à **`HTTP 200 OK`** (`enforce_admins: true`, `required_status_checks: ["verify"]`, `required_pull_request_reviews.required_approving_review_count: 0`, `allow_force_pushes: false`, `allow_deletions: false`), avec `origin/master` strictement inchangé sur `b9737c1abc487a60ade16796548e018e9e904805`.

---

## 3. Références Exactes des Commits, Branches et PR

- **Production (`origin/master`) :** `b9737c1abc487a60ade16796548e018e9e904805` (Deployment Production `8136562133`)
- **PR #89 (Budgets communaux + R1 & R2) :** https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89
  - Branche : `fix/municipal-budget-display-reliability`
  - HEAD : **`cc30cf85b67504316f68b6e9bb770790ca8c9912`** *(parent `c7c9f0b009063114cc67a92cb777553ee394a8ed`, `OPEN`, non fusionnée)*
  - Preview Vercel : https://suivibudget-ci-git-fix-municipa-f3a0d3-jeananvoh-8596s-projects.vercel.app (Déploiement [`BtDgzKoyrTSUGPoMXXk7ecdDSjhZ`](https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/BtDgzKoyrTSUGPoMXXk7ecdDSjhZ))
- **PR #90 (Routage Spotlight & cohérence UI institutions/régulateurs) :** https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90
  - Branche : `fix/spotlight-routing-and-institution-ui-consistency`
  - Commits : `144a3c7f343ff7b5a4e836ab97e258788da97729` (code) + **`7e4dc823820caf4344c7de4043d4c047f3f8a779`** (tests) (`OPEN`, non fusionnée)
  - Preview Vercel : https://suivibudget-jzeb4pz9k-jeananvoh-8596s-projects.vercel.app
- **PR #91 (Liens officiels vérifiés ARTCI) :** https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91
  - Branche : `fix/artci-official-links`
  - HEAD : **`0af5c34870ff4be99b04ca56f94991058f9679cd`** (`OPEN`, non fusionnée)
  - Preview Vercel : https://suivibudget-o3krzqzub-jeananvoh-8596s-projects.vercel.app
- **PR #92 (Dossier de clôture & preuves R1–R5) :** https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/92 (`docs/closing-handoff-20261129`, `OPEN`, non fusionnée)

---

## 4. Résultats des Tests et Checks CI

- **PR #89 (`cc30cf85`) :** `npm test` **`82/82` fichiers (`1 028/1 028` tests) PASS** | `npm run build` **PASS** | `npm run build:review` **PASS** | CI GitHub `verify` ([run `46534018538`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46534018538/job/142255089004)) **`SUCCESS`** (`1m23s`) | Vercel Preview **`SUCCESS`**.
- **PR #90 (`7e4dc82`) :** suites ciblées **`3/3` fichiers (`7/7` tests) PASS** | `npm test` **`82/82` fichiers (`1 015/1 015` tests) PASS** | `npm run build` **PASS** | `npm run build:review` **PASS** | CI GitHub `verify` ([run `46318890081`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46318890081/job/141522129936)) **`SUCCESS`** | Vercel Preview **`SUCCESS`**.
- **PR #91 (`0af5c34`) :** suites ciblées **`4/4` fichiers (`77/77` tests) PASS** | `npm test` **`80/80` fichiers (`1 011/1 011` tests) PASS** | `npm run build` **PASS** | `npm run build:review` **PASS** | CI GitHub `verify` ([run `46319420563`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46319420563/job/141523827463)) **`SUCCESS`** | Vercel Preview **`SUCCESS`**.
- **Intégration combinée 3-way (`#89 + #90 + #91`, arbre `7205cb9d`) :** `npm test` **`86/86` fichiers (`1 038/1 038` tests) PASS** | `npx tsc --noEmit` **PASS** | `npm run build` (`1 772` modules) **PASS** | `npm run build:review` (`39` modules) **PASS** ([rapport_revue_independante_pr89_90_91.md](./rapport_revue_independante_pr89_90_91.md)).
- **Garde-fou lecture seule Supabase :** `npm run verify:supabase:read-only` → **`PASS` (`remoteSupabaseWrites: 0`)**.

---

## 5. Réserves Restantes (Explicitement Documentées, Sans Blocage P0/P1)

1. **R-EXT-1 (Externe — Serveur officiel ANARE-CI & page Facebook ANARE-CI) :**
   - La page d’accueil du site officiel `https://anare.ci/` renvoie actuellement **`HTTP 500 Internal Server Error`** (« *Il y a eu une erreur critique sur ce site* » — crash WordPress côté serveur ANARE-CI, alors que les sous-pages `/pages/contact/` et `/documents/rapports-dactivites/` répondent `200 OK`).
   - La page Facebook `https://www.facebook.com/AnareCiOfficiel` affiche « *Ce contenu n’est pas disponible pour le moment* » et aucune URL Facebook de remplacement n’est publiée sur `anare.ci`. Le lien d’accueil ANARE-CI n’est donc pas déclaré fonctionnel tant que l’ANARE-CI n’a pas rétabli son serveur WordPress.
2. **R-EXT-2 (Externe — Pare-feu WAF Headless sur `artci.ci`) :**
   - `https://artci.ci/` répond `HTTP 200 OK` (`311 840` octets) aux requêtes HTTP et navigateurs standards, mais son pare-feu WordPress `NinjaFirewall` bloque (`403 Forbidden`) les navigateurs automatisés porteurs d’un User-Agent `HeadlessChrome`.
3. **R-DOC-1 (Collecte documentaire primaire en attente — traitée honnêtement dans l’interface) :**
   - **ARTCI & ANARE-CI :** budgets globaux 2026 maintenus en `Non documenté` (`null` / `UNKNOWN`) dans l’attente des budgets approuvés / rapports financiers officiels.
   - **46 BP communaux/régionaux (+ Tiassalé) :** maintenus avec leur qualification explicite de sources secondaires (`AIP_REPORTED` / `SECONDARY_TO_CORROBORATE`) dans l’attente des délibérations municipales primaires demandées par courrier.
   - **9 communes d’Abidjan sans ligne nominative LFI 2026** (Abobo, Adjamé, Cocody, Koumassi, Marcory, Plateau, Port-Bouët, Treichville, Yopougon) : maintenues avec la mention explicite `Non documenté — ... Cela ne signifie pas zéro ressource publique` (jamais `0 FCFA`).
   - **10 portefeuilles ministériels `WITHHELD`** (`gov-001`, `gov-006`, `gov-009`, `gov-011`, `gov-012`, `gov-013`, `gov-014`, `gov-022`, `gov-029`, `gov-035`) : réserve documentaire maintenue ; et **2 portefeuilles composites `SCOPE_EXCEPTIONS` (`gov-007` sections `322+328`, `gov-024` sections `331+334`, constat A2)** hors `WITHHELD_MINISTRY_PORTFOLIO_IDS`, dont la carte (`compact={true}`) affiche le CP LFI de section tandis que la modale (`compact={false}`) divulgue en plus le montant historique enregistré sous statut explicite `TO_VERIFY` ([03_gov007_modal_discrepancy.png](./evidence_ministeres/03_gov007_modal_discrepancy.png), [03b_gov024_modal_discrepancy.png](./evidence_ministeres/03b_gov024_modal_discrepancy.png)).
4. **R-TECH-P2 / P3 (Réserves de clôture R1–R2 résolues & suivi non bloquant) :**
   - **R1 (RÉSOLUE sur PR #89 `cc30cf85`) :** Vignette CA archivée Tiassalé dans `LocalBudgetHistoryView.tsx` alignée sur `AdministrativeAccountView.tsx` (`Résultat de clôture à confirmer`, plus aucun faux `+0 FCFA`) — [tiassale_ca2024_history.png](./evidence_pr89/m1_r1_r2/tiassale_ca2024_history.png).
   - **R2 (RÉSOLUE sur PR #89 `cc30cf85`) :** `source_document_sha256` dans l’export JSON CA 2024 de Cocody résolu à `"941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf"` via `matchingDoc` / `dataStore` — [cocody_ca2024_rubrique6.png](./evidence_pr89/m1_r1_r2/cocody_ca2024_rubrique6.png), [compte_administratif_Mairie_de_Cocody_2024.json (`cc30cf85`)](./evidence_pr89/m1_r1_r2/compte_administratif_Mairie_de_Cocody_2024.json).
   - **P2 / INFO Supabase :** Avertissement Dashboard Auth `auth_leaked_password_protection` (`WARN`) et `15` `WARN` performance `multiple_permissive_policies` déjà analysés dans [SUPABASE_ADVISOR_TRIAGE_20261115.md](../../../docs/audits/SUPABASE_ADVISOR_TRIAGE_20261115.md).
   - **P3 UX (suivi ultérieur non bloquant) :** Requête Spotlight `"Mairie du Plateau"` (libellé CSV `"Mairie de Le Plateau"`), re-sélection identique dans Spotlight après effacement manuel du filtre local, sensibilité aux accents de la recherche locale sur `NationalInstitutionsPage`/`MinistriesPage`, et portrait externe du maire de Cocody en `404`/`ORB`.

---

## 6. Décision Finale de Clôture (Section 10)

### Décision : **`GO — PRÊT POUR VALIDATION FINALE`**

**Justification factuelle au regard de la levée complète des réserves R1–R5 :**
- **Les 5 réserves de clôture (`R1`–`R5`) sont intégralement résolues et vérifiées :**
  - **R1 & R2** corrigés et prouvés sur **PR #89 (`cc30cf85`)** (Vitest + Playwright + export JSON SHA-256) ;
  - **R3** validé par revue indépendante des PR #89, #90 et #91 et intégration combinée 3-way **`86/86` fichiers (`1 038/1 038` tests PASS)** dans [rapport_revue_independante_pr89_90_91.md](./rapport_revue_independante_pr89_90_91.md) ;
  - **R4** résolu avec rapatriement complet des captures, exports et rapports dans le dépôt (zéro lien local) et clarification A2 (`SCOPE_EXCEPTIONS`) ;
  - **R5** protection de branche `master` activée et vérifiée (`HTTP 200 OK`, check `verify`, PR requise, `enforce_admins: true`, `allow_force_pushes: false`, `allow_deletions: false`), avec `origin/master` inchangé (`b9737c1abc487a60ade16796548e018e9e904805`).
- **Aucune anomalie P0, P1 ou P2 technique bloquante ne subsiste** sur l’ensemble des parcours, aucun montant non documenté n’est présenté comme officiel (`UNKNOWN ≠ 0`), et la réserve ARTCI est levée avec preuves (**PR #91** `0af5c34`).
- Les éléments externes/documentaires non applicatifs (`R-EXT-1` panne WordPress externe `https://anare.ci/`, `R-EXT-2` WAF headless `artci.ci`, `R-DOC-1` collecte documentaire primaire en cours) ainsi que les suivis optionnels (`P2/INFO Supabase`, `P3 UX`) demeurent explicitement consignés en Section 5 sans bloquer la décision **`GO — PRÊT POUR VALIDATION FINALE`**.

---

## 7. Actions Nécessitant l’Autorisation Explicite du Propriétaire du Projet

Aucune de ces actions n’a été exécutée automatiquement (`0` merge sur `master`, `0` déploiement Production, `0` écriture/migration Supabase Production) :
1. **Autorisation de fusion sur `master` (et déploiement Production Vercel associé) des 4 PR validées en CI (sous protection `master` active : PR + check `verify`) :**
   - Ordre de fusion recommandé (sans conflit `git merge-tree = 0`) :
     1. **[PR #89](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89)** (`fix/municipal-budget-display-reliability` @ `cc30cf85b67504316f68b6e9bb770790ca8c9912`)
     2. **[PR #90](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90)** (`fix/spotlight-routing-and-institution-ui-consistency` @ `7e4dc823820caf4344c7de4043d4c047f3f8a779`)
     3. **[PR #91](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91)** (`fix/artci-official-links` @ `0af5c34870ff4be99b04ca56f94991058f9679cd`)
     4. **[PR #92](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/92)** (`docs/closing-handoff-20261129` — dossier de clôture complet)
2. **Activation optionnelle dans le Dashboard Supabase Production (`cdesuvcozcetdtvibgqs`) :**
   - Activer **Leaked Password Protection** (`password_hibp_enabled`) dans *Authentication → Attack Protection* pour lever l’unique avertissement `WARN` du Security Advisor Supabase.
3. **Arbitrage fonctionnel optionnel (post-GO, non bloquant) :**
   - Décider s’il convient de masquer temporairement `facebook_url` sur la fiche ANARE-CI tant que `AnareCiOfficiel` reste indisponible.

