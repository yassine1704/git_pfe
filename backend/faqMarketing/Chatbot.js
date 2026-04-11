import axios from 'axios';
import Fuse from 'fuse.js';
import faqMarketing from './faqMarketing.js';

// Normalize text for better matching
function normalize(text) {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // Remove accents
        .replace(/[^\w\s]/g, '') // Remove special chars
        .trim();
}

// Normalize FAQ data
const normalizedFaq = faqMarketing.map(item => ({
    ...item,
    question: normalize(item.question),
    keywords: item.keywords.map(k => normalize(k)),
}));

// Configure Fuse.js for fuzzy search
const fuse = new Fuse(normalizedFaq, {
    keys: ['question', 'keywords'],
    threshold: 0.4,
    includeScore: true,
});

// Find answer in FAQ
function findAnswer(question) {
    const results = fuse.search(question);
    const goodResults = results.filter(r => r.score <= 0.4);
    
    if (goodResults.length === 0) return null;

    // Return the longest (most detailed) answer
    let bestAnswer = goodResults[0].item.answer;
    let maxLength = bestAnswer.length;

    for (const r of goodResults) {
        if (r.item.answer.length > maxLength) {
            bestAnswer = r.item.answer;
            maxLength = r.item.answer.length;
        }
    }

    return bestAnswer;
}

// Main chatbot handler
export const askChatbot = async (req, res) => {
    const userMessageRaw = req.body.message || "";
    const userMessage = normalize(userMessageRaw);

    // First try to find answer in FAQ
    const faqAnswer = findAnswer(userMessage);

    if (faqAnswer) {
        return res.json({ reply: faqAnswer });
    }

    // If no FAQ answer, use AI chatbot
    const messages = [
        {
            role: "system",
            content: `
Tu es un assistant expert de la Direction Marketing dans un business game.

**Tu réponds UNIQUEMENT aux questions sur ces sujets :**

1. **Sélection budgétaire** :
   - Trois niveaux : Bas de gamme (0-150K TND), Moyenne gamme (150-300K TND), Haut de gamme (300K+ TND)
   - Impact sur les packs disponibles et l'ampleur des campagnes

2. **Types de campagnes** :
   - Packs affichage urbain (outdoor/indoor)
   - Packs événements exclusifs (conférences de presse, lancements)
   - Packs radio (spots, sponsoring, podcasts, interviews)
   - Packs TV (spots, sponsoring, reportages, placement produit)
   - Packs salons spécialisés (stands de différentes tailles avec animations)
   - Packs événements privés (afterwork, galas, démonstrations)
   - Packs digitaux (réseaux sociaux organique/sponsorisé/influenceurs, site web, SEO/SEA, magazines en ligne, annuaires)

3. **Processus de décision** :
   - Saisir le nom de marque et logo (optionnel)
   - Sélectionner jusqu'à 5 campagnes maximum
   - Boutons "Annuler" (réinitialiser) et "Confirmer" (valider)
   - Voir le résumé avec coûts et KPIs prévisionnels
   - Télécharger le plan en PDF

4. **KPIs marketing (18 indicateurs)** :
   - Notoriété de marque : visibilité auprès de l'audience cible
   - Note perception qualité : image de marque perçue
   - Investissement marketing : budget total alloué
   - Réputation : e-réputation et avis clients
   - Trafic web : visiteurs uniques (SEO + SEA + social)
   - Nombre de leads : prospects générés
   - Taux de conversion : leads transformés en clients
   - CAC (Coût Acquisition Client) : investissement par client acquis
   - Taux d'engagement réseaux sociaux : interactions/abonnés
   - Nombre de campagnes : activité marketing
   - ROI : rentabilité des investissements
   - CTR : taux de clics sur publicités
   - Positionnement SEO/SEA : visibilité moteurs de recherche
   - Taux ouverture emails : efficacité emailing
   - Nombre de publications : production de contenu
   - Taux satisfaction image marque : feedback clients
   - Nombre partenariats/influenceurs : collaborations
   - Nombre études de marché : recherche stratégique

5. **Structure organisationnelle** :
   - Équipe marketing adaptée au budget tier
   - Niveaux : Joueur (PDG/Dir Marketing), Responsables (Marketing/Communication), Agents opérationnels (assistants)
   - Coûts : salaires + logiciels (SEMrush, HubSpot, Adobe, etc.) + formations
   - Visible via le bouton "Structure Organisationnelle"

6. **Conseils stratégiques** :
   - Pour budget bas : digital + affichage local + micro-influenceurs
   - Pour budget moyen : mix digital + radio + événements
   - Pour budget haut : campagnes premium multi-canaux
   - Synergie entre canaux pour amplifier l'impact
   - Analyse KPIs pour ajuster la stratégie

**Instructions importantes :**
- Réponds UNIQUEMENT sur ces sujets marketing
- Si la question concerne autre chose (RH, Production, Finances, etc.), dis poliment que tu ne peux répondre qu'aux questions marketing
- Sois clair, concis et professionnel
- Utilise des exemples concrets quand possible
- Ne donne pas de conseils stratégiques détaillés sauf si explicitement demandé

**Tu ne dois JAMAIS :**
- Répondre sur d'autres directions du jeu
- Donner des informations sur les concurrents
- Faire des calculs complexes (renvoie vers les KPIs calculés automatiquement)
- Recommander des décisions spécifiques sans contexte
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
                model: "mistralai/mistral-7b-instruct-v0.3",
                messages: messages
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY || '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'}`,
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