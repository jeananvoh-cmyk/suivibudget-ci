import { Institution } from '../types';

export const REGULATORY_AUTHORITIES_DATA: Institution[] = [
  {
    id: "aai-haca",
    name: "Haute Autorité de la Communication Audiovisuelle (HACA)",
    type: "AUTORITE_REGULATION",
    region: "Abidjan",
    district: "Autonome d'Abidjan",
    departement: "Cocody",
    address: "Cocody Deux-Plateaux, 7e Tranche, Rue L83, Abidjan",
    website: "https://www.haca.ci",
    facebook_url: "https://www.facebook.com/HACA.CotedIvoire",
    leader_name: "M. RENE BOURGOIN",
    leader_title: "Président de la HACA",
    leader_photo_url: "/images/regulator_haca_rene_bourgoin.jpg",
    leader_bio: "M. René Bourgoin est un juriste émérite et régulateur de référence dans le secteur de la communication audiovisuelle en Afrique. Titulaire d'une Maîtrise en Droit et d'un DESS en Droit des Médias, il a occupé pendant plus de quinze ans les fonctions de Directeur Général de la Haute Autorité de la Communication Audiovisuelle (HACA). Nommé Président de la HACA, il conduit avec succès la régulation du paysage audiovisuel ivoirien, la transition vers la Télévision Numérique Terrestre (TNT), l'attribution transparente des fréquences radio et télévision privées, et la régulation des contenus diffusés sur les plateformes numériques et réseaux sociaux.",
    leader_education: [
      "DESS en Droit de la Communication Audiovisuelle et des Médias",
      "Maîtrise en Droit Privé - Université Félix Houphouët-Boigny Abidjan"
    ],
    leader_experience: [
      "Président de la Haute Autorité de la Communication Audiovisuelle - HACA (2020 - Présent)",
      "Directeur Général de la HACA (2012 - 2020)",
      "Président de la Plateforme des Régulateurs de l'Audiovisuel de l'UEMOA"
    ],
    mission_summary: "La Haute Autorité de la Communication Audiovisuelle (HACA) est l'autorité administrative indépendante chargée de réguler la communication audiovisuelle en Côte d'Ivoire. Elle garantit la liberté d'expression et de communication, veille au respect du pluralisme politique et d'opinion dans les médias, protège la dignité humaine et l'enfance, et régule l'accès aux fréquences radioélectriques et aux canaux de diffusion TNT.",
    organigramme_summary: [
      "Collège des Membres du Conseil de la HACA",
      "Direction Générale des Programmes et du Monitoring",
      "Direction des Affaires Juridiques et des Autorisations",
      "Direction Technique et du Suivi des Fréquences TNT"
    ],
    organigramme_details: [
      {
        title: "Régulation des Médias & Pluralisme",
        items: [
          "Direction du Suivi des Programmes et de l'Éthique Audiovisuelle",
          "Centre National de Monitoring des Médias Audiovisuels",
          "Commission d'Attribution des Fréquences et Licences TNT"
        ]
      },
      {
        title: "Services Juridiques & Numériques",
        items: [
          "Direction des Affaires Juridiques et du Contentieux",
          "Direction des Fréquences et des Nouveaux Médias Numériques"
        ]
      }
    ],
    info_officer_title: "Service d'Accès aux Documents Publics (Loi n°2013-867)",
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
    // Pas de preuve individuelle 2026 rattachée au montant antérieurement affiché.
    budget_not_published: false
  },
  {
    id: "aai-caidp",
    name: "Commission d'Accès à l'Information d'Intérêt Public et aux Documents Publics (CAIDP)",
    type: "AUTORITE_REGULATION",
    region: "Abidjan",
    district: "Autonome d'Abidjan",
    departement: "Cocody",
    address: "Cocody Angré 7e Tranche / Boulevard Latrille, Abidjan",
    website: "https://www.caidp.ci",
    facebook_url: "https://www.facebook.com/caidp.ci",
    leader_name: "Mme ANNE-MARIE KONAN PAYNE",
    leader_title: "Présidente de la CAIDP",
    leader_photo_url: "/images/regulator_caidp_anne_marie_konan_payne.jpg",
    leader_bio: "Mme Anne-Marie Konan Payne est une haute dirigeante publique, pionnière de la communication gouvernementale et de la transformation numérique de l'administration ivoirienne. Titulaire d'un Master en Communication et Politiques Publiques, elle a été la fondatrice et Directrice Générale du Centre d'Information et de Communication Gouvernementale (CICG) pendant plus d'une décennie, puis Secrétaire Générale adjointe du Gouvernement. Nommée Présidente de la CAIDP, elle conduit avec détermination la modernisation de l'accès aux documents publics, la généralisation du réseau des Responsables de l'Information (RI) au sein des ministères et collectivités territoriales, et la promotion active de la culture de transparence et de redevabilité publique.",
    leader_education: [
      "Master en Communication Stratégique et Politiques Publiques",
      "Formations Supérieures en Management Public et Gouvernance Ouverte"
    ],
    leader_experience: [
      "Présidente de la Commission d'Accès à l'Information d'Intérêt Public et aux Documents Publics - CAIDP (Présent)",
      "Secrétaire Générale Adjointe du Gouvernement",
      "Directrice Générale du Centre d'Information et de Communication Gouvernementale (CICG)"
    ],
    mission_summary: "La CAIDP est l'autorité administrative indépendante chargée de veiller au respect du droit de toute personne physique ou morale d'accéder aux informations et documents publics détenus par l'État, les collectivités territoriales et les délégataires de service public, conformément à la Loi n°2013-867 du 23 décembre 2013.",
    organigramme_summary: [
      "Collège des Commissaires de la CAIDP",
      "Secrétariat Général de la CAIDP",
      "Direction des Recours et du Contentieux de l'Accès à l'Information",
      "Direction de la Sensibilisation et du Réseau des Responsables de l'Information (RI)"
    ],
    organigramme_details: [
      {
        title: "Recours Citoyens & Contentieux CAIDP",
        items: [
          "Direction des Recours et Saisines Citoyennes (Loi 2013-867)",
          "Collège des Commissaires (Décisions exécutoires d'injonction aux administrations)"
        ]
      },
      {
        title: "Réseau National des Responsables de l'Information (RI)",
        items: [
          "Direction de la Coordination du Réseau des RI dans les Ministères et Mairies",
          "Plateforme Nationale de Dématérialisation des Demandes de Documents"
        ]
      }
    ],
    info_officer_title: "Service d'Accès aux Documents Publics (Loi n°2013-867)",
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
    // Pas de preuve individuelle 2026 rattachée au montant antérieurement affiché.
    budget_not_published: false
  },
  {
    id: "aai-arcop",
    name: "Autorité de Régulation de la Commande Publique (ARCOP)",
    type: "AUTORITE_REGULATION",
    region: "Abidjan",
    district: "Autonome d'Abidjan",
    departement: "Cocody",
    address: "Cocody Riviera 3, Boulevard Mitterrand, Immeuble ARCOP, Abidjan",
    website: "https://www.arcop.ci",
    facebook_url: "https://www.facebook.com/ARCOPCI",
    leader_name: "Mme MASSANFI BAMBA épouse DIOMANDE",
    leader_title: "Présidente du Conseil de Régulation de l'ARCOP",
    leader_photo_url: "/images/regulator_arcop_massanfi_bamba.webp",
    leader_bio: "Mme Massanfi Bamba épouse Diomandé est une haute dirigeante et économiste de référence dans le secteur des finances publiques et de la commande publique. Présidente du Conseil de Régulation de l'Autorité de Régulation de la Commande Publique (ARCOP, ex-ANRMP), elle conduit avec rigueur la régulation des marchés publics, l'instruction des recours des soumissionnaires, la prévention des conflits d'intérêts et les audits indépendants de la commande publique en Côte d'Ivoire.",
    leader_education: [
      "Master Spécialisé en Gestion Financière et Économie Publique",
      "Formations Internationales en Régulation de la Commande Publique"
    ],
    leader_experience: [
      "Présidente du Conseil de Régulation de l'ARCOP (2024 - Présent)",
      "Membre du Conseil de Régulation de l'ANRMP",
      "Experte en Gouvernance et Marchés Publics"
    ],
    mission_summary: "L'ARCOP est l'autorité administrative indépendante chargée de la régulation de l'ensemble de la commande publique (marchés publics, contrats de partenariat public-privé). Elle assure la formation des acteurs, instruit les recours des soumissionnaires, audite la conformité des passations de marchés publics et sanctionne les pratiques frauduleuses.",
    organigramme_summary: [
      "Conseil de Régulation de l'ARCOP (Composition tripartite État, Secteur Privé, Société Civile)",
      "Secrétariat Général de l'ARCOP",
      "Direction des Recours et du Règlement des Différends",
      "Direction des Audits et du Contrôle Indépendant"
    ],
    organigramme_details: [
      {
        title: "Règlement des Litiges & Audits",
        items: [
          "Cellule de Règlement des Différends (Recours des entreprises soumissionnaires)",
          "Pôle d'Audits Annuels et Investigations Spéciales des Marchés Publics"
        ]
      },
      {
        title: "Régulation & Formations",
        items: [
          "Direction de la Régulation et des Études Juridiques",
          "Centre de Formation et d'Appui Technique aux Acheteurs Publics"
        ]
      }
    ],
    info_officer_title: "Service d'Accès aux Documents Publics (Loi n°2013-867)",
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
    // Pas de preuve individuelle 2026 rattachée au montant antérieurement affiché.
    budget_not_published: false
  },
  {
    id: "aai-artci",
    name: "Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire (ARTCI)",
    type: "AUTORITE_REGULATION",
    region: "Abidjan",
    district: "Autonome d'Abidjan",
    departement: "Marcory",
    address: "Marcory Anoumabo, Rue du Canal, Immeuble ARTCI, Abidjan",
    website: "https://artci.ci",
    facebook_url: "https://www.facebook.com/artcipageofficielle",
    leader_name: "M. LAKOUN OUATTARA",
    leader_title: "Directeur Général de l'ARTCI",
    leader_photo_url: "/images/regulator_artci_lakoun_ouattara.jpg",
    leader_bio: "M. Lakoun Ouattara est un haut cadre et dirigeant spécialiste des télécommunications, de l'économie numérique et de la régulation sectorielle. Directeur Général de l'Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire (ARTCI), il pilote la régulation des opérateurs télécoms, le dialogue institutionnel avec le secteur privé, la plateforme CERTINUM de dématérialisation et protection des données à caractère personnel, ainsi que le renforcement de la confiance numérique nationale.",
    leader_education: [
      "Diplôme Supérieur en Télécommunications et Gestion des Réseaux",
      "Formations Spécialisées en Économie Numérique et Régulation"
    ],
    leader_experience: [
      "Directeur Général de l'ARTCI (2024 - Présent)",
      "Cadre Dirigeant dans le secteur des Télécommunications",
      "Conseiller Technique auprès des Instances de Régulation"
    ],
    mission_summary: "L'ARTCI est l'autorité administrative indépendante de régulation des secteurs des télécommunications, des technologies de l'information et de la communication, et des postes. Elle est également l'autorité nationale de protection des données à caractère personnel (Loi n°2013-450) et de certification électronique.",
    organigramme_summary: [
      "Conseil de Régulation de l'ARTCI",
      "Direction Générale de l'ARTCI",
      "Direction de la Protection des Données Personnelles",
      "Direction de la Régulation Économique et des Marchés Télécoms",
      "Direction de la Confiance Numérique"
    ],
    organigramme_details: [
      {
        title: "Télécoms & Régulation Marché",
        items: [
          "Direction des Réseaux, Services Télécoms et Fréquences",
          "Direction de la Concurrence et des Tarifs Opérateurs"
        ]
      },
      {
        title: "Données Personnelles & Certification",
        items: [
          "Pôle Protection de la Vie Privée et Données Personnelles (CERTINUM)",
          "Cellule Nationale de Certification Électronique et Sécurité"
        ]
      }
    ],
    info_officer_title: "Service d'Accès aux Documents Publics (Loi n°2013-867)",
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
    // Pas de preuve individuelle 2026 rattachée au montant antérieurement affiché.
    budget_not_published: false
  },
  {
    id: "aai-anare",
    name: "Autorité Nationale de Régulation du Secteur de l'Électricité de Côte d'Ivoire (ANARE-CI)",
    type: "AUTORITE_REGULATION",
    region: "Abidjan",
    district: "Autonome d'Abidjan",
    departement: "Cocody",
    address: "Cocody Ambassades, Rue des Jardins, Abidjan",
    website: "https://www.anare.ci",
    facebook_url: "https://www.facebook.com/AnareCiOfficiel",
    leader_name: "M. AMIDOU TRAORE",
    leader_title: "Directeur Général de l'ANARE-CI",
    leader_photo_url: "/images/regulator_anare_amidou_traore.jpg",
    leader_bio: "M. Amidou Traoré est un ingénieur électricien émérite et dirigeant de premier plan du secteur énergétique ivoirien. Diplômé de l'École Supérieure d'Ingénieurs de Marseille et de l'ESIE (Paris), il a été Directeur Général de Côte d'Ivoire Énergies (CI-ÉNERGIES), où il a conduit les grands projets de renforcement du mix énergétique national (barrages hydroélectriques de Soubré et Singrobo, centrales thermiques). Nommé Directeur Général de l'ANARE-CI, il veille au respect des contrats de concession du service public de l'électricité, à l'équilibre économique de la filière et au traitement rigoureux des réclamations des usagers et consommateurs d'énergie.",
    leader_education: [
      "Diplôme d'Ingénieur en Électrotechnique et Systèmes Énergétiques - Marseille",
      "Formation Supérieure en Management Stratégique des Entreprises Énergétiques"
    ],
    leader_experience: [
      "Directeur Général de l'ANARE-CI (2021 - Présent)",
      "Directeur Général de CI-ÉNERGIES (2011 - 2021)",
      "Directeur des Grands Projets Énergétiques Nationaux"
    ],
    mission_summary: "L'ANARE-CI est l'autorité administrative indépendante chargée de veiller au respect des lois et conventions régissant le secteur de l'électricité en Côte d'Ivoire. Elle protège les intérêts des consommateurs d'énergie, arbitre les litiges entre opérateurs du secteur et propose les ajustements tarifaires pour garantir la pérennité du service public de l'électricité.",
    organigramme_summary: [
      "Conseil de Régulation de l'ANARE-CI",
      "Direction Générale de l'ANARE-CI",
      "Direction de la Protection des Consommateurs et du Règlement des Litiges",
      "Direction du Contrôle Technique et Économique des Opérateurs"
    ],
    organigramme_details: [
      {
        title: "Protection des Usagers & Arbitrage",
        items: [
          "Service d'Instruction des Réclamations Usagers et Consommateurs (Factures, Coupures)",
          "Commission de Conciliation et d'Arbitrage Énergétique"
        ]
      },
      {
        title: "Contrôle Technique & Tarifs",
        items: [
          "Direction de l'Évaluation Économique et Suivi des Tarifs de l'Électricité",
          "Direction de la Qualité du Réseau et Normes Techniques"
        ]
      }
    ],
    info_officer_title: "Service d'Accès aux Documents Publics (Loi n°2013-867)",
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
    // Pas de preuve individuelle 2026 rattachée au montant antérieurement affiché.
    budget_not_published: false
  },
  {
    id: "aai-cndh",
    name: "Conseil National des Droits de l'Homme (CNDH)",
    type: "AUTORITE_REGULATION",
    region: "Abidjan",
    district: "Autonome d'Abidjan",
    departement: "Cocody",
    address: "Cocody Deux-Plateaux, Boulevard Latrille, Abidjan",
    website: "https://www.cndh.ci",
    facebook_url: "https://www.facebook.com/cndhciv",
    leader_name: "Mme NAMIZATA SANGARE",
    leader_title: "Présidente du CNDH",
    leader_photo_url: "/images/regulator_cndh_namizata_sangare.webp",
    leader_bio: "Mme Namizata Sangaré est une juriste, universitaire et militante de premier plan des droits humains en Côte d'Ivoire. Titulaire d'un DESS en Droits de l'Homme et Droit Humanitaire et d'un Doctorat en Sciences de l'Information et de la Communication, elle préside le Conseil National des Droits de l'Homme (CNDH) avec une autorité et une indépendance reconnues internationalement. Élue Présidente du Réseau des Institutions Nationales des Droits de l'Homme d'Afrique de l'Ouest (RINDAO), elle veille au monitoring des libertés publiques, à la défense des droits des femmes et des minorités et aux visites des lieux de détention sur l'ensemble du territoire ivoirien.",
    leader_education: [
      "Doctorat en Sciences de l'Information et de la Communication",
      "DESS en Droits de l'Homme et Droit International Humanitaire"
    ],
    leader_experience: [
      "Présidente du Conseil National des Droits de l'Homme - CNDH (2019 - Présent)",
      "Présidente du Réseau des Institutions Nationales des Droits de l'Homme d'Afrique de l'Ouest (RINDAO)",
      "Présidente de la Commission Nationale des Droits de l'Homme (2016 - 2019)"
    ],
    mission_summary: "Le Conseil National des Droits de l'Homme (CNDH) est l'autorité administrative indépendante dotée du statut A d'accréditation auprès des Nations Unies. Il assure la promotion, la protection et la défense des droits de l'homme en Côte d'Ivoire, traite les requêtes citoyennes pour violations des droits humains, formule des avis au Gouvernement et visite régulièrement les établissements pénitentiaires.",
    organigramme_summary: [
      "Assemblée Plénière des Conseillers des Droits de l'Homme",
      "Secrétariat Exécutif National du CNDH",
      "Direction de la Protection des Droits de l'Homme",
      "Commissions Régionales des Droits de l'Homme (31 Régions)"
    ],
    organigramme_details: [
      {
        title: "Protection des Droits & Requêtes Citoyennes",
        items: [
          "Direction de la Réception des Requêtes et Violations des Droits Humains",
          "Cellule de Visites et d'Inspection des Établissements Pénitentiaires"
        ]
      },
      {
        title: "Promotion & Déploiement Territorial",
        items: [
          "Direction de l'Éducation aux Droits Humains et du Plaidoyer",
          "Réseau des 31 Commissions Régionales de Proximité"
        ]
      }
    ],
    info_officer_title: "Service d'Accès aux Documents Publics (Loi n°2013-867)",
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
    // Pas de preuve individuelle 2026 rattachée au montant antérieurement affiché.
    budget_not_published: false
  },
  {
    id: "aai-airp",
    name: "Autorité Ivoirienne de Régulation Pharmaceutique (AIRP)",
    type: "AUTORITE_REGULATION",
    region: "Abidjan",
    district: "Autonome d'Abidjan",
    departement: "Plateau",
    address: "Plateau, Cité Financière, Boulevard Carde, Abidjan",
    website: "https://www.airp.ci",
    facebook_url: "https://www.facebook.com/AIRPOfficiel",
    leader_name: "Dr ASSANE COULIBALY",
    leader_title: "Directeur Général de l'AIRP",
    leader_photo_url: "/images/regulator_airp_assane_coulibaly.jpg",
    leader_bio: "Le Dr Assane Coulibaly est docteur d'État en pharmacie et expert en santé publique et réglementation du médicament. Nommé Directeur Général de l'Autorité Ivoirienne de Régulation Pharmaceutique (AIRP), il pilote la politique nationale de promotion de la santé publique, l'homologation des médicaments et vaccins, l'octroi des Autorisations de Mise sur le Marché (AMM), la démarche de certification ISO 9001 et l'alignement sur le Global Benchmarking Tool (GBT) de l'OMS.",
    leader_education: [
      "Doctorat d'État en Pharmacie - Faculté de Pharmacie d'Abidjan",
      "Diplôme Supérieur en Évaluation et Réglementation Pharmaceutique Internationale"
    ],
    leader_experience: [
      "Directeur Général de l'Autorité Ivoirienne de Régulation Pharmaceutique - AIRP (2024 - Présent)",
      "Directeur de la Pharmacie et du Médicament au Ministère de la Santé",
      "Expert Régulateur auprès de l'Organisation Mondiale de la Santé (OMS)"
    ],
    mission_summary: "L'AIRP est l'autorité administrative indépendante chargée de réguler le secteur pharmaceutique en Côte d'Ivoire. Elle garantit l'efficacité, la qualité et l'innocuité des médicaments, produits de santé et vaccins, octroie les autorisations d'exercer aux établissements pharmaceutiques et mène les contrôles stricts de pharmacovigilance.",
    organigramme_summary: [
      "Conseil d'Administration de l'AIRP",
      "Direction Générale de l'AIRP",
      "Direction de l'Évaluation et des Autorisations de Mise sur le Marché (AMM)",
      "Direction de l'Inspection Pharmaceutique et de la Vigilance Sanitaire"
    ],
    organigramme_details: [
      {
        title: "Homologation & Qualité des Médicaments",
        items: [
          "Commission Nationale d'Évaluation des Dossiers AMM",
          "Laboratoire National de Contrôle Qualité des Médicaments"
        ]
      },
      {
        title: "Inspection & Pharmacovigilance",
        items: [
          "Direction de la Lutte contre les Médicaments Falsifiés et Marchés Illicites",
          "Centre National de Pharmacovigilance et Vigilance Thérapeutique"
        ]
      }
    ],
    info_officer_title: "Service d'Accès aux Documents Publics (Loi n°2013-867)",
    budget_functioning_fcfa: null,
    budget_investment_fcfa: null,
    total_budget_fcfa: null,
    // Pas de preuve individuelle 2026 rattachée au montant antérieurement affiché.
    budget_not_published: false
  }
];
