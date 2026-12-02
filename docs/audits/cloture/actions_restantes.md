# Actions Restantes Non Résolues — SuiviBudget Côte d’Ivoire

- **Date :** 2 décembre 2026 (`21:46Z`, post-fusion autorisée `#89` → `#90` → `#91` et recette live Production sur `6b4e3fc8`)
- **Principe strict :** ce document ne recense **que les actions réellement non résolues** au 2 décembre 2026. Les défauts de code et d’affichage financier (PR #89, #90, #91) sont **intégrés sur `master` (`6b4e3fc8`) et vérifiés en Production sur `https://suivibudget.vercel.app/`**.

---

## 1. Réserves Ouvertes Nécessitant une Intervention du Propriétaire (Pour Passer de `GO SOUS RÉSERVES` à `GO` Sans Réserve)

| ID | Action restante | Responsable | Dépendance | Condition exacte de résolution |
|---|---|---|---|---|
| **ACT-01** | **Configurer le domaine personnalisé `https://suivibudget.ci` (DNS `.ci` + Vercel Custom Domain) ou acter officiellement `https://suivibudget.vercel.app/`** | Propriétaire du projet (registrar `.ci` + Dashboard Vercel) | Accès au registrar de domaine `.ci` et au projet Vercel `suivibudget-ci` | Soit `https://suivibudget.ci` (et `www.suivibudget.ci`) résout en DNS et sert le déploiement Production `master` en `HTTP 200 OK` avec certificat TLS valide ; soit le propriétaire acte formellement `https://suivibudget.vercel.app/` comme URL Production de référence. |
| **ACT-02** | **Activer `Leaked Password Protection` (`password_hibp_enabled`) sur Supabase Auth** | Propriétaire du projet (Dashboard Supabase `cdesuvcozcetdtvibgqs`) | Accès administrateur au Dashboard Supabase (*Authentication → Attack Protection*) | Le Security Advisor Supabase ne remonte plus l’avertissement `WARN` `auth_leaked_password_protection` (`0` erreur, `0` warning sécurité). |

---

## 2. Actions Documentaires et d’Hygiène Non Bloquantes (Suivi Post-Clôture)

| ID | Action restante | Responsable | Dépendance | Condition exacte de résolution |
|---|---|---|---|---|
| **ACT-03** | **Poursuivre la collecte des documents budgétaires primaires (délibérations municipales & budgets 2026 ARTCI / ANARE-CI)** | Équipe SuiviBudget CI / Collecte documentaire (CAIDP & mairies) | Réponses officielles des collectivités (46 BP + Tiassalé), de l’ARTCI et de l’ANARE-CI (le portail `https://anare.ci/` est rétabli en `200 OK` mais ne publie pas encore de budget 2026) | Réception des PDF officiels primaires, archivage immuable SHA-256 dans `public_documents`, vérification humaine (`VERIFIED`), puis publication (`PUBLISHED`). |
| **ACT-04** | **Vérifier l’identifiant social ANARE-CI (`@leregulateur.anare.ci`) affiché sur la bannière officielle `https://anare.ci/`** | Équipe SuiviBudget CI / Agent (future PR dédiée) | Accès navigateur connecté sur Facebook confirmant la page officielle active | Si confirmée active, ouvrir une PR isolée remplaçant `https://www.facebook.com/AnareCiOfficiel` (indisponible) dans `src/data/regulatoryAuthoritiesData.ts:227` avec test unitaire dédié. |
| **ACT-05** | **Hygiène optionnelle : alignement de la ligne legacy Cocody dans `public.local_budgets` & durcissement de la protection `master`** | Propriétaire du projet | Autorisation explicite pour toute écriture SQL Supabase ; arbitrage multi-contributeurs sur `master` | (a) Mise à jour SQL autorisée de la ligne `inst-com-cocody` 2026 dans `public.local_budgets` (`19 764 660 000`/`EXACT` → `19 700 000 000`/`APPROXIMATE`, déjà neutralisée côté client en Production) ; (b) si plusieurs contributeurs interviennent sur le dépôt, passer `strict: true` et `required_approving_review_count: 1` sur la protection de `master`. |
