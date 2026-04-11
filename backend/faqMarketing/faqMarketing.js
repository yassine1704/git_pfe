const faqMarketing = [
  // Budget Selection
  {
    question: "Quels sont les niveaux budgétaires disponibles ?",
    answer: "Il existe trois niveaux budgétaires : Bas de gamme (0-150K TND), Moyenne gamme (150-300K TND), et Haut de gamme (plus de 300K TND). Chaque niveau détermine les packs de campagnes disponibles et l'ampleur de vos actions marketing.",
    keywords: ["budget", "niveaux", "gamme", "bas", "moyen", "haut", "prix"]
  },
  {
    question: "Comment choisir mon niveau budgétaire ?",
    answer: "Choisissez votre niveau budgétaire en fonction de votre chiffre d'affaires et de vos objectifs marketing. Le bas de gamme convient aux petites entreprises avec des budgets limités, tandis que le haut de gamme offre des campagnes premium pour maximiser la visibilité.",
    keywords: ["choisir", "budget", "sélectionner", "niveau", "décider"]
  },

  // Campaign Types
  {
    question: "Quels types de campagnes sont disponibles ?",
    answer: "Nous proposons 7 types de campagnes : Packs affichage urbain (outdoor/indoor), Packs événements exclusifs, Packs radio, Packs TV, Packs salons spécialisés, Packs événements privés, et Packs digitaux (réseaux sociaux, site web, influenceurs).",
    keywords: ["types", "campagnes", "packs", "disponibles", "liste"]
  },
  {
    question: "Quelle est la différence entre affichage outdoor et indoor ?",
    answer: "L'affichage outdoor comprend les panneaux extérieurs (billboards, abribus, totems urbains) avec une grande portée. L'affichage indoor concerne les espaces intérieurs (centres commerciaux, aéroports, écrans LED) ciblant un public captif et qualifié.",
    keywords: ["affichage", "outdoor", "indoor", "différence", "panneau", "extérieur", "intérieur"]
  },
  {
    question: "Combien de campagnes puis-je sélectionner ?",
    answer: "Vous pouvez sélectionner jusqu'à 5 campagnes maximum par round. Cette limitation encourage une stratégie ciblée et mesurable plutôt qu'une dispersion des ressources.",
    keywords: ["nombre", "campagnes", "sélectionner", "maximum", "limite", "combien"]
  },

  // Digital Campaigns
  {
    question: "Qu'est-ce que le contenu organique sur les réseaux sociaux ?",
    answer: "Le contenu organique désigne les publications non payantes sur Facebook, Instagram, LinkedIn, TikTok et YouTube. Il génère de l'engagement naturel mais a une portée limitée comparée au contenu sponsorisé.",
    keywords: ["contenu", "organique", "réseaux sociaux", "gratuit", "non payant", "naturel"]
  },
  {
    question: "Quelle est la différence entre contenu sponsorisé et collaboration influenceurs ?",
    answer: "Le contenu sponsorisé consiste à booster vos publications via la publicité payante. La collaboration influenceurs implique des partenariats avec des créateurs de contenu qui promeuvent votre marque auprès de leur audience engagée, offrant plus de crédibilité.",
    keywords: ["sponsorisé", "influenceurs", "différence", "collaboration", "partenariat"]
  },

  // Events
  {
    question: "Quelle est la différence entre événements exclusifs et privés ?",
    answer: "Les événements exclusifs (conférences de presse, lancements produits) ciblent les médias et partenaires B2B. Les événements privés (afterwork, galas) créent de l'intimité avec des clients VIP et prospects qualifiés pour renforcer les relations.",
    keywords: ["événements", "exclusifs", "privés", "différence", "conférence", "gala"]
  },
  {
    question: "Pourquoi participer à des salons spécialisés ?",
    answer: "Les salons spécialisés permettent de rencontrer directement votre cible professionnelle, de générer des leads qualifiés B2B, de démontrer vos produits en direct et de nouer des partenariats stratégiques dans votre secteur.",
    keywords: ["salons", "spécialisés", "pourquoi", "participer", "B2B", "professionnel"]
  },

  // Traditional Media
  {
    question: "La radio est-elle encore efficace en marketing ?",
    answer: "Oui ! La radio touche les automobilistes et travailleurs quotidiennement. Elle offre un bon rapport coût/portée, surtout pour les marchés locaux. Le sponsoring d'émissions et les podcasts élargissent encore son impact.",
    keywords: ["radio", "efficace", "efficacité", "pertinence", "utile"]
  },
  {
    question: "Pourquoi investir dans la TV malgré le coût élevé ?",
    answer: "La TV offre une crédibilité et une portée massives, idéale pour construire rapidement la notoriété. Les reportages et placements produits dans séries créent une connexion émotionnelle forte avec un large public.",
    keywords: ["TV", "télévision", "coût", "élevé", "investir", "pourquoi", "cher"]
  },

  // KPIs and Metrics
  {
    question: "Qu'est-ce que la notoriété de marque ?",
    answer: "La notoriété mesure le pourcentage de votre audience cible qui connaît votre marque. Elle est calculée en fonction de la couverture de vos campagnes et des synergies entre canaux. Plus vous êtes connu, plus il est facile de convertir.",
    keywords: ["notoriété", "marque", "mesure", "KPI", "indicateur"]
  },
  {
    question: "Comment est calculé le ROI marketing ?",
    answer: "Le ROI marketing se calcule ainsi : [(Revenus générés - Coûts marketing) / Coûts marketing] × 100. Un ROI positif signifie que vos campagnes génèrent plus de revenus qu'elles ne coûtent, un ROI supérieur à 300% est excellent.",
    keywords: ["ROI", "retour", "investissement", "calcul", "rentabilité"]
  },
  {
    question: "Qu'est-ce que le CAC (Coût d'Acquisition Client) ?",
    answer: "Le CAC représente combien vous dépensez en marketing pour acquérir un nouveau client. Il se calcule en divisant vos dépenses marketing totales par le nombre de nouveaux clients. Un CAC bas indique une stratégie efficace.",
    keywords: ["CAC", "coût", "acquisition", "client", "calcul"]
  },
  {
    question: "Qu'est-ce que le taux de conversion marketing ?",
    answer: "Le taux de conversion mesure le pourcentage de leads qui deviennent clients. Formule : (Nombre de conversions / Nombre de leads) × 100. Un taux de 2-5% est standard, au-delà de 10% c'est excellent.",
    keywords: ["taux", "conversion", "leads", "clients", "transformation"]
  },

  // Decision Process
  {
    question: "Comment valider mes choix marketing ?",
    answer: "Après avoir sélectionné vos campagnes (max 5), cliquez sur 'Confirmer'. Vous verrez un résumé avec le coût total, la portée estimée et les KPIs prévisionnels avant validation finale. Vous pourrez modifier jusqu'à la confirmation définitive.",
    keywords: ["valider", "confirmer", "choix", "campagnes", "finaliser"]
  },
  {
    question: "Puis-je annuler mes décisions ?",
    answer: "Oui, le bouton 'Annuler' réinitialise toutes vos sélections. Une fois confirmées, les décisions peuvent encore être modifiées tant que le round n'est pas clôturé. Après clôture, elles deviennent définitives.",
    keywords: ["annuler", "réinitialiser", "effacer", "décisions", "supprimer"]
  },
  {
    question: "Que se passe-t-il après la confirmation ?",
    answer: "Après confirmation, votre plan marketing est enregistré et vos KPIs sont calculés. Vous pouvez télécharger un PDF récapitulatif. Les campagnes s'exécuteront automatiquement au début du prochain round avec impact sur vos résultats commerciaux.",
    keywords: ["après", "confirmation", "suite", "enregistrement", "execution"]
  },

  // Branding
  {
    question: "Pourquoi entrer le nom de ma marque ?",
    answer: "Le nom de votre marque personnalise votre plan marketing et apparaît dans tous vos rapports. Il permet aussi de suivre l'évolution de votre stratégie marketing sur plusieurs rounds et de comparer avec vos concurrents.",
    keywords: ["nom", "marque", "branding", "importance", "pourquoi"]
  },
  {
    question: "Le logo est-il obligatoire ?",
    answer: "Non, le logo est optionnel mais recommandé. Il apparaîtra dans vos documents de synthèse et apporte une touche professionnelle à vos présentations. Formats acceptés : JPG, PNG, SVG (max 2MB).",
    keywords: ["logo", "obligatoire", "optionnel", "image", "uploader"]
  },

  // Strategy
  {
    question: "Comment optimiser mon budget marketing ?",
    answer: "Privilégiez 3-4 canaux complémentaires plutôt que de disperser. Combinez digital (réseaux sociaux, site web) et traditionnel (affichage, événements) pour créer des synergies. Analysez vos KPIs à chaque round pour ajuster votre stratégie.",
    keywords: ["optimiser", "budget", "stratégie", "conseils", "maximiser"]
  },
  {
    question: "Quelle stratégie pour une petite entreprise ?",
    answer: "Pour un budget bas de gamme, misez sur le digital (contenu organique + sponsorisé), l'affichage urbain local, et les petits événements. Investissez dans les micro-influenceurs locaux pour un impact maximum à coût réduit.",
    keywords: ["petite", "entreprise", "stratégie", "budget", "limité", "PME"]
  },
  {
    question: "Comment mesurer l'efficacité de mes campagnes ?",
    answer: "Suivez vos 18 KPIs calculés automatiquement : notoriété, taux de conversion, ROI, CAC, engagement social, trafic web, etc. Comparez-les entre rounds et avec les benchmarks de votre secteur pour identifier ce qui fonctionne.",
    keywords: ["mesurer", "efficacité", "performance", "résultats", "campagnes"]
  },

  // Organization
  {
    question: "Qu'est-ce que la structure organisationnelle marketing ?",
    answer: "C'est votre équipe marketing virtuelle adaptée à votre budget : joueur (vous), responsables marketing/communication, assistants. Chaque niveau a des responsabilités, salaires, logiciels et formations spécifiques qui impactent vos coûts et performances.",
    keywords: ["structure", "organisationnelle", "équipe", "organisation", "hiérarchie"]
  },
  {
    question: "Combien coûte mon équipe marketing ?",
    answer: "Le coût varie selon votre budget tier : Bas (≈4500 TND/tour), Moyen (≈12000 TND/tour), Haut (≈17000 TND/tour). Cela inclut salaires, logiciels (SEMrush, HubSpot, Adobe) et formations continues.",
    keywords: ["coût", "équipe", "salaires", "dépenses", "personnel"]
  },

  // Technical
  {
    question: "Comment télécharger mon plan marketing ?",
    answer: "Sur la page récapitulative, cliquez sur 'Télécharger PDF'. Vous obtiendrez un document complet avec vos campagnes sélectionnées, coûts détaillés, KPIs prévisionnels et structure organisationnelle.",
    keywords: ["télécharger", "PDF", "exporter", "sauvegarder", "plan"]
  },
  {
    question: "Puis-je comparer plusieurs scénarios ?",
    answer: "Oui ! Créez plusieurs versions de votre plan marketing en changeant vos sélections avant de confirmer. Le système calcule les KPIs en temps réel pour chaque scénario, facilitant la comparaison et le choix optimal.",
    keywords: ["comparer", "scénarios", "versions", "alternatives", "options"]
  },

  // Results and Impact
  {
    question: "Quand verrai-je les résultats de mes campagnes ?",
    answer: "Les premiers impacts (notoriété, trafic web) apparaissent dès le round suivant. Les conversions et le ROI se mesurent sur 2-3 rounds. La réputation et fidélisation sont des effets à plus long terme (3-6 rounds).",
    keywords: ["résultats", "quand", "délai", "impact", "effets"]
  },
  {
    question: "Comment les campagnes affectent-elles mes ventes ?",
    answer: "Vos campagnes augmentent la notoriété, générant plus de leads. Un meilleur taux de conversion transforme ces leads en ventes. La qualité perçue et la réputation influencent les prix pratiqués et la fidélité client, multipliant vos revenus.",
    keywords: ["ventes", "impact", "influence", "effet", "commerce"]
  }
];

export default faqMarketing;