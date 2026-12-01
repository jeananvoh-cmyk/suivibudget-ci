# Rapport final — Recette transversale des parcours financiers communaux (PR #89)

> [!TIP]
> **Conclusion finale : `VALIDÉ — PRÊT POUR CLÔTURE`**  
> Les **8 lots** (Lots 1 à 8) ont été contrôlés en code, en tests automatisés et en recette navigateur réelle sur le Preview Vercel du SHA `c7c9f0b009063114cc67a92cb777553ee394a8ed`, puis les **2 réserves P2 résiduelles (R1 Tiassalé CA 2024 et R2 Cocody SHA-256 JSON)** ont été résolues dans le commit addendum **`cc30cf85b67504316f68b6e9bb770790ca8c9912`** (validé par tests unitaires, vérifications Playwright et revue indépendante R3). **Aucune fusion, aucun déploiement Production et aucune écriture/migration Supabase n’ont été effectués.**

---

## 1. Synthèse GitHub, CI & Preview

| Élément | Valeur vérifiée |
|---|---|
| **Dépôt / PR** | `jeananvoh-cmyk/suivibudget-ci` — PR **#89** (`state: "OPEN"`, `mergedAt: null`) : https://github.com/jeananvoh-cmyk/suivibudget-ci/pull/89 |
| **Branche** | `fix/municipal-budget-display-reliability` |
| **SHA initial de la mission** | `b9ee5da75b2bb04df050a9a8c7b56ffd49d10f24` |
| **SHA recette 8 lots** | `c7c9f0b009063114cc67a92cb777553ee394a8ed` (CI `46288368640`, Vercel `8EQJv5xPdEDzKq2uj7N6ERbEv2BY`, `82/82` / `1 026` tests) |
| **SHA final livré (avec R1 & R2)** | **`cc30cf85b67504316f68b6e9bb770790ca8c9912`** |
| **URL Preview Vercel** | https://suivibudget-ci-git-fix-municipa-f3a0d3-jeananvoh-8596s-projects.vercel.app |
| **Statut Preview Vercel (`cc30cf85`)** | **`pass` / `Ready` (`Deployment has completed`)** — https://vercel.com/jeananvoh-8596s-projects/suivibudget-ci/BtDgzKoyrTSUGPoMXXk7ecdDSjhZ |
| **Statut CI GitHub (`verify`, `cc30cf85`)** | **`pass`** (`1m23s`) — https://github.com/jeananvoh-cmyk/suivibudget-ci/actions/runs/46534018538/job/142255089004 |
| **Tests Vitest (`cc30cf85`)** | **PASS** — `82 / 82` fichiers, `1 028 / 1 028` tests (`86 / 86` fichiers, `1 038 / 1 038` tests sur l'arbre combiné 3-way `7205cb9d`) |
| **`npm run build`** | **PASS** — `tsc && vite build`, `1 772` modules transformés |
| **`npm run build:review`** | **PASS** — `39` modules transformés |

### Fichiers modifiés dans les checkpoints `c7c9f0b` et `cc30cf85` (R1 & R2)
1. [budgetCalculations.ts](../../../src/utils/budgetCalculations.ts) & [LocalBudgetHistoryView.tsx](../../../src/components/LocalBudgetHistoryView.tsx) — **R1 (`cc30cf85`) :** centralisation de `resolveArithmeticDifference()` et `isClosingResultUnconfirmed()`, supprimant le faux `+0 FCFA` sur la vignette CA archivée de Tiassalé 2024 (`SOURCE_ANOMALY` → `Résultat de clôture à confirmer`).
2. [AdministrativeAccountView.tsx](../../../src/components/AdministrativeAccountView.tsx) — **P0 (`c7c9f0b`) :** `buildPublicAdministrativeAccountJson()` à liste blanche dans `handleExportJson()` (élimine toute fuite de `Suivi interne` / `import_provenance`) ; **R2 (`cc30cf85`) :** résolution de `source_document_sha256` via `matchingDoc` / `dataStore` (`941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf` pour Cocody CA 2024) ; **P1 (`c7c9f0b`) :** qualification `à vérifier` (`TO_VERIFY`) et encadré `Couverture partielle des investissements`.
3. [MinistryBudgetHeader.tsx](../../../src/components/institutions/MinistryBudgetHeader.tsx#L205-L208) — Libellé LFI explicite `Non documenté — aucune ligne nominative identifiée dans le bloc des concours aux collectivités (pp. 200–207). Cela ne signifie pas zéro ressource publique ni l’absence de concours financiers.` pour les 9 communes sans ligne nominative.
4. [institutionBudgetHelper.ts](../../../src/utils/institutionBudgetHelper.ts#L1243-L1265) — Défense en profondeur filtrant `session_notes` via `isInternalTechnicalNote()`.
5. [municipalFinancialJourneyRecette.test.tsx](https://github.com/jeananvoh-cmyk/suivibudget-ci/blob/cc30cf85b67504316f68b6e9bb770790ca8c9912/src/components/__tests__/municipalFinancialJourneyRecette.test.tsx) *(nouveau, PR #89)* — Suite de non-régression couvrant les Lots 1 à 6 + R1 & R2 (`6` tests : Tiassalé `Résultat de clôture à confirmer`, Cocody `source_document_sha256` = `941c399b...`, 46/47/48 BP, 234 LFI + 9 communes non nominatives, 5 paires du comparateur, badges `TO_VERIFY` et scan des 5 chaînes interdites).

---

## 2. Tableau de recette par lot (Lots 1 à 8)

| Lot / Parcours | Résultat | Preuve | Anomalie | Correction appliquée |
|---|---|---|---|---|
| **LOT 1 — Budgets primitifs communaux (46 / 47 / 48 ; Cocody, Bingerville, Tiassalé)** | **PASS** | `municipalFinancialJourneyRecette.test.tsx`, `dualReferentialVerification.test.ts`, [Capture Cocody](./evidence_pr89/03_cocody_bp2026_approximatif_provenance.png), [Capture Tiassalé](./evidence_pr89/01_tiassale_historique_sans_note_interne.png) | Aucune. `46` BP canoniques (`100 % SECONDARY_MEDIA` : `34 REPORTED`, `9 APPROXIMATE`, `3 LOWER_BOUND`), `47` collectivités 2026 (`+Tiassalé`), `48` fiches 2026 (`+Bingerville V1`). Cocody = `Environ 19,7 Milliards FCFA` + avertissement d’incohérence d’unité + ventilation nulle. | Aucune requise sur ce checkpoint. |
| **LOT 2 — Concours financiers État LFI 2026 (234 collectivités + 9 communes non nominatives)** | **PASS** | `lfiLocalGrants2026.test.ts`, `municipalFinancialJourneyRecette.test.tsx`, Tour A (Abobo, Plateau) & Tour D (Abobo) | Affinement P2 relevé sur les cartes/fiches : le bloc `NO_NOMINATIVE_LFI_LINE` n’incluait pas littéralement « Non documenté » ni « Cela ne signifie pas zéro ressource publique ». | Libellé harmonisé dans [MinistryBudgetHeader.tsx](../../../src/components/institutions/MinistryBudgetHeader.tsx#L206) et vérifié en navigateur réel (`Abobo`, `Plateau`). |
| **LOT 3 — Comparateur communal (5 combinaisons)** | **PASS** | `communeComparatorModal.test.tsx`, `municipalFinancialJourneyRecette.test.tsx`, [Capture #1 Attécoubé / Bingerville](./evidence_pr89/01_comparateur_attecoube_bingerville.png) | Aucune sur la logique LFI. Les 5 paires (`Bingerville/Cocody`, `Bingerville/Abobo`, `Cocody/Yopougon`, `Agboville/Bingerville` → écart `255 088 118 FCFA`, `Attécoubé/Bingerville` → `500 000 000` + badge autonomie fiscale vs `1 017 785 296` → écart `517 785 296 FCFA`) vérifiées en DOM réel ; zéro `total_budget_fcfa`, zéro faux zéro/`NaN`/`undefined`. | Aucune requise (réserves UX préexistantes hors PR documentées en section 5). |
| **LOT 4 — Historique et versions (BP, Bingerville V1/V2, exports CSV/JSON)** | **PASS** | `localBudgetSecurityAndMerge.test.tsx` (`8/8`), [Capture Bingerville V2/V1](./evidence_pr89/02_bingerville_historique_v2_courante_vs_v1.png), [CSV Bingerville](./evidence_pr89/historique_budgets_Mairie_de_Bingerville.csv), [JSON Bingerville](./evidence_pr89/historique_budgets_Mairie_de_Bingerville.json) | Aucune anomalie P0/P1. V2 (`4 046 222 000 FCFA`) reste courante (`true`) et V1 (`4 144 682 000 FCFA`) reste `false` même face à une ligne distante erronée `true`. La réserve P2 sur la vignette CA archivée Tiassalé (`+0 FCFA`) a été **résolue dans `cc30cf85` (R1)**. | Corrigé en `b9ee5da`, re-vérifié sur `c7c9f0b`, puis vignette CA archivée Tiassalé corrigée dans `cc30cf85` ([tiassale_ca2024_history.png](./evidence_pr89/m1_r1_r2/tiassale_ca2024_history.png)). |
| **LOT 5 — Comptes Administratifs 2024 (Cocody, Tiassalé, Bingerville, Abobo + PDF Cocody)** | **PASS** | [Capture #2 Tiassalé CA](./evidence_pr89/02_tiassale_ca2024_dgmp_a_verifier.png), [Capture #3 Cocody CA](./evidence_pr89/03_cocody_ca2024_dgmp_a_verifier.png), [Capture #4 Abobo CA non publié](./evidence_pr89/04_abobo_ca2024_non_publie.png), `POST .../public-document-url` HTTP `200` → PDF `compte-administratif-2024-v1.pdf` ouvert | **2 anomalies P1 découvertes et corrigées :** (1) `AdministrativeAccountView.tsx:1298-1378` affichait en vert `Marché DGMP Retrouvé` pour des rapprochements `verification_status='TO_VERIFY'` (28 lots Cocody, 3 Tiassalé) ; (2) `AdministrativeAccountView.tsx:1145` ne signalait pas la couverture partielle des 3 opérations de Tiassalé (`40 263 660` sur `332 995 454 FCFA`). Cocody réconcilié au franc près (`57` opérations = `1 366 100 690 FCFA` exécutés / `3 900 630 000 FCFA` prévus). Bingerville et Abobo (statut `VERIFIED` non publié) restent strictement masqués au public. | Corrigées dans [AdministrativeAccountView.tsx](../../../src/components/AdministrativeAccountView.tsx), testées et re-vérifiées en navigateur réel (`0` faux badge vert, encadré couverture partielle Tiassalé affiché, PDF Cocody ouvert en HTTP `200`). |
| **LOT 6 — Exports et protection des données (BP CSV/JSON, CA JSON, Opérations CA CSV)** | **PASS** | Scan automatisé de 6 fichiers réels téléchargés sur le Preview (`0` occurrence des 5 marqueurs interdits) + `municipalFinancialJourneyRecette.test.tsx` | **1 anomalie P0 découverte et corrigée :** `AdministrativeAccountView.tsx:267` (`handleExportJson`) exportait `JSON.stringify(currentCA)` brut, exposant la note `"Suivi interne : ..."` de Tiassalé CA 2024 et `import_provenance` sur Cocody CA 2024. | Corrigée via `buildPublicAdministrativeAccountJson()` (liste blanche stricte) dans [AdministrativeAccountView.tsx](../../../src/components/AdministrativeAccountView.tsx#L161-L246) ; les 6 exports réels téléchargés ont `forbiddenHits: []`. |
| **LOT 7 — Recette navigateur complète sur Preview `c7c9f0b`** | **PASS** | 4 tours navigateur (`1366 × 768`) + 4 nouvelles captures + 6 exports téléchargés + ouverture PDF réelle | Aucune erreur JS applicative ni API/Supabase sur les 4 tours (seules erreurs réseau externes préexistantes : `vercel.live` CSP, portrait Cocody `404`/`ORB`, photo externe `salondescollectivites-ci.com`). | Tous les parcours validés visuellement et fonctionnellement. |
| **LOT 8 — Validation technique (`npm test`, builds, CI GitHub, Preview Vercel)** | **PASS** | Logs complets locaux + GitHub Actions `46288368640` (`c7c9f0b`) puis **`46534018538/job/142255089004`** (`cc30cf85`, `1m23s`) + Vercel **`BtDgzKoyrTSUGPoMXXk7ecdDSjhZ`** | Aucune erreur TypeScript, test ou build (`82/82` / `1 028/1 028` sur `cc30cf85` ; `86/86` / `1 038/1 038` en combiné 3-way). | Validé sur le SHA final **`cc30cf85`**. |

---

## 3. Captures navigateur réelles & Exports contrôlés (`c7c9f0b`)

### Capture #1 — Comparateur `Mairie d'Attécoubé / Mairie de Bingerville` (LOT 3)
Vérifie le cumul LFI certifiée (`500 000 000 FCFA`, `60 % / 40 %`, `#page=207`) + badge complémentaire `Autonomie fiscale (quote-part d'impôts DGI)` face à Bingerville (`1 017 785 296 FCFA`, `22 % / 78 %`, `#page=207`) et l’écart calculé exact `517 785 296 FCFA`.

![Comparateur Attécoubé vs Bingerville](./evidence_pr89/01_comparateur_attecoube_bingerville.png)  
Fichier : [01_comparateur_attecoube_bingerville.png](./evidence_pr89/01_comparateur_attecoube_bingerville.png)

### Capture #2 — Tiassalé CA 2024 : opérations documentées et badges `RAPPROCHEMENT DGMP À VÉRIFIER` (LOT 5)
Confirme le badge ambré `RAPPROCHEMENT DGMP À VÉRIFIER` (zéro faux badge vert), la réserve de couverture partielle (`3` opérations = `40 263 660 FCFA` sur `332 995 454 FCFA`) et l’absence totale de note interne.

![Tiassalé CA 2024 — Rapprochement DGMP à vérifier](./evidence_pr89/02_tiassale_ca2024_dgmp_a_verifier.png)  
Fichier : [02_tiassale_ca2024_dgmp_a_verifier.png](./evidence_pr89/02_tiassale_ca2024_dgmp_a_verifier.png)

### Capture #3 — Cocody CA 2024 : Rubrique 4 (`57` opérations réconciliées, `RAPPROCHEMENT PARTIEL — À VÉRIFIER`) (LOT 5)
Confirme les 57 opérations réconciliées au franc près (`1 366 100 690 FCFA` exécutés / `3 900 630 000 FCFA` prévus), 100 % des rapprochements qualifiés `à vérifier` et l’ouverture réelle du PDF officiel via `public-document-url` (HTTP `200`).

![Cocody CA 2024 — Rubrique 4 à vérifier](./evidence_pr89/03_cocody_ca2024_dgmp_a_verifier.png)  
Fichier : [03_cocody_ca2024_dgmp_a_verifier.png](./evidence_pr89/03_cocody_ca2024_dgmp_a_verifier.png)

### Capture #4 — Mairie d’Abobo : CA 2024 non publié protégé (LOT 5)
Confirme qu’aucune donnée du dossier `VERIFIED` non publié d’Abobo (idem pour Bingerville) n’est exposée publiquement.

![Abobo CA 2024 non publié](./evidence_pr89/04_abobo_ca2024_non_publie.png)  
Fichier : [04_abobo_ca2024_non_publie.png](./evidence_pr89/04_abobo_ca2024_non_publie.png)

### Exports réels téléchargés et scannés (LOT 6 & R2 — 0 fuite sur les 5 chaînes interdites)
Chaînes recherchées : `Suivi interne`, `Ne pas exposer`, `internal_note`, `session_notes`, `import_provenance`.
- [compte_administratif_Mairie_de_Cocody_2024.json](./evidence_pr89/compte_administratif_Mairie_de_Cocody_2024.json) (baseline `c7c9f0b`, `50 139` octets) & [compte_administratif_Mairie_de_Cocody_2024.json (`cc30cf85`, R2)](./evidence_pr89/m1_r1_r2/compte_administratif_Mairie_de_Cocody_2024.json) (`50 508` octets) — **`0` occurrence interdite** ; `57` opérations réconciliées (`diffExec: 0`), `source_document_sha256` résolu à `"941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf"` sur `cc30cf85`.
- [compte_administratif_Mairie_de_Tiassale_2024.json](./evidence_pr89/compte_administratif_Mairie_de_Tiassale_2024.json) (`4 692` octets) — **`0` occurrence interdite** ; `public_note: null`, `operations_count: 3`.
- [operations_ca_Mairie_de_Tiassale_2024.csv](./evidence_pr89/operations_ca_Mairie_de_Tiassale_2024.csv) (`936` octets) — **`0` occurrence interdite**.
- [historique_budgets_Mairie_de_Bingerville.csv](./evidence_pr89/historique_budgets_Mairie_de_Bingerville.csv) (`791` octets) — **`0` occurrence interdite**.
- [historique_budgets_Mairie_de_Bingerville.json](./evidence_pr89/historique_budgets_Mairie_de_Bingerville.json) (`2 486` octets) — **`0` occurrence interdite**.
- [historique_budgets_Mairie_de_Tiassale.json](./evidence_pr89/historique_budgets_Mairie_de_Tiassale.json) (`3 495` octets) — **`0` occurrence interdite**.

---

## 4. Liens documentaires contrôlés

- **Loi de Finances 2026 (DGBF) :** `https://www.dgbf.ci/wp-content/uploads/2025/12/Loi-de-Finances-2026.pdf#page=206` (Agboville, Tiassalé) et `#page=207` (Bingerville, Attécoubé, et 9 communes non nominatives).
- **BP 2026 Cocody (presse secondaire) :** `https://news.abidjan.net/articles/746842/1ere-session-du-conseil-municipal-de-cocody-un-budget-primitif-de-197-milliards-pour-booster-les-travaux-innovants`.
- **BP 2026 Bingerville (AIP) :** `https://www.aip.ci/cote-divoire-aip-le-budget-primitif-2026-de-la-commune-de-bingerville-arrete-a-plus-de-4-milliards-fcfa/`.
- **BP 2026 Tiassalé (AIP) :** `https://www.aip.ci/cote-divoire-aip-la-commune-de-tiassale-adopte-un-budget-primitif-de-plus-de-17-milliard-fcfa/`.
- **CA 2024 Cocody (document officiel privé signé) :** `POST https://cdesuvcozcetdtvibgqs.supabase.co/functions/v1/public-document-url` → HTTP `200` → ouverture réelle de `compte-administratif-2024-v1.pdf` (SHA-256 `941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf`, 44 pages physiques / page imprimée `24/45` signalée absente).
- **Marchés publics DGMP 2024 :** `https://www.marchespublics.ci/uploads/ResultatsAvisAttribution/Resultats_avis_attribution_2024.pdf`.

---

## 5. Résolution des réserves R1 & R2 (`cc30cf85`) et suivi non bloquant

1. **R1 — Vignette CA archivée Tiassalé dans `LocalBudgetHistoryView.tsx` : RÉSOLUE sur `cc30cf85`**  
   `resolveArithmeticDifference()` et `isClosingResultUnconfirmed()` (`src/utils/budgetCalculations.ts`) sont désormais partagés entre `AdministrativeAccountView.tsx` et `LocalBudgetHistoryView.tsx` : lorsque `reconciliation_status === 'SOURCE_ANOMALY'` ou que le solde n’est pas confirmé, la vignette affiche **`Résultat de clôture à confirmer`** (jamais `+0 FCFA`). Preuve Playwright : [tiassale_ca2024_history.png](./evidence_pr89/m1_r1_r2/tiassale_ca2024_history.png).
2. **R2 — `source_document_sha256` dans l’export JSON CA Cocody (`AdministrativeAccountView.tsx`) : RÉSOLUE sur `cc30cf85`**  
   `buildPublicAdministrativeAccountJson()` résout désormais `source_document_sha256` via `options?.sourceDocumentSha256 ?? account.source_document_sha256 ?? resolvedMatchingDoc?.checksum_sha256 ?? null` (incluant `dataStore.getDocuments()`). Pour Cocody CA 2024, `source_document_sha256` vaut **`941c399bf290cee446a3c0c5226e0d7b32bb1784834b1d300d1fc6546e9627cf`**, en cohérence avec la Rubrique 6. Preuves : [cocody_ca2024_rubrique6.png](./evidence_pr89/m1_r1_r2/cocody_ca2024_rubrique6.png) et [compte_administratif_Mairie_de_Cocody_2024.json (`cc30cf85`)](./evidence_pr89/m1_r1_r2/compte_administratif_Mairie_de_Cocody_2024.json).
3. **P2/P3 préexistants hors périmètre PR #89 (suivi ultérieur non bloquant) :** présélection à l’ouverture du comparateur, compteur régional `50 opérations répertoriées (auto.)`, bloc RI vide, `role="dialog"` / `aria-modal`, portrait externe Cocody `404`/`ERR_BLOCKED_BY_ORB`, image externe `salondescollectivites-ci.com`, variantes de libellé Abidjan dans le filtre District, CSP `vercel.live` propre au Preview Vercel.
4. **Archives historiques PR #89 conservées pour traçabilité :** [rapport_audit_pr89.md](./evidence_pr89/rapport_audit_pr89.md) (snapshot `2641657`) et [rapport_recette_pr89_p0_p1.md](./evidence_pr89/rapport_recette_pr89_p0_p1.md) (snapshot `6c5d280`).

---

## 6. Gouvernance & Conclusion

- **Gouvernance respectée intégralement :** PR #89 toujours `OPEN` (`mergedAt: null`), **aucune fusion**, **aucun déploiement Production**, **aucune écriture ni migration sur Supabase Production**.
- **Conclusion :** **`VALIDÉ — PRÊT POUR CLÔTURE`** (revue indépendante et compatibilité 3-way consignées dans [rapport_revue_independante_pr89_90_91.md](./rapport_revue_independante_pr89_90_91.md)).

