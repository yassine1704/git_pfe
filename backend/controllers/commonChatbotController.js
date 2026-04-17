import axios from 'axios';
import Fuse from 'fuse.js';

import faqBanque from '../faqBanque/faqBanque.js';
import faqMarketing from '../faqMarketing/faqMarketing.js';

let faqs = { 
    finance: faqBanque || [], 
    marketing: faqMarketing || [], 
    commercial: [],
    bourse: [] 
};

// Helper to normalize strings for search
const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w\s]/g, '').trim();

// Try loading faqBourse dynamically if it exists (for safety)
try {
    import('../faqBourse/faqBourse.js').then(m => faqs.bourse = m.default).catch(() => {});
} catch (e) {}

const getGenericFallbackResponses = (module, message) => {
    const msg = normalize(message);
    if (msg.includes('bonjour') || msg.includes('salut') || msg === 'hi' || msg === 'hello') {
        return `Bonjour ! Je suis l'expert de ce module (${module}). Comment puis-je vous aider aujourd'hui ? Posez-moi une question sur vos indicateurs ou décisions.`;
    }
    if (msg.includes('aide') || msg.includes('help')) {
        return `Je suis là pour vous accompagner dans le module: ${module}. Bien que je sois actuellement en "mode hors-ligne" (sans clé API), je dispose de plusieurs manuels pré-programmés. Que cherchez-vous ?`;
    }
    if (msg.includes('merci') || msg.includes('thanks')) {
        return `Avec plaisir ! N'hésitez pas.`;
    }
    
    // Module specific default hints (arrays to randomize)
    const hints = {
        rh: [
            "Pensez à ajuster votre force de vente au volume de production. Embaucher trop coûte cher, recruter peu réduit vos ventes.",
            "La formation de vos employés peut grandement améliorer la qualité de votre production à long terme.",
            "Vérifiez le climat social. Des salariés sous-payés auront un rendement très faible."
        ],
        production: [
            "Optimisez votre temps machine et vos matières premières. Attention aux goulots d'étranglement !",
            "Si vos machines tournent à vide, vous perdez énormément d'argent en frais fixes.",
            "Vérifiez régulièrement l'état d'entretien de vos équipements pour éviter les pannes inattendues."
        ],
        logistique: [
            "Gérez votre flotte avec prudence. Achetez des camions en fonction des distances de vos livraisons prévues.",
            "N'oubliez pas les coûts de maintenance des vieux camions. Il est parfois plus rentable d'en acheter des neufs.",
            "Équilibrez vos tournées de livraison pour éviter les camions à moitié vides."
        ],
        achat: [
            "Sélectionnez vos fournisseurs non seulement sur le prix, mais aussi sur les délais et la qualité.",
            "Acheter en grande quantité permet d'obtenir des remises, mais fait exploser les coûts de stockage.",
            "Surveillez les indices de qualité des matières premières, cela impactera le produit final."
        ],
        qualite: [
            "Investir dans la qualité augmente la satisfaction client et peut justifier une hausse de vos prix.",
            "Les normes ISO ont un coût initial important, mais sont souvent exigées pour certains marchés (B2B, haut de gamme).",
            "Écoutez vos réclamations clients, c'est votre meilleur indicateur de performance Qualité."
        ],
        marketing: [
            "Les campagnes publicitaires TV coûtent cher mais touchent un public très large, idéal pour le marché global.",
            "Ajustez vos prix en fonction de l'intensité concurrentielle sur chaque gamme."
        ],
        commercial: [
            "Motivez votre force de vente avec des commissions équilibrées pour booster les résultats.",
            "Surveillez vos objectifs de vente par commercial pour éviter la surcharge ou le sous-emploi.",
            "Un bon budget de fidélisation coûte moins cher que l'acquisition de nouveaux clients."
        ],
        finance: [
            "Ne vous endettez que pour financer des investissements productifs, pas pour éponger vos pertes.",
            "Gardez un œil sur votre trésorerie à court terme pour éviter le découvert bancaire coûteux."
        ]
    };
    
    if (hints[module]) {
        const randomIndex = Math.floor(Math.random() * hints[module].length);
        return hints[module][randomIndex];
    }
    return null;
};

const getSystemPrompt = (module) => {
    const defaultPrompt = `Tu es un assistant expert pour un simulateur de gestion d'entreprise. Tu aides les utilisateurs à prendre des décisions stratégiques.`;
    const prompts = {
        finance: `Tu es un assistant expert en Finance et Comptabilité. Réponds aux questions sur le Bilan, le Compte de Résultat, la Trésorerie et les Emprunts.`,
        marketing: `Tu es un assistant expert en Marketing et Communication. Aide l'utilisateur à choisir ses campagnes, son budget et à comprendre ses KPIs de notoriété.`,
        commercial: `Tu es un assistant expert en Direction Commerciale et Force de Vente. Aide l'utilisateur à gérer ses commerciaux, fixer des objectifs de vente et optimiser sa stratégie commerciale.`,
        rh: `Tu es un expert en Ressources Humaines. Conseille l'utilisateur sur le recrutement, la formation, le climat social et la politique salariale.`,
        rd: `Tu es un expert en Recherche et Développement. Aide à choisir les technologies, les fonctionnalités et à gérer les budgets d'innovation.`,
        logistique: `Tu es un expert en Logistique et Supply Chain. Aide à gérer la flotte de camions, les infrastructures et les livraisons.`,
        production: `Tu es un expert en Production. Aide à optimiser les capacités machines, les ateliers et les rendements.`,
        achat: `Tu es un expert en Achats. Aide à sélectionner les fournisseurs et à gérer les stocks de matières premières.`,
        qualite: `Tu es un expert en Qualité. Guide l'utilisateur sur les certifications ISO et l'optimisation des processus.`,
    };
    return prompts[module] || defaultPrompt;
};

export const askCommonChatbot = async (req, res) => {
    try {
        const { message, module = 'finance' } = req.body;
        const normalizedMessage = normalize(message || "");

        // 1. Give basic greeting responses manually for all modules
        const genericFallback = getGenericFallbackResponses(module, message);
        if (genericFallback && (normalizedMessage.length < 20 || genericFallback.includes("Bonjour") || genericFallback.includes("plaisir"))) {
             return res.json({ reply: genericFallback });
        }

        // 2. Try FAQ logic if available for this module
        const moduleFaq = faqs[module] || [];
        if (moduleFaq.length > 0) {
            const fuse = new Fuse(moduleFaq.map(item => ({
                ...item,
                question: normalize(item.question || ""),
                keywords: (item.keywords || []).map(k => normalize(k)),
            })), {
                keys: ['question', 'keywords'],
                threshold: 0.4,
                includeScore: true,
            });

            const results = fuse.search(normalizedMessage);
            const goodResults = results.filter(r => r.score <= 0.4);
            if (goodResults.length > 0) {
                let bestAnswer = goodResults[0].item.reponse || goodResults[0].item.answer;
                return res.json({ reply: bestAnswer });
            }
        }
        
        // 3. If there is a generic hint for this module, give it instead of failing instantly when no API key
        if(genericFallback && !process.env.OPENROUTER_API_KEY) {
            return res.json({ reply: "*(Mode hors-ligne)* Je n'ai pas la réponse précise à cette question. En attendant, voici un conseil général pour ce module : " + genericFallback });
        }

        // 4. Fallback to API if we have the key
        if (!process.env.OPENROUTER_API_KEY) {
            return res.json({ reply: "Je suis désolé, pour des questions plus complexes, mon intelligence supérieure est actuellement en maintenance (clé API manquante). Puis-je vous aider sur un autre sujet plus simple ?" });
        }

        const systemPrompt = getSystemPrompt(module);
        
        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openrouter/free",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: message }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json",
                }
            }
        );

        const botReply = response.data.choices?.[0]?.message?.content || "Désolé, je n'ai pas pu générer de réponse.";
        res.json({ reply: botReply });
    } catch (error) {
        console.error("Common Chatbot Error:", error.message);
        res.status(500).json({ 
            success: false,
            error: "Erreur service chatbot.",
            details: error.message 
        });
    }
};
