# Rapport d’audit visuel et fonctionnel final — PR #89

> [!NOTE]
> **Archive historique (snapshot `2641657`)** : Ce document est archivé pour traçabilité de l’audit visuel initial sur le commit `2641657` de la PR #89. Les anomalies bloquantes relevées ci-dessous ont été corrigées dans les commits ultérieurs `6c5d280`, `c7c9f0b` et `cc30cf85` (R1 & R2) ; se référer à [rapport_recette_transversale_pr89.md](../rapport_recette_transversale_pr89.md) pour le bilan courant validé.

> [!IMPORTANT]
> **Décision recommandée : `VALIDATION PARTIELLE — CORRECTIONS REQUISES`**  
> Conformément aux règles de clôture, **aucune fusion de la PR #89**, **aucun déploiement en Production**, **aucune modification de Supabase Production** et **aucune modification du dépôt local** n’ont été effectués.

## 1. Périmètre et environnement contrôlés

| Champ | Valeur vérifiée |
|---|---|
| **Projet** | SuiviBudget Côte d’Ivoire (`jeananvoh-cmyk/suivibudget-ci`) |
| **Pull Request** | **#89** — *Fiabilité de l’affichage des budgets communaux* (`fix/municipal-budget-display-reliability`) |
| **Commit contrôlé** | `2641657a49dacb639f4cee6047806d0eacd13176` (CI `verify` = `SUCCESS`, `Vercel Preview Comments` = `SUCCESS`) |
| **URL Preview audité** | https://suivibudget-ci-git-fix-municipa-f3a0d3-jeananvoh-8596s-projects.vercel.app |
| **Pages et flux testés** | `/institutions/mairies`, fiches détaillées (`Budget & Finances`, `Historique & Traçabilité`), comparateur communal (`Bingerville / Cocody`, `Bingerville / Abobo`, `Cocody / Yopougon`) |
| **Viewports testés** | Mobile `360 × 800`, Mobile `390 × 844`, Tablette `768 × 1024`, Desktop `1366 × 768` |
| **Fichiers modifiés par PR #89** | `src/components/CommuneComparatorModal.tsx`, `src/data/localBudgetsReferential.ts`, `src/data/officialPrimitiveBudgets.ts`, `src/utils/__tests__/financialIntegrity.test.ts` |

---

## 2. Tableau récapitulatif de l’audit

| Fonctionnalité | Résultat | Preuve | Anomalie |
|---|---|---|---|
| **Page des communes** | **PASS** | [Capture #1](./pr89_audit/01_page_communes_desktop_1366x768.png) | Chargement HTTP 200 complet (`201` mairies, `30 / 201` BP cités, `192 / 201` dotations État LFI 2026), recherche, filtres lettre/genre et pagination (`1 / 26`) fonctionnels. Anomalies mineures préexistantes : 3 variantes de libellé pour Abidjan dans le filtre District, double chevron sur les `<select>`. |
| **Bingerville** | **PASS** | [Capture #2](./pr89_audit/02_bingerville_fiche_1366x768.png) | Séparation stricte entre BP 2026 (`4 046 222 000 FCFA` : Fonctionnement `1 877 888 000 FCFA` 46 % / Investissement `2 168 334 000 FCFA` 54 %) et LFI 2026 (`1 017 785 296 FCFA` : `224 163 617` / `793 621 679`, p. 207, badge `Ne pas additionner ci-dessus`, 29 lignes). Anomalie non bloquante PR #89 : note v2 modifiée en `4 144 152 000 FCFA` alors que la v1 affichée indique `4 144 682 000 FCFA`. |
| **Cocody** | **FAIL** | [Capture #3](./pr89_audit/03_cocody_fiche_1366x768.png) | **BLOQUANT :** le Preview affiche `19 764 660 000 FCFA` (`19,76 Milliards`) **sans aucun marqueur approximatif** et sans la mention d’incohérence d’unité (`19 764 660 milliards`), car la ligne `PUBLISHED` de Supabase `local_budgets` (`amount_precision: 'EXACT'`) écrase le référentiel PR #89 au runtime. De plus, PR #89 garde une précision à 11 chiffres (`19 764 660 000`) tout en écrivant `19 700 000 000 FCFA` dans sa note. Portrait maire HTTP 404/ORB (préexistant). |
| **Abobo / Yopougon** | **PASS** | [Capture #4](./pr89_audit/04_abobo_sans_dotation_lfi_1366x768.png) | Sur la page des communes et les fiches : Abobo affiche BP `Non documenté` et l’absence de ligne nominative LFI (pp. 200–207) sans jamais afficher `0 FCFA` ; Yopougon affiche BP `Plus de 17 000 000 000 FCFA` (KOACI) et la même mention LFI explicite. *(En revanche, **FAIL** dans le comparateur pour ces deux communes : voir ligne Comparateur.)* |
| **Comparateur** | **FAIL** | [Capture #5](./pr89_audit/05_comparateur_bingerville_cocody_1366x768.png), [Capture #6](./pr89_audit/06_comparateur_bingerville_abobo_1366x768.png) | **BLOQUANT :** pour Cocody, Abobo et Yopougon, `is_tax_quota_commune` court-circuite le nouveau message LFI non nominatif de PR #89 (affiche uniquement `Autonomie Fiscale (Quote-part d'impôts DGI)` sans indiquer « Non documenté » / absence de ligne LFI) et supprime la ligne `Écart entre crédits LFI documentés`. **Anomalie PR #89 :** le lien PDF LFI omet `#page=207`. **Préexistants :** `Comparer` ne pré-sélectionne pas la commune cliquée, compteur `50 opérations` gonflé par région, bloc RI vide, `role="dialog"` absent. |
| **Mobile** | **PASS** | [Capture #7](./pr89_audit/07_mobile_390x844_bingerville_fiche.png) | `360 × 800` et `390 × 844` vérifiés avec `0` débordement horizontal (`scrollWidth <= clientWidth`), montants FCFA non tronqués, liens et boutons utilisables, comparateur lisible. Mineur : léger rognage du sous-titre maire et défilement requis pour voir le 3e sous-onglet `Historique & Traçabilité`. |
| **Desktop** | **PASS** | [Capture #1](./pr89_audit/01_page_communes_desktop_1366x768.png), [Capture #8 (Tablette)](./pr89_audit/08_tablette_768x1024_communes.png) | `1366 × 768` et Tablette `768 × 1024` sans débordement horizontal (`x: 0`), cartes et modales stables, montants FCFA intacts. Mineur : libellés des onglets de `InstitutionDetailModal` légèrement rognés sur le bord droit à `1366 × 768`. |
| **Console / réseau** | **FAIL** | Logs navigateur live (section 5) | **0 nouvelle erreur JS** introduite par PR #89 et **0 erreur** lors des interactions du comparateur. Erreurs préexistantes relevées : 1 erreur CSP sur `https://vercel.live/_next-live/feedback/feedback.js` (Preview Vercel), 1 image HTTP `404` / `ERR_BLOCKED_BY_ORB` (`jean_marc_yace.png` sur Cocody), 1 requête initiale `public_documents` annulée (`status: 0`) puis réussie (`200`). |

---

## 3. Contrôles fonctionnels détaillés (A à E)

### A. Page des communes (`/institutions/mairies`)
- Chargement complet HTTP `200`, compteurs cohérents (`201` mairies, `30 / 201` budgets primitifs cités, `192 / 201` dotations État LFI 2026 documentées), pagination `1 / 26` (`8` communes par page).
- Filtres vérifiés en réel : lettre `B` (`26` résultats), genre `Femmes` (`25` résultats), réinitialisation `TOUTES` / `Tous` (`201` résultats), recherche textuelle sur `Bingerville`, `Cocody`, `Abobo` et `Yopougon`.
- Formats monétaires lisibles, sans troncature ni `NaN` / `undefined` / `null`.

### B. Cas Bingerville
- **Budget primitif communal 2026** (carte + fiche `Budget & Finances`) :
  - Total : `4 046 222 000 FCFA` (`4,05 Milliards`)
  - Fonctionnement : `1 877 888 000 FCFA` (`46 %`)
  - Investissement : `2 168 334 000 FCFA` (`54 %`)
  - Statut : `Source en ligne vérifiable (publication secondaire — délibération officielle attendue)`
  - Source cliquable : `AIP — Budget primitif 2026 de Bingerville` (`https://www.aip.ci/cote-divoire-aip-le-budget-primitif-2026-de-la-commune-de-bingerville-arrete-a-plus-de-4-milliards-fcfa/`).
- **Crédits de l’État documentés (LFI 2026)** :
  - Total : `1 017 785 296 FCFA` (`1,02 Milliard`), encadré bleu distinct avec badge **`Ne pas additionner ci-dessus`**.
  - Fonctionnement services : `224 163 617 FCFA` ; Investissements LFI : `793 621 679 FCFA`.
  - Action LFI : `78016001901` ; lien direct `Loi de Finances 2026 (PDF p. 207)` (`https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf#page=207`).
  - Tableau détaillé des 29 lignes LFI totalisant exactement `1 017 785 296 FCFA`.
- **Écart textuel mineur introduit par PR #89 :** dans `src/data/localBudgetsReferential.ts` (ligne 280), la note de la version 2 a été modifiée de `4 144 682 000 FCFA` vers `4 144 152 000 FCFA`, alors que la version 1 conservée dans l’onglet `Historique & Traçabilité` (`lbud-bingerville-2026-v1`, lignes 1418–1427) affiche `4 144 682 000 FCFA` (`1 475 739 000 + 2 668 943 000 = 4 144 682 000`). Par ailleurs, sur la v2 dans `Historique & Traçabilité`, les métadonnées affichent `Adoption : 2026-01-27` et `Visa Tutelle : 2025-12-04` (préexistant).

### C. Cas Cocody
- **Points conformes observés sur le Preview :**
  - Ventilation fonctionnement / investissement 2026 masquée (`Montant à confirmer` dans l’historique, aucun graphique de ventilation BP 2026).
  - Source `Abidjan.net / Le Nouveau Réveil — Budget primitif 2026 (Mairie de Cocody)` cliquable vers l’URL attendue (`https://news.abidjan.net/articles/746842/1ere-session-du-conseil-municipal-de-cocody-un-budget-primitif-de-197-milliards-pour-booster-les-travaux-innovants`).
  - Absence de ligne nominative LFI 2026 clairement formulée (pp. 200–207) et compte administratif 2024 certifié conservé intact.
- **Échecs critiques observés sur le Preview (BLOQUANTS) :**
  1. **Écrasement silencieux au runtime par Supabase `public.local_budgets` :** sur la carte ET dans la fiche `Budget & Finances` (voir Capture #3), le budget primitif 2026 s’affiche comme **`19 764 660 000 FCFA`** (`19,76 Milliards`), **sans aucun préfixe `Environ` ni mention « approximatif »**, et la provenance dépliée affiche l’ancienne note Supabase : *« Source de presse nationale classée SECONDARY_TO_CORROBORATE. Ventilation fonctionnement/investissement inconnue et conservée à null. »* — **sans aucune mention de l’incohérence d’unité (`19 764 660 milliards`)**.  
     Vérification en lecture seule sur Supabase (`cdesuvcozcetdtvibgqs`) : la table `public.local_budgets` contient la ligne `PUBLISHED` `import-e6d25d636215ab4f3f5006bcb1f7ef9eb3d9798aea446915d4fad4e0ddf51c79` (`inst-com-cocody`, `2026`, `v1`, `PRIMITIF_ADOPTE`) avec `total_amount = 19764660000` et **`amount_precision = 'EXACT'`**. Au chargement, `getLocalBudgetsForInstitution()` (`src/data/localBudgetsReferential.ts:1527-1531`) donne priorité absolue à la ligne Supabase et écarte entièrement la correction PR #89.
  2. **Précision excessive même sans écrasement Supabase + contradiction interne dans PR #89 :** PR #89 laisse `total_amount` / `total_voted_fcfa` à `19_764_660_000` (`src/data/localBudgetsReferential.ts:409`, `src/data/officialPrimitiveBudgets.ts:212`, `src/utils/__tests__/financialIntegrity.test.ts:465`). Combiné à `formatQualifiedFCFA()` (`src/utils/formatters.ts:5-9`) et `BudgetReferenceHeader` (`src/components/institutions/MinistryBudgetHeader.tsx:70-76`), même avec `precision = 'APPROXIMATE'`, l’interface afficherait **`Environ 19 764 660 000 FCFA`** puis **`19,76 Milliards`** (sans marqueur approximatif sur la ligne en lettres) — soit une précision au 10 000 FCFA contradictoire avec le statut `APPROXIMATE`, alors même que la note rédigée par PR #89 (`src/data/localBudgetsReferential.ts:420`) écrit *« Le montant est conservé uniquement comme approximation rapportée (**19 700 000 000 FCFA**) »*.

### D. Cas des communes sans dotation nominative LFI (Abobo et Yopougon)
- **Abobo :** carte et fiche affichent BP `Non documenté` (`Aucune source en ligne disponible pour ce budget prévisionnel`) et, côté LFI : *« Dotation de l’État (Loi de finances 2026) : aucune ligne nominative identifiée dans le bloc des concours aux collectivités (pp. 200–207) — cela ne prouve pas l’absence de concours financiers. »* + lien `PDF p. 207`. Aucun `0 FCFA`.
- **Yopougon :** carte et fiche affichent BP `Plus de 17 000 000 000 FCFA` (`17 Milliards`, source KOACI vérifiable) et la même mention LFI d’absence de ligne nominative (pp. 200–207), sans aucun `0 FCFA`. Observation visuelle mineure : portrait du maire Adama Bictogo cadré trop bas (`object-cover` centré sur le buste/costume).

### E. Comparateur communal (`CommuneComparatorModal`)
Tests réels exécutés sur **Bingerville / Cocody**, **Bingerville / Abobo** et **Cocody / Yopougon** (ouverture, sélection, changement de sélection, fermeture) :
- **Points conformes PR #89 :**
  - Titre exact affiché sur chaque colonne : **`Crédits de l'État documentés (LFI 2026)`**.
  - Pour Bingerville : `1 017 785 296 FCFA (1,02 Milliard)`, ventilation `Fonctionnement : 22%` / `Investissement : 78%`, aucune confusion avec le budget primitif (`4 046 222 000 FCFA`).
  - Aucune valeur `NaN`, `undefined` ou `null`, aucun ratio injustifié, aucune erreur console à l’ouverture, au changement de commune ou à la fermeture.
- **Échecs observés :**
  1. **BLOQUANT — Court-circuit `is_tax_quota_commune` pour Cocody, Abobo et Yopougon :** sur les 3 comparaisons impliquant Cocody, Abobo ou Yopougon (Captures #5 et #6), ces communes n’affichent **ni « Non documenté », ni le nouveau texte de PR #89** (*« Aucune ligne LFI nominative documentée pour cet affichage. Cela ne signifie pas zéro ressource publique. »*), ni la provenance LFI 2026 : elles affichent uniquement le bandeau jaune **`Autonomie Fiscale (Quote-part d'impôts DGI)`**, et le bloc **`Écart entre crédits LFI documentés`** (avec *« Écart non calculable (au moins un montant non documenté) »*) est totalement masqué (`!communeA.is_tax_quota_commune && !communeB.is_tax_quota_commune`).
  2. **Anomalie PR #89 — Lien PDF LFI sans ancre `#page=207` :** le texte affiché sur Bingerville est `Loi de Finances 2026 (Loi n°2025-987) — p. 207`, mais l’attribut `href` pointe vers `https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf` sans `#page=207` (contrairement aux cartes/fiches).
  3. **Anomalies préexistantes relevées lors des interactions réelles :**
     - Cliquer `Comparer` sur la carte de Bingerville ouvre `Mairie d'Attécoubé` vs `Mairie de Abengourou` (état `useState` non resynchronisé sur `initialCommuneA` à l’ouverture).
     - `getProjectsCount()` matche par `p.region_name === inst.region`, ce qui affiche à tort **`50 opérations répertoriées (auto.)`** pour Bingerville, Cocody, Abobo et Yopougon (contre `20` sur la carte de Bingerville).
     - Le bloc sombre `RESPONSABLE INFORMATION (RI) :` reste vide (sans texte de repli) pour ces communes.
     - La modale ne porte ni `role="dialog"` ni `aria-modal="true"`.

---

## 4. Contrôle Responsive

| Dimension | Débordement horizontal | Montants FCFA & liens | Résultat observé |
|---|---|---|---|
| **Mobile `360 × 800`** | `0 px` (`width: 354`, `x: 0`, vérifié avant et après scroll horizontal) | Intacts, non tronqués, liens cliquables | **PASS** — Carte Bingerville, barre de navigation mobile, boutons et comparateur empilés proprement. |
| **Mobile `390 × 844`** | `0 px` (`width: 384`, `x: 0`) | Intacts, non tronqués, liens cliquables | **PASS** — Carte et fiche `Mairie de Bingerville` (`368 × 776`) lisibles (Capture #7). Mineur : sous-titre maire coupé (`Maire de la Co...`) et 3e sous-onglet accessible par scroll horizontal. |
| **Tablette `768 × 1024`** | `0 px` (`width: 762`, `x: 0`) | Intacts, non tronqués | **PASS** — Filtres en grille 2×2 propres, cartes bien dimensionnées (Capture #8), comparateur 2 colonnes lisible. |
| **Desktop `1366 × 768`** | `0 px` (`width: 1360`, `x: 0`) | Intacts, non tronqués | **PASS** — Mise en page stable (Captures #1 à #6). Mineur : onglets de `InstitutionDetailModal` légèrement rognés à droite (`PARTICIPATION AP...`). |

---

## 5. Contrôle technique Console & Réseau

| Type | Détail exact relevé | Origine |
|---|---|---|
| **Console CSP (Error)** | Refus de chargement du script `https://vercel.live/_next-live/feedback/feedback.js` par la directive `script-src 'self' 'unsafe-inline'` (`status: 0`, `net::ERR_FAILED`). | **Préexistant** (toolbar Vercel Preview + CSP stricte) |
| **Image cassée (Network Error)** | `GET https://viepublique.ci/public/Maires/jean_marc_yace.png` → HTTP `404` / `net::ERR_BLOCKED_BY_ORB` sur la fiche/carte de Cocody (repli initiales `YJ` dans la fiche, image brisée sur la carte). | **Préexistant** |
| **Requête Supabase annulée au montage** | `GET /rest/v1/public_documents?...` annulée (`status: 0`) au premier montage, immédiatement suivie par la même requête en HTTP `200`. Toutes les autres requêtes Supabase (`local_budgets`, `administrative_accounts`, `institutions`, `budget_projects`) → HTTP `200`. | **Préexistant** |
| **Erreurs JS / Routage / Comparateur** | **Aucune (`0`)** erreur JavaScript non interceptée, aucune erreur de routage, aucune erreur lors de l’ouverture, des changements de sélection ou de la fermeture du comparateur. | **RAS sur PR #89** |

---

## 6. Preuves visuelles réelles du Preview (8 captures vérifiées)

### Capture #1 — Page des communes (Desktop)
- **Page contrôlée :** `/institutions/mairies`
- **Dimension d’écran :** `1366 × 768`
- **Cas testé :** Chargement complet, compteurs, filtres, barre parité, index A–Z et cartes initiales.
- **Résultat observé :** `PASS` — 201 mairies affichées, 0 débordement, budgets et sources lisibles.

![Page des communes — Desktop 1366x768](./pr89_audit/01_page_communes_desktop_1366x768.png)  
Fichier : [01_page_communes_desktop_1366x768.png](./pr89_audit/01_page_communes_desktop_1366x768.png)

### Capture #2 — Fiche Bingerville (distinction BP 2026 vs LFI 2026)
- **Page contrôlée :** `/institutions/mairies` → Fiche `Mairie de Bingerville` (`Budget & Finances`)
- **Dimension d’écran :** `1366 × 768`
- **Cas testé :** Distinction stricte entre BP communal 2026 (`4 046 222 000 FCFA`) et crédits État LFI 2026 (`1 017 785 296 FCFA`, p. 207).
- **Résultat observé :** `PASS` — Montants, ventilations, liens AIP / LFI p. 207 et mention `Ne pas additionner ci-dessus` exacts.

![Fiche Bingerville — Desktop 1366x768](./pr89_audit/02_bingerville_fiche_1366x768.png)  
Fichier : [02_bingerville_fiche_1366x768.png](./pr89_audit/02_bingerville_fiche_1366x768.png)

### Capture #3 — Fiche Cocody (anomalie bloquante APPROXIMATE / Supabase)
- **Page contrôlée :** `/institutions/mairies` → Fiche `Mairie de Cocody` (`Budget & Finances` + bloc `Vérifier — sources & provenance` déplié)
- **Dimension d’écran :** `1366 × 768`
- **Cas testé :** Caractère approximatif du BP 2026, mention de l’incohérence d’unité, masquage de la ventilation et lien Abidjan.net.
- **Résultat observé :** `FAIL` — Affiche `19 764 660 000 FCFA` (`19,76 Milliards`) sans marqueur approximatif et l’ancienne note Supabase sans mention d’incohérence d’unité.

![Fiche Cocody — Desktop 1366x768](./pr89_audit/03_cocody_fiche_1366x768.png)  
Fichier : [03_cocody_fiche_1366x768.png](./pr89_audit/03_cocody_fiche_1366x768.png)

### Capture #4 — Commune sans dotation nominative LFI (Abobo)
- **Page contrôlée :** `/institutions/mairies` (filtre recherche `Abobo`)
- **Dimension d’écran :** `1366 × 768`
- **Cas testé :** Formulation neutre d’absence de dotation nominative LFI et de BP non documenté (interdiction de `0 FCFA`).
- **Résultat observé :** `PASS` — BP `Non documenté` + mention explicite d’absence de ligne nominative LFI (pp. 200–207) précisant que cela ne prouve pas l’absence de concours financiers.

![Abobo sans dotation nominative LFI — Desktop 1366x768](./pr89_audit/04_abobo_sans_dotation_lfi_1366x768.png)  
Fichier : [04_abobo_sans_dotation_lfi_1366x768.png](./pr89_audit/04_abobo_sans_dotation_lfi_1366x768.png)

### Capture #5 — Comparateur Bingerville / Cocody
- **Page contrôlée :** `/institutions/mairies` → Modale `Comparateur de Communes` (`Mairie de Bingerville` vs `Mairie de Cocody`)
- **Dimension d’écran :** `1366 × 768`
- **Cas testé :** Titre exact `Crédits de l'État documentés (LFI 2026)`, séparation BP/LFI, provenance, traitement d’une commune sans ligne LFI nominative.
- **Résultat observé :** `FAIL` — Bingerville conforme (`1 017 785 296 FCFA`, `22% / 78%`), mais Cocody masque le libellé LFI non nominatif / « Non documenté » derrière `Autonomie Fiscale (Quote-part d'impôts DGI)`, le bloc d’écart non calculable disparaît, `50 opérations` est gonflé par région et le bloc RI est vide.

![Comparateur Bingerville vs Cocody — Desktop 1366x768](./pr89_audit/05_comparateur_bingerville_cocody_1366x768.png)  
Fichier : [05_comparateur_bingerville_cocody_1366x768.png](./pr89_audit/05_comparateur_bingerville_cocody_1366x768.png)

### Capture #6 — Comparateur Bingerville / Abobo
- **Page contrôlée :** `/institutions/mairies` → Modale `Comparateur de Communes` (`Mairie de Bingerville` vs `Mairie d'Abobo`)
- **Dimension d’écran :** `1366 × 768`
- **Cas testé :** Comparaison d’une commune dotée LFI avec une commune sans ligne nominative LFI.
- **Résultat observé :** `FAIL` — Même court-circuit `is_tax_quota_commune` sur Abobo que sur Cocody (aucune mention « Non documenté » ni de l’absence de ligne LFI nominative, bloc d’écart absent).

![Comparateur Bingerville vs Abobo — Desktop 1366x768](./pr89_audit/06_comparateur_bingerville_abobo_1366x768.png)  
Fichier : [06_comparateur_bingerville_abobo_1366x768.png](./pr89_audit/06_comparateur_bingerville_abobo_1366x768.png)

### Capture #7 — Affichage Mobile (`390 × 844`)
- **Page contrôlée :** `/institutions/mairies` → Fiche `Mairie de Bingerville` (`Budget & Finances`)
- **Dimension d’écran :** `390 × 844` *(viewport `360 × 800` également audité sans débordement)*
- **Cas testé :** Lisibilité des montants FCFA, absence de débordement horizontal, boutons et liens accessibles sur smartphone.
- **Résultat observé :** `PASS` — `0` débordement, montants `4 046 222 000 FCFA` et `1 017 785 296 FCFA` intacts, liens vérifiables.

![Affichage Mobile 390x844 — Fiche Bingerville](./pr89_audit/07_mobile_390x844_bingerville_fiche.png)  
Fichier : [07_mobile_390x844_bingerville_fiche.png](./pr89_audit/07_mobile_390x844_bingerville_fiche.png)

### Capture #8 — Affichage Tablette (`768 × 1024`, complément au Desktop `1366 × 768` des captures #1 à #6)
- **Page contrôlée :** `/institutions/mairies`
- **Dimension d’écran :** `768 × 1024`
- **Cas testé :** Adaptation responsive intermédiaire (grille de filtres, barre parité, cartes communes).
- **Résultat observé :** `PASS` — `0` débordement, filtres et cartes proprement alignés.

![Affichage Tablette 768x1024 — Page des communes](./pr89_audit/08_tablette_768x1024_communes.png)  
Fichier : [08_tablette_768x1024_communes.png](./pr89_audit/08_tablette_768x1024_communes.png)

---

### A. Anomalies bloquantes

1. **Cocody non présenté comme approximatif sur le Preview (écrasement par Supabase `local_budgets`) :**
   Sur le Preview réel, la carte et la fiche de la Mairie de Cocody affichent `19 764 660 000 FCFA` (`19,76 Milliards`) sans qualificatif `Environ` / `≈` / `approximatif`, et la note affichée dans `Vérifier — sources & provenance` ne mentionne pas l’incohérence d’unité (`19 764 660 milliards`) de l’article Abidjan.net / Le Nouveau Réveil. La ligne `PUBLISHED` en base Supabase (`amount_precision = 'EXACT'`) écrase entièrement la correction statique de PR #89 au runtime.
2. **Précision excessive de Cocody maintenue dans PR #89 + contradiction interne de valeur :**
   Même sans écrasement Supabase, PR #89 conserve `19_764_660_000` dans les données alors que sa propre note dans `src/data/localBudgetsReferential.ts` affirme *« Le montant est conservé uniquement comme approximation rapportée (19 700 000 000 FCFA) »*. En outre, `formatQualifiedFCFA(19_764_660_000, 'APPROXIMATE')` produirait `Environ 19 764 660 000 FCFA` (précision excessive au 10 000 FCFA sur une approximation) suivi de `19,76 Milliards` sans marqueur approximatif.
3. **Comparateur communal — `is_tax_quota_commune` masque l’absence de dotation nominative LFI et l’écart non calculable pour Cocody, Abobo et Yopougon :**
   Dans `CommuneComparatorModal.tsx`, la branche `commune.is_tax_quota_commune` court-circuite le nouveau fallback LFI ajouté par PR #89 (`"Aucune ligne LFI nominative documentée pour cet affichage. Cela ne signifie pas zéro ressource publique."`) et masque le bloc `Écart entre crédits LFI documentés` (`Écart non calculable`). Les comparaisons `Bingerville / Cocody`, `Bingerville / Abobo` et `Cocody / Yopougon` n’affichent donc jamais « Non documenté » ni la provenance LFI 2026 pour les communes sans ligne nominative.

---

### B. Anomalies non bloquantes

**Introduites par PR #89 :**
1. **Lien PDF LFI sans `#page=207` dans le comparateur :** le libellé affiche `— p. 207`, mais l’URL `href` omet le fragment `#page=207`.
2. **Contradiction mineure dans la note Bingerville v2 :** PR #89 remplace `4 144 682 000 FCFA` par `4 144 152 000 FCFA` dans la note v2, alors que la fiche v1 (`lbud-bingerville-2026-v1`) affichée juste en dessous dans `Historique & Traçabilité` conserve `4 144 682 000 FCFA` (`1 475 739 000 + 2 668 943 000`).

**Préexistantes (hors PR #89, observées sur le Preview) :**
3. **Pré-sélection cassée du bouton `Comparer` :** cliquer `Comparer` sur la carte de Bingerville ouvre le comparateur sur `Mairie d'Attécoubé` vs `Mairie de Abengourou`.
4. **Compteur d’opérations gonflé dans le comparateur :** `getProjectsCount()` agrège par région et affiche `50 opérations répertoriées (auto.)` pour Bingerville, Cocody, Abobo et Yopougon (alors que la carte Bingerville en compte `20`).
5. **Bloc `RESPONSABLE INFORMATION (RI)` vide** dans le comparateur lorsque `info_officer_name` / `info_officer_email` sont absents.
6. **Accessibilité modale comparateur :** absence de `role="dialog"` et `aria-modal="true"`.
7. **Portrait maire de Cocody en 404 / `ERR_BLOCKED_BY_ORB`** (`https://viepublique.ci/public/Maires/jean_marc_yace.png`) et **cadrage trop bas** sur le portrait du maire de Yopougon.
8. **Filtre District de `/institutions/mairies` :** 3 entrées dupliquées pour Abidjan (`Autonome d'Abidjan`, `Autonome D'abidjan`, `District Autonome d'Abidjan`) et double chevron visuel sur les `<select>`.
9. **Rognage léger UI :** libellés des onglets de `InstitutionDetailModal` rognés à droite en `1366 × 768` (`PARTICIPATION AP...`), sous-titre maire coupé en `390 × 844` (`Maire de la Co...`), dates inversées v2 Bingerville (`Adoption : 2026-01-27` / `Visa Tutelle : 2025-12-04`).
10. **Console / Réseau Preview :** erreur CSP attendue sur `vercel.live` en Preview, et 1 requête `public_documents` annulée au premier montage avant retry HTTP `200`.

---

### C. Corrections nécessaires

#### Correction 1 — Cocody : précision approximative, cohérence numérique et priorité des garde-fous face à Supabase
- **Fichiers concernés :**
  - [localBudgetsReferential.ts](../../../../src/data/localBudgetsReferential.ts#L409-L426) et [localBudgetsReferential.ts](../../../../src/data/localBudgetsReferential.ts#L1527-L1532)
  - [officialPrimitiveBudgets.ts](../../../../src/data/officialPrimitiveBudgets.ts#L211-L231)
  - [MinistryBudgetHeader.tsx](../../../../src/components/institutions/MinistryBudgetHeader.tsx#L66-L77)
  - [formatters.ts](../../../../src/utils/formatters.ts#L5-L9)
  - *(Base Supabase `cdesuvcozcetdtvibgqs`, table `public.local_budgets`, id `import-e6d25d636215ab4f3f5006bcb1f7ef9eb3d9798aea446915d4fad4e0ddf51c79` — uniquement après validation explicite, hors PR code)*
- **Cause identifiée :**
  1. `getLocalBudgetsForInstitution()` remplace la fiche locale par toute ligne Supabase `PUBLISHED` de même `(institution_id, fiscal_year, budget_type, version_number)` même lorsque la ligne distante est une importation secondaire obsolète (`amount_precision = 'EXACT'`, note générique sans mention de l’erreur d’unité).
  2. La valeur numérique `19_764_660_000` (précision au 10 000 FCFA) est conservée malgré le statut `APPROXIMATE`, en contradiction avec la note PR #89 qui annonce `19 700 000 000 FCFA`, et `MinistryBudgetHeader.tsx` affiche le chiffre complet + `19,76 Milliards` sans badge explicite « Montant approximatif — incohérence d’unité dans la source presse ».
- **Correction proposée :**
  1. **Décision de donnée à trancher avec le mainteneur avant édition :** soit aligner l’affichage de tout montant `APPROXIMATE` à l’ordre de grandeur sourcé (`Environ 19,7 milliards FCFA`, tout en documentant la valeur historique brute `19 764 660 000` uniquement en note de provenance), soit conserver `19_764_660_000` dans le référentiel en supprimant la mention contradictoire `(19 700 000 000 FCFA)` de la note ET en modifiant `BudgetReferenceHeader` / `formatQualifiedFCFA` pour afficher un badge explicite **`Montant approximatif (source presse à incohérence d’unité)`** et un format arrondi (`Environ 19,7 Milliards FCFA`) plutôt que 11 chiffres exacts.
  2. Dans `getLocalBudgetsForInstitution()` (ou `dataStore.ts:462-490`), empêcher qu’une ligne Supabase secondaire (`verification_status === 'SECONDARY_TO_CORROBORATE'`) ne rétrograde en `EXACT` un garde-fou `APPROXIMATE` ou n’efface une note d’alerte documentée dans le référentiel curé (et planifier la mise à jour contrôlée de la ligne Supabase `inst-com-cocody` après autorisation).
- **Test de non-régression à prévoir :**
  - Test unitaire dans [financialIntegrity.test.ts](../../../../src/utils/__tests__/financialIntegrity.test.ts) simulant `setPublishedLocalBudgets([...])` avec une ligne distante Cocody `SECONDARY_TO_CORROBORATE` / `EXACT`, vérifiant que la présentation finale conserve `precision === 'APPROXIMATE'`, la note sur l’incohérence d’unité, `functioning === null`, `investment === null`, et n’affiche jamais un formatage exact à 11 chiffres sans avertissement d’approximation.

#### Correction 2 — Comparateur communal : gestion explicite des communes sans dotation nominative LFI (dont communes à autonomie fiscale) + ancre `#page=207`
- **Fichier concerné :** [CommuneComparatorModal.tsx](../../../../src/components/CommuneComparatorModal.tsx#L183-L205), [L260-L282](../../../../src/components/CommuneComparatorModal.tsx#L260-L282) et [L327-L340](../../../../src/components/CommuneComparatorModal.tsx#L327-L340) *(numéros PR #89)*
- **Cause identifiée :**
  1. La condition ternaire `communeA.is_tax_quota_commune ? (...) : (...)` (idem `communeB`) court-circuite le fallback LFI ajouté par PR #89 pour toutes les communes d’Abidjan concernées (Cocody, Abobo, Yopougon), et la condition `!communeA.is_tax_quota_commune && !communeB.is_tax_quota_commune` supprime le bloc `Écart entre crédits LFI documentés`.
  2. Les liens `href={grantA.source.source_url}` et `href={grantB.source.source_url}` omettent `#page=${grant.source.pdf_page}`.
- **Correction proposée :**
  1. Rendre systématiquement l’état LFI (`grantA` / `grantB`) : lorsqu’aucune ligne LFI nominative n’est documentée, afficher clairement **« Non documenté — Aucune ligne LFI nominative identifiée (LFI 2026, pp. 200–207). Cela ne signifie pas zéro ressource publique. »** avec le lien PDF `#page=207`, et afficher le badge `Autonomie Fiscale (Quote-part d'impôts DGI)` **en complément informatif** (et non en remplacement).
  2. Afficher systématiquement le bloc `Écart entre crédits LFI documentés` afin qu’il affiche explicitement `Écart non calculable (au moins une commune sans ligne LFI nominative documentée)` lorsque `budgetDiff === null`.
  3. Construire l’URL PDF avec `${grant.source.source_url}#page=${grant.source.pdf_page}`.
- **Test de non-régression à prévoir :**
  - Test composant React Testing Library / Vitest dédié (`CommuneComparatorModal.test.tsx`) couvrant `Bingerville / Cocody`, `Bingerville / Abobo` et `Cocody / Yopougon` : vérifie le titre `Crédits de l'État documentés (LFI 2026)`, le lien `#page=207` pour Bingerville, la présence du texte « Non documenté » / absence de ligne nominative LFI pour Cocody, Abobo et Yopougon, l’affichage de `Écart non calculable`, et l’absence de `0 FCFA`, `NaN` ou `undefined`.

#### Correction 3 — Cohérence note Bingerville v2 vs v1 (non bloquante, introduite par PR #89)
- **Fichier concerné :** [localBudgetsReferential.ts](../../../../src/data/localBudgetsReferential.ts#L280) et [L1418-L1427](../../../../src/data/localBudgetsReferential.ts#L1418-L1427)
- **Cause identifiée :** PR #89 a remplacé `4 144 682 000 FCFA` par `4 144 152 000 FCFA` dans la note v2 sans alignement avec la fiche v1 (`total_amount: 4144682000`, somme exacte `1 475 739 000 + 2 668 943 000`).
- **Correction proposée :** Vérifier le chiffre exact dans la dépêche AIP source et harmoniser v1 et la note v2 sur le même montant sourcé (par défaut `4 144 682 000 FCFA` tant que `1 475 739 000 + 2 668 943 000` est la ventilation v1).
- **Test de non-régression à prévoir :** Assertion dans `financialIntegrity.test.ts` vérifiant la cohérence entre le montant mentionné dans la note v2 de Bingerville et `v1.total_amount`.

#### Correction 4 — Améliorations préexistantes recommandées dans une PR dédiée ultérieure (hors blocage PR #89)
- **Fichier concerné :** [CommuneComparatorModal.tsx](../../../../src/components/CommuneComparatorModal.tsx#L29-L49), [L285-L290](../../../../src/components/CommuneComparatorModal.tsx#L285-L290)
- **Cause identifiée :** `useState` non resynchronisé sur `initialCommuneA` / `initialCommuneB` via `useEffect`, `getProjectsCount()` utilisant un match région au lieu de `getProjectsForInstitution()`, bloc RI vide sans repli, absence de `role="dialog"` / `aria-modal="true"`.
- **Correction proposée :** Ajouter `useEffect` sur `[isOpen, initialCommuneA, initialCommuneB]`, réutiliser `getProjectsForInstitution()`, afficher un libellé de repli pour RI absent, et ajouter `role="dialog" aria-modal="true"`.
- **Test de non-régression à prévoir :** Vérifier que l’ouverture depuis `Comparer` sur Bingerville sélectionne Bingerville et affiche son compteur exact d’opérations (`20` et non `50`).

---

### D. Décision recommandée

**VALIDATION PARTIELLE — CORRECTIONS REQUISES**

La PR #89 apporte des avancées réelles sur Bingerville, le titre du comparateur (`Crédits de l'État documentés (LFI 2026)`) et la stabilité technique sans erreur JS nouvelle, mais elle **ne peut pas être fusionnée en l’état** tant que :
1. Cocody continue d’apparaître sur le Preview live comme un montant exact `19 764 660 000 FCFA` sans mention d’approximation ni d’incohérence d’unité (écrasement Supabase + précision excessive et contradiction interne `19 700 000 000 FCFA` dans la note PR #89) ;
2. le comparateur communal masque la mention LFI non nominative / « Non documenté » et l’écart non calculable pour Cocody, Abobo et Yopougon à cause du court-circuit `is_tax_quota_commune`.
