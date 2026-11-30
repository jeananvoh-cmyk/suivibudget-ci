# Handoff de Clôture & Décision Finale — SuiviBudget Côte d’Ivoire (`handoff_GO_FINAL.md`)

- **Date :** 29 novembre 2026
- **Dépôt :** `jeananvoh-cmyk/suivibudget-ci` ([workspace](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci))
- **Projet Supabase autorisé :** `cdesuvcozcetdtvibgqs` (`eu-west-1` — **`0` écriture, `0` migration appliquée**)
- **Production Vercel actuelle (`master`) :** `b9737c1abc487a60ade16796548e018e9e904805` (Deployment `8136562133` — **non modifié**)

---

## 1. Ce qui était déjà validé et simplement réutilisé (`VALIDÉ ANTÉRIEUREMENT`)

Conformément aux règles de gouvernance (Section 2), aucun audit antérieur valide n’a été recommencé :
1. **Indicateurs nationaux et page d’accueil** (`17 350,2 Mds FCFA` budget État, `4 195,7 Mds FCFA` investissements LFI 2026, `3 279` projets physiques réconciliés = `1 332,6 Mds FCFA`, `3 278` hors marché pluriannuel 2021 de `104,7 Mds FCFA`, `232` collectivités + `2` districts, redirections sectorielles 1:1, suppression des marqueurs IA) — validés par les PR #68, #85, #86 et #87 (`1b7a4cb`).
2. **Rapprochement documentaire des 35 ministères** (34 sections LFI Art. 14–15, 161 programmes DPPD-PAP, C2D, Décret 2026-84, ministère pilote MMPE `gov-008`, section partagée `229` non dupliquée, 10 portefeuilles retenus `WITHHELD`) — validé par les PR #25–#31 (`eda34b4`), #41, #42, #58 (`18dba91`) et la recette ciblée Teamwork ([rapport_recette_ministeres_institutions_regulateurs.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/rapport_recette_ministeres_institutions_regulateurs.md)).
3. **Rapprochement des 14 Institutions de la République et de l’Annexe 7** (`89/89` pages, `13` sections LFI, non-additivité HABG/IGE dans la section `103`, écart documenté CESEC LFI vs Annexe 7, Cour Suprême `null`, neutralisation des ventilations fonctionnement/investissement non sourcées) — validé par les PR #38, #55, #56 (`a915c51`), #58 (`18dba91`) et la recette Teamwork.
4. **Isolation des 7 Autorités de régulation et retrait des montants historiques sans preuve** (Annexe 6 ASS pour ARCOP, HACA, CNDH, CAIDP ; subvention partielle AIRP ; maintien à `null` / `Non documenté` pour ARTCI et ANARE-CI sans élargissement aux EPN) — validé par les PR #39, #40, #43 (`6563542`) et #58.
5. **Recette transversale des Lots 1 à 8 des parcours financiers communaux sur la PR #89 (`c7c9f0b`)** (46 BP `OFFICIAL_PRIMITIVE_BUDGETS` / 47 collectivités `LOCAL_BUDGETS_REFERENTIAL` + Tiassalé / 48 fiches + Bingerville V1/V2, 234 dotations LFI + 9 communes sans ligne nominative LFI, comparateur 5 paires, CA 2024 Cocody/Tiassalé/Bingerville/Abobo, ouverture réelle du PDF Cocody via `public-document-url` HTTP `200`, protection par liste blanche des exports CSV/JSON contre toute fuite de notes internes) — validée dans [rapport_recette_transversale_pr89.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/rapport_recette_transversale_pr89.md).
6. **Sécurité backend Supabase, RLS et workflow administrateur** (`34` migrations, RBAC `profiles.role`, durcissement des 21 fonctions `SECURITY DEFINER`, stockage privé signé, pagination contrôlée Cocody `44` pages physiques / page `24/45` absente) — validés par les PR #62, #63, #65 et #68 ([AGENT_HANDOFF.md](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/docs/AGENT_HANDOFF.md)).

---

## 2. Ce qui a réellement été contrôlé ou corrigé pendant cette mission (`VALIDÉ`)

1. **Étape A — Résolution de la réserve ARTCI et contrôle ANARE-CI ([rapport_reserve_artci.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/rapport_reserve_artci.md)) :**
   - Audit exhaustif du code et de Supabase Production (`0` ligne distante pour `aai-artci` / `aai-anare` dans `institutions`, `public_documents` et `local_budgets`).
   - Tests HTTP réels (`HEAD` & `GET` User-Agent Chrome) et navigation Chromium réelle depuis l’application locale (`http://127.0.0.1:4173/institutions/regulateurs`) en desktop (`1280×800`) et mobile (`390×844`, `overflowX: false`, `0` erreur console), avec **8 captures datées** dans `cloture_artci_evidence/`.
   - **Preuve ARTCI :** `https://www.artci.ci` n’est pas en 404 ; il redirige en `301` vers l’URL canonique **`https://artci.ci/`** (`HTTP 200 OK`, `311 840` octets, `<link rel="canonical" href="https://artci.ci/" />`, titre officiel vérifié ; blocage `NinjaFirewall 403` uniquement sous navigateur headless `HeadlessChrome`). En revanche, la page Facebook `https://www.facebook.com/ARTCIOfficiel` était réellement cassée (« Ce contenu n’est pas disponible pour le moment »).
   - **Correctif isolé ARTCI (PR #91, commit `0af5c34`) :** alignement de `aai-artci.website` et des 2 `officialPortalUrl` CAIDP sur l’URL canonique `https://artci.ci`, remplacement de `facebook_url` par la page officielle **`https://www.facebook.com/artcipageofficielle`** (extraite du HTML de `https://artci.ci/` et vérifiée visuellement en navigateur dans [02b_artci_facebook_officielle.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/02b_artci_facebook_officielle.png)), et ajout du test unitaire `src/utils/__tests__/regulatorOfficialLinks.test.ts` (`3/3` PASS).
   - **Preuve ANARE-CI :** domaine officiel `https://www.anare.ci` → `https://anare.ci/` confirmé par `gouv.ci` et `energie.gouv.ci` (sous-pages `/pages/contact/` et `/documents/rapports-dactivites/` en `HTTP 200 OK`), mais **la page d’accueil `https://anare.ci/` renvoie actuellement `HTTP 500 Internal Server Error` avec une erreur critique WordPress côté serveur ANARE-CI** ([05_anare_website_live.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/05_anare_website_live.png)) et `AnareCiOfficiel` est indisponible sans URL de remplacement vérifiée. Conformément à la règle 5, l’adresse officielle est conservée et l’indisponibilité externe est maintenue en réserve explicite.
2. **Étape B — Finalisation du circuit des corrections Spotlight ([rapport_non_regression.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/rapport_non_regression.md)) :**
   - Vérification complète du diff des commits `144a3c7` et `7e4dc82` (confirmant les correctifs A1, A3, A4, A5 et leurs 3 suites de tests `7/7` PASS).
   - Vérification de compatibilité `git merge-tree --write-tree` entre PR #89, PR #90 et PR #91 : **code `0` (0 conflit)** sur les 2 seuls fichiers partagés (`LocalBudgetHistoryView.tsx` et `SpotlightSearchModal.tsx`).
   - Ouverture de la **PR dédiée #90** (sans fusion) et validation de son check GitHub Actions `Quality / verify` (**`SUCCESS`**, run `46318890081`) et de sa Preview Vercel (**`SUCCESS`**, `8151898288`).
3. **Étapes C, D & E — Vérification en lecture seule de Supabase Production, des PR, des checks CI et des Previews Vercel ([matrice_cloture_generale.md](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/matrice_cloture_generale.md)) :**
   - Recoupement direct avec `public.local_budgets` sur `cdesuvcozcetdtvibgqs` confirmant l’efficacité en conditions réelles des protections de la PR #89 (Cocody, Bingerville V2, Tiassalé 2024).
   - Vérification `npm run verify:supabase:read-only` = **`PASS`** (`remoteSupabaseWrites: 0`), `34/34` migrations synchronisées (`0` migration en attente), `34/34` tables `public.*` avec RLS activé (`rowsecurity = true`), et inspection des advisors sécurité/performance.

---

## 3. Références Exactes des Commits, Branches et PR

- **Production (`origin/master`) :** `b9737c1abc487a60ade16796548e018e9e904805` (Deployment Production `8136562133`)
- **PR #89 (Budgets communaux) :** https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89
  - Branche : `fix/municipal-budget-display-reliability`
  - HEAD : **`c7c9f0b009063114cc67a92cb777553ee394a8ed`** (`OPEN`, non fusionnée, intacte)
  - Preview Vercel : https://suivibudget-b7lfl66ti-jeananvoh-8596s-projects.vercel.app (alias : https://suivibudget-ci-git-fix-municipa-f3a0d3-jeananvoh-8596s-projects.vercel.app)
- **PR #90 (Routage Spotlight & cohérence UI institutions/régulateurs) :** https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90
  - Branche : `fix/spotlight-routing-and-institution-ui-consistency`
  - Commits : `144a3c7f343ff7b5a4e836ab97e258788da97729` (code) + **`7e4dc823820caf4344c7de4043d4c047f3f8a779`** (tests) (`OPEN`, non fusionnée)
  - Preview Vercel : https://suivibudget-jzeb4pz9k-jeananvoh-8596s-projects.vercel.app
- **PR #91 (Liens officiels vérifiés ARTCI) :** https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91
  - Branche : `fix/artci-official-links`
  - HEAD : **`0af5c34870ff4be99b04ca56f94991058f9679cd`** (`OPEN`, non fusionnée)
  - Preview Vercel : https://suivibudget-o3krzqzub-jeananvoh-8596s-projects.vercel.app

---

## 4. Résultats des Tests et Checks CI

- **PR #89 (`c7c9f0b`) :** `npm test` **`82/82` fichiers (`1 026/1 026` tests) PASS** | `npm run build` **PASS** | `npm run build:review` **PASS** | CI GitHub `verify` ([run `46288368640`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46288368640/job/141426073720)) **`SUCCESS`** | Vercel Preview **`SUCCESS`**.
- **PR #90 (`7e4dc82`) :** suites ciblées **`3/3` fichiers (`7/7` tests) PASS** | `npm test` **`82/82` fichiers (`1 015/1 015` tests) PASS** | `npm run build` **PASS** | `npm run build:review` **PASS** | CI GitHub `verify` ([run `46318890081`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46318890081/job/141522129936)) **`SUCCESS`** | Vercel Preview **`SUCCESS`**.
- **PR #91 (`0af5c34`) :** suites ciblées **`4/4` fichiers (`77/77` tests) PASS** | `npm test` **`80/80` fichiers (`1 011/1 011` tests) PASS** | `npm run build` **PASS** | `npm run build:review` **PASS** | CI GitHub `verify` ([run `46319420563`](https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46319420563/job/141523827463)) **`SUCCESS`** | Vercel Preview **`SUCCESS`**.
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
   - **10 portefeuilles ministériels `WITHHELD`** (dont `gov-007`/`gov-024`, constat A2) : réserve documentaire légale maintenue.
4. **R-TECH-P2 / P3 (Réserves techniques mineures non bloquantes pour suivi ultérieur) :**
   - **P2 :** Vignette CA archivée Tiassalé dans `LocalBudgetHistoryView.tsx:148-154` affichant `Solde de clôture : +0 FCFA` lorsque `reconciliation_status === 'SOURCE_ANOMALY'` (l’onglet principal *Exécution 2024 CA Certifié* affiche déjà `Résultat de clôture à confirmer`).
   - **P2 :** `source_document_sha256: null` dans le fichier JSON exporté du CA 2024 de Cocody (`AdministrativeAccountView.tsx:222`), bien que le SHA-256 (`941c399b...`) soit affiché en Rubrique 6 via `public_documents`.
   - **P2 / INFO Supabase :** Avertissement Dashboard Auth `auth_leaked_password_protection` (`WARN`) et `15` `WARN` performance `multiple_permissive_policies` déjà analysés dans [SUPABASE_ADVISOR_TRIAGE_20261115.md](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/docs/audits/SUPABASE_ADVISOR_TRIAGE_20261115.md).
   - **P3 UX :** Requête Spotlight `"Mairie du Plateau"` (libellé CSV `"Mairie de Le Plateau"`), re-sélection identique dans Spotlight après effacement manuel du filtre local, sensibilité aux accents de la recherche locale sur `NationalInstitutionsPage`/`MinistriesPage`, et portrait externe du maire de Cocody en `404`/`ORB`.

---

## 6. Décision Finale de Clôture (Section 10)

### Décision : **`GO SOUS RÉSERVES`**

**Justification factuelle au regard des conditions de la Section 10 :**
- **Aucune anomalie P0 ou P1 financière ou fonctionnelle ne subsiste** sur l’ensemble des parcours (Accueil, Budget État, 35 Ministères, 14 Institutions/Annexe 7, 7 Régulateurs dont ARTCI et ANARE-CI, 232 Collectivités/BP/LFI/Comparateur/CA 2024, Recherche Spotlight, Documents et Exports).
- **Aucun montant non documenté n’est présenté comme officiel** (`UNKNOWN ≠ 0`, 46 BP qualifiés en sources secondaires, 9 communes sans ligne nominative LFI protégées, ARTCI et ANARE-CI à `null` / `Non documenté`).
- **La réserve ARTCI est levée avec preuves** (HTTP `200 OK` sur `https://artci.ci/`, page Facebook officielle `https://www.facebook.com/artcipageofficielle` corrigée et vérifiée dans la **PR #91** `0af5c34`).
- Conformément à la règle *« Ne jamais transformer une réserve non résolue en validation pour obtenir un GO »*, la décision retenue est **`GO SOUS RÉSERVES`** (et non `GO` sans réserve) afin d’acter en toute transparence l’indisponibilité externe actuelle du serveur WordPress de l’accueil ANARE-CI (`HTTP 500` sur `https://anare.ci/`), la collecte documentaire primaire en cours (BP officiels mairies, budgets ARTCI/ANARE-CI) et les réserves mineures P2/P3 listées en Section 5.

---

## 7. Actions Nécessitant l’Autorisation Explicite du Propriétaire du Projet

Aucune de ces actions n’a été exécutée automatiquement :
1. **Autorisation de fusion sur `master` (et déploiement Production Vercel associé) des 3 PR validées en CI :**
   - Ordre de fusion recommandé (sans conflit `git merge-tree = 0`) :
     1. **[PR #89](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89)** (`fix/municipal-budget-display-reliability` @ `c7c9f0b009063114cc67a92cb777553ee394a8ed`)
     2. **[PR #90](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/90)** (`fix/spotlight-routing-and-institution-ui-consistency` @ `7e4dc823820caf4344c7de4043d4c047f3f8a779`)
     3. **[PR #91](https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91)** (`fix/artci-official-links` @ `0af5c34870ff4be99b04ca56f94991058f9679cd`)
2. **Activation optionnelle dans le Dashboard Supabase Production (`cdesuvcozcetdtvibgqs`) :**
   - Activer **Leaked Password Protection** (`password_hibp_enabled`) dans *Authentication → Attack Protection* pour lever l’unique avertissement `WARN` du Security Advisor Supabase.
3. **Arbitrage fonctionnel optionnel (post-GO) :**
   - Décider s’il faut ouvrir une PR mineure de suivi pour les 2 réserves P2 (`LocalBudgetHistoryView.tsx:148-154` vignette CA archivée Tiassalé `+0 FCFA` et `source_document_sha256` dans l’export JSON CA Cocody) et s’il faut conserver ou masquer temporairement `facebook_url` sur la fiche ANARE-CI tant que `AnareCiOfficiel` reste indisponible.
