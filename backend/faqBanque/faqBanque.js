const faqBanque = [
    {
      question: "Qu’est-ce que l’interface Banque dans le business game ?",
      reponse: "L’interface Banque permet de gérer toutes les opérations financières liées aux emprunts, remboursements, et gestion des liquidités de l’entreprise. Elle facilite la prise de décisions concernant les crédits, le suivi des taux d’intérêt, et la planification financière à court et moyen terme.",
      keywords: ["interface banque", "emprunts", "remboursements", "liquidités", "gestion financière"]
    },
    {
      question: "Comment puis-je contracter un emprunt dans l’interface Banque ?",
      reponse: "Dans l’interface Banque, vous pouvez sélectionner un montant à emprunter, choisir la durée et le taux d’intérêt proposé. Après validation, l’emprunt est ajouté à votre dette et impactera vos charges financières futures.",
      keywords: ["emprunt", "montant", "durée", "taux d’intérêt", "dette"]
    },
    {
      question: "Puis-je rembourser un emprunt avant son échéance ?",
      reponse: "Oui, l’interface Banque offre la possibilité de faire des remboursements anticipés, partiels ou totaux, afin de réduire le coût des intérêts. Cependant, cela peut être soumis à des pénalités selon les conditions du contrat.",
      keywords: ["remboursement anticipé", "pénalités", "intérêts", "dette"]
    },
    {
      question: "Comment suivre l’état de mes liquidités et mes dettes ?",
      reponse: "L’interface Banque affiche un tableau de bord qui présente le solde de trésorerie actuel, les crédits en cours, les échéances, ainsi que les indicateurs financiers clés pour vous aider à anticiper vos besoins de financement.",
      keywords: ["liquidités", "trésorerie", "dettes", "tableau de bord", "indicateurs financiers"]
    },
    {
      question: "Quelle est l’importance du taux d’intérêt dans la gestion bancaire ?",
      reponse: "Le taux d’intérêt détermine le coût de vos emprunts. Un taux élevé augmente vos charges financières, ce qui peut affecter la rentabilité de l’entreprise. Il est donc important de choisir des conditions d’emprunt avantageuses et de planifier les remboursements en conséquence.",
      keywords: ["taux d’intérêt", "coût emprunt", "charges financières", "rentabilité"]
    },
    {
      question: "Quels sont les différents types de crédits disponibles ?",
      reponse: "Les crédits peuvent être à court terme, moyen terme ou long terme, chacun adapté à des besoins spécifiques comme le financement de trésorerie, d’équipement ou d’investissement stratégique.",
      keywords: ["types de crédits", "court terme", "moyen terme", "long terme", "financement"]
    },
    {
      question: "Comment optimiser la gestion de ma trésorerie dans l’interface Banque ?",
      reponse: "Pour optimiser la trésorerie, surveillez régulièrement les flux entrants et sortants, planifiez les échéances de paiement, évitez les découverts et négociez des conditions de crédit avantageuses.",
      keywords: ["gestion trésorerie", "flux financiers", "planification", "découverts", "conditions crédit"]
    },
    {
      question: "Puis-je consulter un historique de mes opérations bancaires ?",
      reponse: "Oui, l’interface Banque propose un historique détaillé de toutes vos opérations : emprunts contractés, remboursements effectués, intérêts payés et autres mouvements financiers.",
      keywords: ["historique opérations", "emprunts", "remboursements", "intérêts", "mouvements financiers"]
    },
    {
      question: "Quels indicateurs financiers sont disponibles dans l’interface Banque ?",
      reponse: "Vous trouverez des indicateurs tels que le ratio d’endettement, le niveau de trésorerie, les charges financières, et la capacité de remboursement qui vous aident à évaluer la santé financière de votre entreprise.",
      keywords: ["indicateurs financiers", "ratio d’endettement", "trésorerie", "charges financières", "capacité remboursement"]
    },
    {
      question: "Comment la gestion bancaire impacte-t-elle les autres directions de l’entreprise ?",
      reponse: "La gestion bancaire influence la capacité d’investissement, la trésorerie disponible pour les opérations courantes, et donc directement la performance des directions Production, Achat, et Marketing.",
      keywords: ["gestion bancaire", "impact", "investissement", "trésorerie", "performance entreprise"]
    },
    {
      question: "Comment obtenir un nouveau prêt dans l’interface Banque ?",
      reponse: "Pour obtenir un nouveau prêt, vous devez sélectionner le montant souhaité, la durée, et le type de prêt, puis valider votre demande qui sera prise en compte dans le round en cours.",
      keywords: ["nouveau prêt", "demande prêt", "montant", "durée", "validation"]
    },
    {
      question: "Quels sont les risques associés à un emprunt important ?",
      reponse: "Un emprunt important augmente le niveau d’endettement et peut réduire la capacité de remboursement, impactant négativement le ratio d’endettement et la solvabilité de l’entreprise.",
      keywords: ["risques", "emprunt important", "endettement", "capacité remboursement", "solvabilité"]
    },
    {
      question: "Comment suivre mes échéances de remboursement ?",
      reponse: "L’interface Banque affiche un calendrier des échéances, vous permettant de visualiser les dates et montants des remboursements à venir afin d’anticiper votre trésorerie.",
      keywords: ["échéances", "remboursement", "calendrier", "suivi", "trésorerie"]
    },
    {
      question: "Puis-je rembourser un prêt par anticipation ?",
      reponse: "Selon les règles du business game, il est possible de rembourser un prêt par anticipation, ce qui peut réduire les intérêts, mais nécessite de vérifier les conditions spécifiques dans l’interface Banque.",
      keywords: ["remboursement anticipé", "prêt", "réduction intérêts", "conditions", "interface Banque"]
    },
    {
      question: "Quelle est la différence entre les lignes de crédit et les prêts classiques ?",
      reponse: "Les lignes de crédit offrent une réserve d’argent disponible à tout moment avec des intérêts calculés on le montant utilisé, tandis que les prêts classiques sont des montants fixes à rembourser selon un échéancier précis.",
      keywords: ["lignes de crédit", "prêts classiques", "réserve d’argent", "intérêts", "échéancier"]
    },
    {
      question: "Comment augmenter mon niveau de trésorerie dans l’interface Banque ?",
      reponse: "Vous pouvez augmenter votre trésorerie en optimisant vos ventes, en réduisant vos coûts, ou en obtenant un financement bancaire adapté via des prêts ou lignes de crédit.",
      keywords: ["trésorerie", "augmenter trésorerie", "financement", "prêts", "réduction coûts"]
    },
    {
      question: "Quels sont les critères pour choisir un type de prêt ?",
      reponse: "Le choix d’un prêt dépend du montant nécessaire, de la durée souhaitée, du taux d’intérêt, et de l’impact on le ratio d’endettement de l’entreprise.",
      keywords: ["critères prêt", "type de prêt", "montant", "durée", "taux intérêt"]
    },
    {
      question: "Puis-je consulter l’historique de mes opérations bancaires ?",
      reponse: "Oui, l’interface Banque offre un historique détaillé de toutes vos transactions, prêts, remboursements, et mouvements de trésorerie réalisés pendant les rounds précédents.",
      keywords: ["historique", "opérations bancaires", "transactions", "rondes", "mouvements trésorerie"]
    },
    {
      question: "Comment interpréter le ratio d’endettement affiché dans la Banque ?",
      reponse: "Le ratio d’endettement mesure la proportion de dettes par rapport aux capitaux propres. Un ratio élevé peut indiquer un risque financier accru pour l’entreprise.",
      keywords: ["ratio endettement", "interprétation", "dettes", "capitaux propres", "risque financier"]
    },
    {
      question: "Quels sont les effets d’un retard de paiement on la banque ?",
      reponse: "Un retard de paiement peut entraîner des pénalités financières, une augmentation des taux d’intérêt, et affecter la capacité de l’entreprise à obtenir de futurs financements.",
      keywords: ["retard paiement", "pénalités", "taux intérêt", "financement futur", "banque"]
    },
    {
      question: "Qu’est-ce que le Solde Intermédiaire de Gestion (SIG) ?",
      reponse: "Le SIG est un ensemble d’indicateurs financiers qui permettent d’analyser la performance et la rentabilité de l’entreprise à différents niveaux d’activité.",
      keywords: ["solde intermédiaire de gestion", "SIG", "indicateurs financiers", "performance", "rentabilité"]
    },
    {
      question: "Quels sont les principaux soldes intermédiaires utilisés ?",
      reponse: "Les principaux SIG comprennent la marge commerciale, la valeur ajoutée, l’excédent brut d’exploitation, le résultat d’exploitation, et le résultat courant avant impôt.",
      keywords: ["principaux soldes", "marge commerciale", "valeur ajoutée", "excédent brut d’exploitation", "résultat exploitation"]
    },
    {
      question: "Comment interpréter la marge commerciale ?",
      reponse: "La marge commerciale représente la différence entre le chiffre d’affaires et le coût d’achat des marchandises vendues. Elle mesure la capacité à générer du profit brut.",
      keywords: ["marge commerciale", "interprétation", "chiffre d’affaires", "COUT achat", "profit brut"]
    },
    {
      question: "Pourquoi le calcul du résultat d’exploitation est-il important ?",
      reponse: "Le résultat d’exploitation mesure la performance de l’activité principale, indépendamment des opérations financières ou exceptionnelles, et indique la rentabilité opérationnelle.",
      keywords: ["résultat exploitation", "importance", "performance", "rentabilité opérationnelle"]
    },
    {
      question: "Comment le SIG aide-t-il à la prise de décision ?",
      reponse: "Le SIG fournit des indicateurs clés qui facilitent l’analyse des coûts, marges et résultats, permettant ainsi d’optimiser la gestion financière et opérationnelle de l’entreprise.",
      keywords: ["prise de décision", "analyse COUTS", "marges", "gestion financière", "SIG"]
    },
    {
      question: "Le SIG est-il utile pour comparer plusieurs rounds de jeu ?",
      reponse: "Oui, le SIG permet de suivre l’évolution des performances financières au fil des rounds, aidant à identifier les tendances et les impacts des décisions prises.",
      keywords: ["comparaison rounds", "évolution performances", "tendances", "impacts décisions"]
    },
    {
      question: "Puis-je exporter les données du SIG pour analyse externe ?",
      reponse: "Selon l’interface, il peut être possible d’exporter les données financières pour une analyse plus approfondie via des outils externes comme Excel ou un logiciel comptable.",
      keywords: ["exporter données", "analyse externe", "Excel", "logiciel comptable", "SIG"]
    },
    {
      question: "Comment puis-je visualiser l'historique des opérations bancaires ?",
      answer: "Dans l’interface Banque, consultez la section Historique des transactions pour voir toutes les opérations passées classées par date.",
      keywords: ["Banque", "historique", "transactions", "opérations", "compte bancaire"]
    },
    {
      question: "Que signifie le ratio d’endettement et pourquoi est-il important ?",
      answer: "Le ratio d’endettement mesure la proportion des dettes par rapport aux capitaux propres. Il est crucial pour évaluer la solvabilité de l'entreprise et sa capacité à rembourser ses dettes.",
      keywords: ["Bilan", "ratio d’endettement", "solvabilité", "dettes", "capitaux propres"]
    },
    {
      question: "Quels sont les indicateurs clés (KPIs) disponibles dans le Dashboard ?",
      answer: "Le Dashboard présente des KPIs tels que le résultat net, cash-flow disponible, EBITDA, marges, et ratios financiers pour un suivi global de la performance.",
      keywords: ["Dashboard", "KPI", "indicateurs clés", "résultat net", "EBITDA"]
    },
    {
      question: "Comment puis-je saisir une écriture comptable ?",
      answer: "Dans la section Comptabilité, utilisez le formulaire de saisie pour enregistrer vos opérations en précisant la nature (achat, vente, banque, etc.) et les montants.",
      keywords: ["Comptabilité", "écriture comptable", "saisie", "journal", "opérations"]
    },
    {
      question: "À quoi sert le Solde Intermédiaire de Gestion (SIG) ?",
      answer: "Le SIG permet de décomposer le compte de résultat pour mieux comprendre la formation du résultat en distinguant activité opérationnelle, financière et exceptionnelle.",
      keywords: ["SIG", "Solde Intermédiaire de Gestion", "compte de résultat", "rentabilité", "analyse financière"]
    },
    {
      question: "Comment suivre les échéances de remboursement des emprunts ?",
      answer: "La section Banque affiche les échéances liées aux emprunts contractés, avec les montants à rembourser et les dates limites pour chaque tranche.",
      keywords: ["Banque", "emprunts", "échéances", "remboursement", "financement"]
    },
    {
      question: "Peut-on comparer les bilans entre plusieurs périodes ?",
      answer: "Oui, l’interface Bilan offre des outils de comparaison entre différentes dates pour analyser l’évolution financière de l’entreprise.",
      keywords: ["Bilan", "comparaison", "périodes", "analyse financière", "évolution"]
    },
    {
      question: "Comment filtrer les données affichées on le Dashboard ?",
      answer: "Utilisez le menu déroulant pour choisir la période, l’unité opérationnelle ou le type d’indicateur à afficher on les graphiques du Dashboard.",
      keywords: ["Dashboard", "filtre", "période", "indicateurs", "graphique"]
    },
    {
      question: "Quelles normes comptables sont suivies dans la section Comptabilité ?",
      answer: "La comptabilité respecte les normes comptables en vigueur dans votre pays, assurant la conformité et la fiabilité des données financières.",
      keywords: ["Comptabilité", "normes comptables", "conformité", "fiabilité", "rapports"]
    },
    {
      question: "Quels sont les principaux leviers de performance visibles dans le SIG ?",
      answer: "Le SIG met en lumière les marges, la valeur ajoutée, et l’excédent brut d’exploitation qui permettent d’identifier les sources de création de valeur.",
      keywords: ["SIG", "leviers de performance", "marge", "valeur ajoutée", "EBE"]
    }
];

export default faqBanque;
