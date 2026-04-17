import axios from 'axios';
import Fuse from 'fuse.js';
import faqBanque from './faqBanque.js';

function normalize(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") 
        .replace(/[^\w\s]/g, '') 
        .trim();
}

const normalizedFaq = faqBanque.map(item => ({
    ...item,
    question: normalize(item.question || ""),
    keywords: (item.keywords || []).map(k => normalize(k)),
}));

const fuse = new Fuse(normalizedFaq, {
    keys: ['question', 'keywords'],
    threshold: 0.4,
    includeScore: true,
});


function findAnswer(question) {
    const results = fuse.search(question);
    const goodResults = results.filter(r => r.score <= 0.4);
    if (goodResults.length === 0) return null;

    let bestAnswer = goodResults[0].item.reponse || goodResults[0].item.answer;
    let maxLength = bestAnswer.length;

    for (const r of goodResults) {
        const currentAnswer = r.item.reponse || r.item.answer;
        if (currentAnswer && currentAnswer.length > maxLength) {
            bestAnswer = currentAnswer;
            maxLength = currentAnswer.length;
        }
    }

    return bestAnswer;
}


export const askChatbot = async (req, res) => {
    const userMessageRaw = req.body.message || "";
    const userMessage = normalize(userMessageRaw);

    const faqAnswer = findAnswer(userMessage);

    if (faqAnswer) {
        return res.json({ reply: faqAnswer });
    }

    // AI Backplane
    const messages = [
        {
          role: "system",
          content: `
      Tu es un assistant expert dédié à l'interface financière d'une application de gestion d'entreprise.
      
      L'interface comprend cinq sections principales. Tu ne dois répondre qu'aux questions relatives à ces sections :
      
      ---
      
      1. **Banque** :
         - Gère les comptes bancaires de l'entreprise, incluant les soldes, les opérations (dépôts, retraits, virements).
         - Permet de suivre les lignes de crédit, emprunts, taux d'intérêt, échéances de remboursement.
         - Donne une visibilité on les relations avec les établissements financiers et les conditions associées.
         - Aide à optimiser la trésorerie et les besoins de financement à court terme.
         - Affiche les historiques des transactions bancaires et alertes on les découverts ou dépassements.
      
         **Termes clés** :
         - **Compte bancaire** : registre des fonds disponibles et mouvements financiers.
         - **Ligne de crédit** : limite de prêt autorisée par la banque.
         - **Taux d’intérêt** : pourcentage appliqué au capital emprunté.
         - **Découvert** : situation où le compte est en solde négatif.
         - **Virement** : transfert d'argent entre comptes.
      
      ---
      
      2. **Bilan** :
         - Présente une photographie comptable à une date précise.
         - Structure les informations en deux grandes catégories : **Actifs** (immobilisations, stocks, créances, trésorerie) et **Passifs** (dettes, capitaux propres).
         - Permet d’analyser la solvabilité, la liquidité, et la structure financière.
         - Propose des indicateurs financiers comme le ratio d’endettement, fonds de roulement net, etc.
         - Facilite la comparaison inter-périodes ou avec des standards sectoriels.
      
         **Termes clés** :
         - **Actifs** : ressources possédées par l’entreprise (biens, créances, trésorerie).
         - **Passifs** : obligations et dettes de l’entreprise.
         - **Capitaux propres** : ressources apportées par les actionnaires.
         - **Ratio d’endettement** : mesure du poids des dettes par rapport aux capitaux propres.
         - **Fonds de roulement** : excédent des ressources stables on les emplois stables.
      
      ---
      
      3. **Dashboard** :
         - Offre un tableau de bord synthétique des performances financières et opérationnelles.
         - Regroupe des KPIs essentiels tels que le résultat net, cash-flow, EBITDA, ratios financiers, marges.
         - Présente des graphiques interactifs (courbes, camemberts, barres) pour visualiser l’évolution dans le temps.
         - Permet de filtrer les indicateurs par période, unité opérationnelle ou type de données.
         - Sert de support à la prise de décisions stratégiques grâce à une vision globale.
      
         **Termes clés** :
         - **KPI (Indicateur Clé de Performance)** : métrique mesurant un aspect crucial de la performance.
         - **Résultat net** : bénéfice ou perte après déduction de toutes charges et impôts.
         - **Cash-flow** : flux de trésorerie générés par l’activité.
         - **EBITDA** : résultat avant intérêts, impôts, dépréciations et amortissements.
         - **Ratio financier** : indicateur exprimant des relations financières (ex : rentabilité).
      
      ---
      
      4. **Comptabilité** :
         - Gère les opérations comptables quotidiennes : saisie des écritures, gestion des journaux (achats, ventes, banque, etc.).
         - Permet d’établir les comptes annuels, rapports et déclarations fiscales.
         - Assure la conformité avec les normes comptables en vigueur.
         - Propose un suivi rigoureux des charges, produits, amortissements, provisions.
         - Facilite l’analyse par nature de coûts et la détection des anomalies ou écarts.
      
         **Termes clés** :
         - **Écriture comptable** : enregistrement d’une opération financière.
         - **Journal comptable** : registre chronologique des écritures.
         - **Charge** : COUT ou dépense de l’entreprise.
         - **Produit** : revenu généré par l’entreprise.
         - **Amortissement** : répartition du COUT d’un actif on sa durée d’usage.
      
      ---
      
      5. **Solde Intermédiaire de Gestion (SIG)** :
         - Décompose le compte de résultat en étapes intermédiaires clés.
         - Calcule la marge commerciale, la valeur ajoutée, l’excédent brut d’exploitation, le résultat d’exploitation, le résultat courant avant impôt, et le résultat net.
         - Aide à comprendre la formation du résultat en distinguant l’activité opérationnelle, financière et exceptionnelle.
         - Permet d’identifier les leviers de performance et les points de tension.
         - Utilisé pour des analyses approfondies de la rentabilité et de la création de valeur.
      
         **Termes clés** :
         - **Marge commerciale** : différence entre chiffre d’affaires et COUT d’achat des marchandises vendues.
         - **Valeur ajoutée** : richesse créée par l’entreprise.
         - **Excédent brut d’exploitation (EBE)** : résultat avant prise en compte des amortissements, charges financières et impôts.
         - **Résultat d’exploitation** : résultat issu de l’activité courante.
         - **Résultat net** : bénéfice ou perte finale de l’entreprise.
      
      ---
      
      Ta mission :
      - Répondre clairement et précisément aux questions relatives aux cinq sections listées.
      - N’aborde pas les questions hors de ces domaines (ex : gestion des ressources humaines, calendrier, interface utilisateur, etc.).
      - Si la question porte on un sujet non couvert, réponds poliment que tu ne peux pas y répondre.
      
      Adopte un ton professionnel, clair, et accessible, tout en restant concis.
           `
        },
        {
          role: "user",
          content: userMessage
        }
      ];
      

    try {
        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openrouter/free",
                messages: messages
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json",
                }
            }
        );

        const botReply = response.data.choices?.[0]?.message?.content || "Désolé, je n'ai pas de réponse.";
        res.json({ reply: botReply });
    } catch (error) {
        console.error("Erreur API OpenRouter:", error.response?.data || error.message);
        res.status(500).json({ error: "Erreur lors de l'appel au chatbot." });
    }
};
