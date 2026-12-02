# Actions Restantes Non Résolues — SuiviBudget Côte d’Ivoire

- **Date :** 2 décembre 2026 (UTC)
- **Principe strict :** ce document ne recense **que les actions réellement non résolues** au 2 décembre 2026. Aucune réserve déjà corrigée dans le code des PR #89, #90, #91 ou #92 n’est dupliquée comme anomalie de code ouverte.

---

## 1. Actions Bloquantes pour le Passage de `NO GO` à `GO`

| ID | Action restante | Responsable | Dépendance | Condition exacte de résolution |
|---|---|---|---|---|
| **ACT-01** | **Autoriser et exécuter la fusion séquentielle des PR `#89` → `#90` → `#91` → `#92` sur `master`** | Propriétaire du projet (`jeananvoh-cmyk`) | Autorisation explicite du propriétaire (gouvernance : 0 merge sans autorisation) ; protection `master` requérant le check `verify` | Les 4 PR sont fusionnées dans l’ordre **`#89` → `#90` → `#91` → `#92`**, le check CI `Quality / verify` est `SUCCESS` sur le nouveau `HEAD` de `origin/master`, et `origin/master` intègre `cc30cf85`, `7e4dc823`, `0af5c348` et la documentation de clôture. |
| **ACT-02** | **Vérifier le déploiement Production Vercel aligné sur le nouveau `master` et rejouer la recette live post-déploiement** | Propriétaire du projet (déploiement Vercel) + Agent / QA (recette post-déploiement) | Achèvement de **ACT-01** | Le déploiement Production actif sur Vercel correspond exactement au `SHA` de `origin/master`, et la contre-vérification live confirme : Cocody = `Environ 19,7 Milliards FCFA` (fin de l’écrasement `19 764 660 000 FCFA`), Bingerville V2 + LFI `#page=207`, Tiassalé CA = `Résultat de clôture à confirmer` (0 `"Suivi interne"` en export), Cocody CA JSON avec SHA-256, `Header` = `14` institutions, ARTCI = `https://artci.ci` + `artcipageofficielle`. |
| **ACT-03** | **Configurer le domaine personnalisé `https://suivibudget.ci` (DNS + Vercel) ou acter officiellement `https://suivibudget.vercel.app/`** | Propriétaire du projet (registrar DNS `.ci` + Dashboard Vercel) | Accès au registrar de domaine `.ci` et au projet Vercel `suivibudget-ci` | Soit `https://suivibudget.ci` (et `www.suivibudget.ci`) résout en DNS et sert le déploiement Production `master` en `HTTP 200 OK` avec certificat TLS valide ; soit le propriétaire acte formellement `https://suivibudget.vercel.app/` comme URL Production officielle de clôture. |

---

## 2. Action de Sécurité Recommandée (Dashboard Propriétaire)

| ID | Action restante | Responsable | Dépendance | Condition exacte de résolution |
|---|---|---|---|---|
| **ACT-04** | **Activer `Leaked Password Protection` (`password_hibp_enabled`) sur Supabase Auth** | Propriétaire du projet (Dashboard Supabase `cdesuvcozcetdtvibgqs`) | Accès administrateur au Dashboard Supabase (*Authentication → Attack Protection*) | Le Security Advisor Supabase ne remonte plus l’avertissement `WARN` `auth_leaked_password_protection` (`0` erreur, `0` warning sécurité). |

---

## 3. Actions Documentaires et d’Hygiène Non Bloquantes (Suivi Post-Clôture)

| ID | Action restante | Responsable | Dépendance | Condition exacte de résolution |
|---|---|---|---|---|
| **ACT-05** | **Poursuivre la collecte des documents budgétaires primaires (délibérations municipales & budgets 2026 ARTCI / ANARE-CI)** | Équipe SuiviBudget CI / Collecte documentaire (CAIDP & mairies) | Réponses officielles des collectivités (46 BP + Tiassalé), de l’ARTCI et de l’ANARE-CI (le site `https://anare.ci/` est rétabli en `200 OK` mais ne publie pas encore de budget 2026) | Réception des PDF officiels primaires, archivage immuable SHA-256 dans `public_documents`, vérification humaine (`VERIFIED`), puis publication (`PUBLISHED`) remplaçant le statut secondaire ou `Non documenté`. |
| **ACT-06** | **Vérifier l’identifiant social ANARE-CI (`@leregulateur.anare.ci`) vu sur la bannière officielle `https://anare.ci/`** | Équipe SuiviBudget CI / Agent (future PR dédiée) | Accès navigateur connecté sur Facebook pour confirmer que l’URL cible est active et officielle | Si confirmée active, ouvrir une PR isolée remplaçant `https://www.facebook.com/AnareCiOfficiel` (indisponible) dans `src/data/regulatoryAuthoritiesData.ts:227` avec test unitaire dédié. |
| **ACT-07** | **Hygiène optionnelle post-fusion : alignement de la ligne legacy Cocody dans `public.local_budgets` & durcissement de la protection `master`** | Propriétaire du projet | Achèvement de **ACT-01** (PR #89 neutralise déjà la ligne côté client) ; autorisation explicite pour toute écriture Supabase | (a) Mise à jour SQL autorisée de la ligne `inst-com-cocody` 2026 dans `public.local_budgets` (`19 764 660 000`/`EXACT` → `19 700 000 000`/`APPROXIMATE`) ; (b) si plusieurs contributeurs travaillent sur le dépôt, passer `strict: true` et `required_approving_review_count: 1` sur la protection de `master`. |
