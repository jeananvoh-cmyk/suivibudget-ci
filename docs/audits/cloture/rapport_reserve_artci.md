# Rapport de Clôture — Étape A : Réserve ARTCI et Contrôle ANARE-CI (`rapport_reserve_artci.md`)

- **Date d’exécution :** 29 novembre 2026
- **Dépôt :** `jeananvoh-cmyk/suivibudget-ci` ([workspace](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci))
- **Branche corrective isolée :** `fix/artci-official-links` — Commit **`0af5c34870ff4be99b04ca56f94991058f9679cd`** (PR **#91** ouverte sur `master` `b9737c1abc487a60ade16796548e018e9e904805`, **non fusionnée**) : https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91
- **Intégrité PR #89 & PR #90 :** PR #89 (`c7c9f0b009063114cc67a92cb777553ee394a8ed`) et PR #90 (`7e4dc823820caf4344c7de4043d4c047f3f8a779`) **strictement intactes** (`0` fichier partagé avec PR #91).

---

## 1. Inventaire complet des URLs et composants dans le code et dans Supabase

### 1.1 Occurrences dans le dépôt (`git grep -n -i -E "https?://.*(artci|anare)"`)
Avant le correctif `0af5c34`, seules **8 occurrences d’URL** existaient dans l’ensemble du dépôt :
1. [regulatoryAuthoritiesData.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/regulatoryAuthoritiesData.ts#L172-L173) (`id: "aai-artci"`) :
   - `website`: `"https://www.artci.ci"` *(corrigé en `"https://artci.ci"` dans `0af5c34`)*
   - `facebook_url`: `"https://www.facebook.com/ARTCIOfficiel"` *(corrigé en `"https://www.facebook.com/artcipageofficielle"` dans `0af5c34`)*
2. [regulatoryAuthoritiesData.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/regulatoryAuthoritiesData.ts#L226-L227) (`id: "aai-anare"`) :
   - `website`: `"https://www.anare.ci"` *(conservé tel quel — voir section 5)*
   - `facebook_url`: `"https://www.facebook.com/AnareCiOfficiel"` *(conservé sans remplacement non vérifié — voir section 5)*
3. [caidpDocumentsCatalog.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/caidpDocumentsCatalog.ts#L633) (`id: 'artci_audit_qualite_service_qos'`) :
   - `officialPortalUrl`: `'https://www.artci.ci'` *(corrigé en `'https://artci.ci'` dans `0af5c34`)*
4. [caidpDocumentsCatalog.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/caidpDocumentsCatalog.ts#L646) (`id: 'artci_observatoire_marche_telecom_mobile_money'`) :
   - `officialPortalUrl`: `'https://www.artci.ci'` *(corrigé en `'https://artci.ci'` dans `0af5c34`)*
5. [caidpDocumentsCatalog.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/caidpDocumentsCatalog.ts#L672) (`id: 'anare_rapport_qualite_electricite_litiges'`) :
   - `officialPortalUrl`: `'https://www.anare.ci'` *(conservé)*
6. [RAPPROCHEMENT_7_AUTORITES_ANNEXE6.md](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/docs/audits/regulators-2026/RAPPROCHEMENT_7_AUTORITES_ANNEXE6.md#L47) :
   - `[ARTCI, site officiel](https://artci.ci/)`
7. **URL historique retirée antérieurement (commit `de0916b6` du 28/09/2026) :** `leader_photo_url: "https://anare.ci/wp-content/uploads/2023/02/DG-scaled.jpg"` avait déjà été remplacé par l’asset local `/images/regulator_anare_amidou_traore.jpg`. Aucun appel externe vers `anare.ci` ou `artci.ci` n’est effectué au chargement de l’application.
8. **Liens vers des documents budgétaires ou réglementaires sur les fiches ARTCI et ANARE-CI :**
   - Dans [institutionBudgetHelper.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/utils/institutionBudgetHelper.ts#L1164-L1185) (`REGULATOR_2026_DOCUMENTED_SCOPES['aai-artci']` et `['aai-anare']`), `reference.amount_fcfa = null`, `reference.source = null` et `supplements = []`.
   - Dans [budgetLinesData.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/budgetLinesData.ts#L27-L28), `REGULATORY_AUTHORITIES_BUDGET_LINES["aai-artci"] = []` et `["aai-anare"] = []`.
   - **Aucun lien PDF budgétaire n’est donc affiché sur les fiches ARTCI et ANARE-CI** (conformément à leur statut `Non documenté` en attente du budget approuvé / rapport financier officiel).

### 1.2 Vérification en lecture seule dans Supabase Production (`cdesuvcozcetdtvibgqs`)
- `public.institutions` : **0 ligne** pour `aai-artci` et `aai-anare` (aucune surcharge distante de `website` ou `facebook_url` dans [RegulatoryAuthoritiesPage.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/pages/institutions/RegulatoryAuthoritiesPage.tsx#L80-L101)).
- `public.public_documents` : **0 ligne** rattachée à `aai-artci` ou `aai-anare`.
- `public.local_budgets` : **0 ligne** rattachée à `aai-artci` ou `aai-anare`.

### 1.3 Composants affichant ou ouvrant ces liens
- [RegulatoryAuthoritiesPage.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/pages/institutions/RegulatoryAuthoritiesPage.tsx#L222-L245) : boutons icônes `Globe` (`item.website`) et `Facebook` (`item.facebook_url`) en pied de carte (`target="_blank" rel="noopener noreferrer"`).
- [InstitutionDetailModal.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/components/InstitutionDetailModal.tsx#L620-L649) (en-tête desktop `hidden sm:inline-flex`) et [InstitutionDetailModal.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/components/InstitutionDetailModal.tsx#L665-L693) (barre mobile `flex sm:hidden`) : boutons `Site Web` (`institution.website`) et `Facebook` (`institution.facebook_url`), filtrés par `isSafeUrl(...)`.
- [OfficialDocRequestModal.tsx](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/components/OfficialDocRequestModal.tsx#L675-L686) : lien `Portail officiel ↗` (`doc.officialPortalUrl`) sur chaque document du catalogue CAIDP.

---

## 2. Vérification des adresses officielles à partir de sources fiables

| Autorité | Canal | Adresse officielle confirmée | Sources institutionnelles de corroboration |
|---|---|---|---|
| **ARTCI** (`aai-artci`) | Site institutionnel | **`https://artci.ci`** (`<link rel="canonical" href="https://artci.ci/" />`) | Portail officiel ARTCI (`https://artci.ci/`), Autorité de protection des données (`autoritedeprotection.ci`), annuaires `gouv.ci`, audit DGBF Annexe 6 ([RAPPROCHEMENT_7_AUTORITES_ANNEXE6.md](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/docs/audits/regulators-2026/RAPPROCHEMENT_7_AUTORITES_ANNEXE6.md#L47)). |
| **ARTCI** (`aai-artci`) | Page Facebook officielle | **`https://www.facebook.com/artcipageofficielle`** | Lien social officiel extrait directement du code HTML de `https://artci.ci/` (`https://web.facebook.com/artcipageofficielle`) et confirmé visuellement sur la page Facebook (« *Page Facebook Officielle de L'Autorité de Régulation des Télécommunications de Côte d'Ivoire* »). |
| **ANARE-CI** (`aai-anare`) | Site institutionnel | **`https://anare.ci`** (`<link rel="canonical" href="https://anare.ci/" />`, accessible aussi via `https://www.anare.ci`) | Portail officiel du Gouvernement (`www.gouv.ci`), Ministère des Mines, du Pétrole et de l'Énergie (`energie.gouv.ci`), `commerce.gouv.ci`, `gcpnd.gouv.ci`, et en-tête/sous-pages de `https://anare.ci/`. |
| **ANARE-CI** (`aai-anare`) | Page Facebook | *Aucune URL Facebook officielle active extractible depuis `anare.ci` à la date du contrôle* (`https://www.facebook.com/AnareCiOfficiel` indisponible ; `anare.ci` ne charge que le SDK `connect.facebook.net/fr_FR/sdk/xfbml.customerchat.js`). | Conformément à la règle 4 (« *Ne pas remplacer le lien par une URL supposée* »), aucun lien de remplacement non vérifié n’a été inventé. |

---

## 3. Résultats HTTP réels, chaîne de redirections et comportement WAF

Tests exécutés le `2026-11-29` (`22:18–22:31 UTC`) par requêtes HTTP `HEAD`, `GET` (User-Agent navigateur standard Chrome 131) et navigation Chromium réelle depuis l’application locale (`http://127.0.0.1:4173/institutions/regulateurs`) :

| URL testée | Méthode / Contexte | Chaîne HTTP & Redirections | Destination finale (`FINAL_URL`) | Code HTTP final | Titre / Contenu observé | Verdict technique |
|---|---|---|---|---|---|---|
| `https://www.artci.ci` | `HEAD` & `GET` (Chrome UA) | `301 Moved Permanently` (`X-Redirect-By: WordPress`, `Location: https://artci.ci/`) → `200 OK` (`Server: Sucuri/Cloudproxy`) | `https://artci.ci/` | **`200 OK`** (`1` redirection, `311 840` octets) | `ARTCI – Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire` (`<link rel="canonical" href="https://artci.ci/" />`, adresse `Marcory Anoumabo`) | **Fonctionnel** (redirige vers l’hôte canonique sans `www`) |
| `https://artci.ci` | `HEAD` & `GET` (Chrome UA) | Direct (`0` redirection, `Server: Sucuri/Cloudproxy`) | `https://artci.ci/` | **`200 OK`** (`0` redirection, `311 840` octets) | `ARTCI – Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire` | **Fonctionnel & Canonique** |
| `https://www.artci.ci` & `https://artci.ci` | Chromium Headless (`Playwright MCP`) | Blocage WAF pare-feu WordPress sur signature `HeadlessChrome` | `https://www.artci.ci/` / `https://artci.ci/` | **`403 Forbidden`** (`NinjaFirewall`) | `NinjaFirewall 403 Forbidden` (`incident ID #5608941`) | **Restriction WAF anti-bot headless uniquement** (le serveur répond `200 OK` hors `HeadlessChrome`) |
| `https://www.facebook.com/ARTCIOfficiel` *(ancienne URL)* | Chromium réel depuis la modale ARTCI | Direct | `https://www.facebook.com/ARTCIOfficiel` | `200` (page d’erreur applicative Facebook) | **« Ce contenu n’est pas disponible pour le moment »** | **CASSÉ / OBSOLÈTE** (remplacé dans `0af5c34`) |
| `https://www.facebook.com/artcipageofficielle` *(nouvelle URL)* | Chromium réel | Direct | `https://www.facebook.com/artcipageofficielle` | **`200 OK`** | `ARTCI \| Abidjan Abidjan \| Facebook` — *« Page Facebook Officielle de L'Autorité de Régulation des Télécommunications de Côte d'Ivoire »* | **Fonctionnel & Officiel** |
| `https://www.anare.ci` | `HEAD` (`curl`) | Direct (`nginx/1.22.1`) | `https://www.anare.ci/` | `403 Forbidden` | Rejet `HEAD` sans User-Agent navigateur | Rejet méthode `HEAD` |
| `https://www.anare.ci` & `https://anare.ci/` | `GET` (Chrome UA) & Chromium réel depuis la modale ANARE-CI | `301 Moved Permanently` (`Location: https://anare.ci/`) → **`500 Internal Server Error`** (`nginx/1.22.1`) | `https://anare.ci/` | **`500 Internal Server Error`** (`201 512` octets) | En-tête `ANARE-CI` suivi de `<div class="wp-die-message">Il y a eu une erreur critique sur ce site. En apprendre plus sur le débogage de WordPress.</div>` | **INDISPONIBILITÉ SERVEUR EXTERNE (erreur critique WordPress sur l’accueil ANARE-CI)** |
| `https://anare.ci/pages/contact/` & `https://anare.ci/documents/rapports-dactivites/` | `GET` (Chrome UA) | `301` → `200 OK` | Sous-pages officielles `anare.ci` | **`200 OK`** | Pages officielles Contact & Rapports d’activités ANARE-CI | **Domaine `anare.ci` actif**, seule la page d’accueil plante en PHP/WordPress |
| `https://www.facebook.com/AnareCiOfficiel` | Chromium réel depuis la modale ANARE-CI | Direct | `https://www.facebook.com/AnareCiOfficiel` | `200` (page d’erreur applicative Facebook) | **« Ce contenu n’est pas disponible pour le moment »** | **INDISPONIBLE** (aucune URL de remplacement officielle publiée sur `anare.ci`) |

---

## 4. Tests réels depuis l’application (Desktop `1280×800` & Mobile `390×844`)

Exécutés sur le serveur local `http://127.0.0.1:4173/institutions/regulateurs` avec **0 erreur console** (`Total messages: 0 (Errors: 0, Warnings: 0)`) et **0 débordement horizontal** sur mobile (`scrollWidth === clientWidth === 390`, `modalOverflowX: false`) :

````carousel
![Modale ARTCI Desktop — Budget Non documenté & liens d'en-tête](C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/01_artci_modal_desktop.png)
<!-- slide -->
![Page Facebook officielle ARTCI vérifiée (artcipageofficielle)](C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/02b_artci_facebook_officielle.png)
<!-- slide -->
![Modale Demande CAIDP ARTCI — liens Portail officiel](C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/03_artci_caidp_modal.png)
<!-- slide -->
![Modale ARTCI Mobile 390x844 — boutons Site Web et Facebook visibles sans débordement](C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/06_artci_modal_mobile.png)
<!-- slide -->
![Modale ANARE-CI Desktop — Budget Non documenté](C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/04_anare_modal_desktop.png)
<!-- slide -->
![Site officiel ANARE-CI ouvert depuis l'application — Erreur critique WordPress (HTTP 500)](C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/05_anare_website_live.png)
<!-- slide -->
![Modale ANARE-CI Mobile 390x844](C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/07_anare_modal_mobile.png)
````

Preuves enregistrées dans `cloture_artci_evidence` :
- [01_artci_modal_desktop.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/01_artci_modal_desktop.png)
- [02_artci_www_live.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/02_artci_www_live.png)
- [02b_artci_facebook_officielle.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/02b_artci_facebook_officielle.png)
- [03_artci_caidp_modal.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/03_artci_caidp_modal.png)
- [04_anare_modal_desktop.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/04_anare_modal_desktop.png)
- [05_anare_website_live.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/05_anare_website_live.png)
- [06_artci_modal_mobile.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/06_artci_modal_mobile.png)
- [07_anare_modal_mobile.png](file:///C:/Users/Couple%20ANVOH/.gemini/antigravity/brain/de35e4de-3e97-4c4c-91f5-35aea9916df1/cloture_artci_evidence/07_anare_modal_mobile.png)

---

## 5. Correctif ciblé appliqué et test de non-régression (PR #91 — `0af5c34`)

Conformément à l’Étape A (§ 6), un correctif isolé a été commité sur la branche dédiée `fix/artci-official-links` (commit **`0af5c34870ff4be99b04ca56f94991058f9679cd`**, PR **#91** : https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/91) :

| Fichier | Champ | Ancienne valeur | Nouvelle valeur (`0af5c34`) | Justification |
|---|---|---|---|---|
| [regulatoryAuthoritiesData.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/regulatoryAuthoritiesData.ts#L172) | `aai-artci.website` | `"https://www.artci.ci"` | **`"https://artci.ci"`** | Aligne l’URL sur le `<link rel="canonical" href="https://artci.ci/" />` officiel et élimine la redirection `301`. |
| [regulatoryAuthoritiesData.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/regulatoryAuthoritiesData.ts#L173) | `aai-artci.facebook_url` | `"https://www.facebook.com/ARTCIOfficiel"` | **`"https://www.facebook.com/artcipageofficielle"`** | Remplace l’URL Facebook cassée par l’URL officielle référencée dans le HTML de `https://artci.ci/` et vérifiée en navigateur réel. |
| [caidpDocumentsCatalog.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/caidpDocumentsCatalog.ts#L633) | `artci_audit_qualite_service_qos.officialPortalUrl` | `'https://www.artci.ci'` | **`'https://artci.ci'`** | Alignement canonique du portail CAIDP ARTCI. |
| [caidpDocumentsCatalog.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/data/caidpDocumentsCatalog.ts#L646) | `artci_observatoire_marche_telecom_mobile_money.officialPortalUrl` | `'https://www.artci.ci'` | **`'https://artci.ci'`** | Alignement canonique du portail CAIDP ARTCI. |
| [regulatorOfficialLinks.test.ts](file:///c:/Users/Couple%20ANVOH/Projects/suivibudget-ci/src/utils/__tests__/regulatorOfficialLinks.test.ts) | *(Nouveau test unitaire)* | — | **3 tests de non-régression** | Vérifie `https://artci.ci`, `https://www.facebook.com/artcipageofficielle`, l’absence de `ARTCIOfficiel`, la préservation du domaine officiel `anare.ci` et la nullité des budgets (`total_budget_fcfa === null`). |

**Résultats des tests sur `0af5c34` :**
- Suites ciblées (`regulatorOfficialLinks`, `regulator2026ProvenanceGate`, `budgetBreakdownIntegrityGate`, `institutionReconciliationE2E`) : **4/4 fichiers, 77/77 tests PASS** (`9.43s`).
- Suite complète `npm test` : **80/80 fichiers, 1 011/1 011 tests PASS** (`113.45s`).
- `npm run build` (`1 772` modules) & `npm run build:review` (`39` modules) : **PASS**.
- `git merge-tree --write-tree` avec PR #89 (`c7c9f0b`) et PR #90 (`7e4dc82`) : **code `0` (0 conflit)**.

---

## 6. Conclusion sans ambiguïté (Critère de sortie A)

1. **ARTCI (`aai-artci`) — RÉSERVE LEVÉE (avec correctif isolé PR #91 `0af5c34` et note technique WAF headless) :**
   - Le site officiel **`https://artci.ci/`** est **en ligne et fonctionnel** (`HTTP 200 OK`, `311 840` octets, certificat TLS valide, `<link rel="canonical" href="https://artci.ci/" />`, titre et contenu officiels vérifiés). Il n’est **pas** en erreur 404. *(Seuls les navigateurs headless automatisés porteurs de la signature `HeadlessChrome` reçoivent un `403` du pare-feu WordPress `NinjaFirewall` d’ARTCI.)*
   - Le lien Facebook obsolète (`ARTCIOfficiel`, indisponible) était le seul lien réellement défaillant de la fiche ARTCI ; il est corrigé vers la page officielle vérifiée **`https://www.facebook.com/artcipageofficielle`** dans la **PR #91** (`0af5c34`), qui aligne également `https://www.artci.ci` sur l’URL canonique `https://artci.ci`.
2. **ANARE-CI (`aai-anare`) — RÉSERVE EXTERNE EXPLICITEMENT MAINTENUE (non bloquante applicativement, lien non déclaré fonctionnel) :**
   - L’adresse **`https://www.anare.ci` → `https://anare.ci/`** est confirmée par les sources gouvernementales (`gouv.ci`, `energie.gouv.ci`) comme le domaine officiel de l’ANARE-CI (et ses sous-pages `/pages/contact/` et `/documents/rapports-dactivites/` répondent `HTTP 200 OK`), **mais la page d’accueil `https://anare.ci/` renvoie actuellement `HTTP 500 Internal Server Error` avec l’écran WordPress « Il y a eu une erreur critique sur ce site »**.
   - La page Facebook `https://www.facebook.com/AnareCiOfficiel` affiche également « Ce contenu n’est pas disponible pour le moment » sans URL de remplacement officielle publiée sur `anare.ci`.
   - Conformément à l’Étape A (§ 4, § 5 et Critère de sortie A), **l’adresse officielle `https://www.anare.ci` est conservée sans inventer d’URL supposée, le lien d’accueil ANARE-CI n’est PAS déclaré fonctionnel, et cette indisponibilité externe du serveur ANARE-CI est maintenue explicitement comme réserve documentée.**
