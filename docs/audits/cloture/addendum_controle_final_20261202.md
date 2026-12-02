# Addendum — Dernier contrôle et traitement des réserves

- **Date :** 2 décembre 2026
- **Dépôt :** `jeananvoh-cmyk/suivibudget-ci`
- **Branche contrôlée :** `master`
- **Base applicative Production :** `6b4e3fc839a93ba86f4b782cf33f8c8fe3a0e6d4`
- **Commit documentaire après fusion de la PR #92 :** `e6e1c178ff18a96762d913fc1d777ffdd9acddaa`

## 1. État GitHub corrigé

Le contrôle API GitHub confirme que les PR **#89, #90, #91 et #92 sont toutes fusionnées**. La PR #92 n'est plus ouverte ni en attente de validation.

| PR | Commit de fusion |
|---|---|
| #89 | `35b29195e521e919a6cfe717065ddf7994ecdb4d` |
| #90 | `fe2f0207ecc49b394752a0b8477592749c7fd269` |
| #91 | `6b4e3fc839a93ba86f4b782cf33f8c8fe3a0e6d4` |
| #92 | `e6e1c178ff18a96762d913fc1d777ffdd9acddaa` |

Le contrôle `verify` du commit `e6e1c178ff18a96762d913fc1d777ffdd9acddaa` est **SUCCESS**. La fusion #92 est documentaire et ne change pas le code applicatif déployé par #91. Cet addendum corrige les formulations périmées sans réécrire les journaux historiques horodatés.

## 2. Domaine `suivibudget.ci` — attente du titulaire/registrar

Contrôles effectués dans le compte/équipe Vercel actuellement connecté :
- `suivibudget.ci` n'est pas enregistré dans ce compte Vercel (`404 Domain not found`).
- La liste des domaines de cette équipe ne contient que `signa.ci`.
- La recherche du projet Vercel `suivibudget` dans cette équipe ne retourne aucun projet.

**Aucune modification DNS n'a été faite.** Ajouter arbitrairement un A/CNAME ou remplacer les nameservers serait dangereux sans connaître le registrar, la délégation DNS actuelle et le titulaire autorisé.

Traitement requis :
1. Identifier le registrar via le WHOIS officiel NIC.CI : https://www.nic.ci/ (rubrique WHOIS).
2. Le titulaire se connecte au panneau du registrar et confirme les nameservers/zone DNS.
3. Dans le bon compte Vercel, rattacher `suivibudget.ci` et `www.suivibudget.ci` au projet de production réel.
4. Appliquer uniquement les enregistrements A/CNAME/TXT explicitement fournis par Vercel pour ce projet, sans écraser MX, TXT mail ou autres enregistrements.
5. Vérifier DNS, HTTPS et certificat TLS après propagation.

À défaut, le propriétaire peut acter `https://suivibudget.vercel.app/` comme URL publique de référence. Le service applicatif reste disponible sur cette URL.

## 3. Supabase Auth — Leaked Password Protection

Le projet `cdesuvcozcetdtvibgqs` est `ACTIVE_HEALTHY`. Le Security Advisor remonte toujours `auth_leaked_password_protection`.

La documentation Supabase précise que la protection contre les mots de passe compromis s'appuie sur HaveIBeenPwned et qu'elle est disponible **sur les plans Pro et supérieurs** : https://supabase.com/docs/guides/auth/password-security

Le réglage est dans le Dashboard hébergé sous **Authentication → Sign In / Providers → Email**. Le projet étant maintenu sans passage au plan Pro, cette alerte ne peut pas être levée par un simple changement gratuit de configuration. **Aucune mise à niveau, facturation ou modification Auth n'a été déclenchée.**

Mesures compensatoires sans surcoût :
- imposer une longueur minimale d'au moins 8 caractères (idéalement davantage) ;
- activer les exigences de robustesse disponibles dans le plan actuel ;
- conserver les protections anti-bruteforce et limites de fréquence disponibles ;
- surveiller les journaux Auth et encourager la réinitialisation des mots de passe faibles/réutilisés.

Ces mesures ne remplacent pas HIBP ; l'avertissement reste ouvert tant que le plan ne permet pas cette fonctionnalité.

## 4. RLS des tables du schéma privé — constat affiné

Le contrôle Supabase signale deux tables sans RLS :
- `private.admin_document_file_checks`
- `private.document_delivery_receipts`

Le contrôle SQL complémentaire a confirmé que :
- les deux tables sont dans le schéma `private` ;
- les privilèges explicites observés sont réservés à `postgres` ;
- `anon` et `authenticated` n'ont aucun droit SELECT, INSERT, UPDATE ou DELETE sur ces tables ;
- elles ne sont pas exposées comme tables publiques PostgREST dans le périmètre vérifié.

Le linter Supabase recommande néanmoins RLS. **RLS n'a pas été activé sans politiques** : cela pourrait bloquer les accès légitimes. Avant toute migration, inventorier les fonctions/RPC qui utilisent ces tables, définir des politiques deny-by-default compatibles avec ces usages, tester sur une branche de développement puis soumettre une migration Production distincte à validation.

## 5. État de traitement

| Réserve | État | Impact |
|---|---|---|
| Fusion PR #92 / statut documentaire | **Corrigé dans cet addendum** | Aucun |
| Domaine personnalisé `.ci` | **En attente du titulaire/registrar et du bon compte Vercel** | URL `.vercel.app` disponible |
| Leaked Password Protection | **Non activable sur le plan actuel ; mesures compensatoires à appliquer** | Avertissement Auth, pas une panne |
| RLS tables privées | **Aucun droit anon/authenticated constaté ; politiques à concevoir avant migration** | Pas d'exposition publique constatée ; réserve de durcissement |
| Documents budgétaires primaires ARTCI/ANARE-CI/communes | **Collecte documentaire continue** | Les montants absents restent « Non documenté » |

## 6. Périmètre des actions

- Lecture GitHub et Supabase pour les contrôles d'état.
- Ajout de ce document de clarification par PR.
- **Aucune écriture Supabase, aucune migration, aucun changement Auth, aucune modification DNS, aucun changement de plan, aucun redéploiement Production.**
