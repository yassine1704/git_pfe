import axios from 'axios';
import Fuse from 'fuse.js';
import faqBourse from './faqBourse.js';

const aiCache = new Map();

function normalize(text) {
    if (!text) return "";
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s]/g, '')
        .trim();
}

const normalizedFaq = faqBourse.map(item => ({
    ...item,
    question: normalize(item.question),
    keywords: Array.isArray(item.keywords) ? item.keywords.map(k => normalize(k)) : [],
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

    let bestAnswer = null;
    let maxLength = 0;

    for (const r of goodResults) {
        const answer = r.item.reponse;
        if (answer && answer.length > maxLength) {
            bestAnswer = answer;
            maxLength = answer.length;
        }
    }

    return bestAnswer || null;
}

export const askBourseChatbot = async (req, res) => {
    try {
        const userMessageRaw = req.body.message || "";
        const userMessage = normalize(userMessageRaw);

        if (aiCache.has(userMessage)) {
            return res.json({ reply: aiCache.get(userMessage) });
        }

        const faqAnswer = findAnswer(userMessage);

        if (faqAnswer) {
            return res.json({ reply: faqAnswer });
        }

        // Sinon appel au chatbot AI
        const messages = [
            {
                role: "system",
                content: `
                Tu es un assistant expert de l'interface "Marché Boursier" d'une application de business game.
                L'interface est composée de quatre sections principales :
                1. Vue du Marché Boursier (Entreprises, Fournisseurs, Startups)
                2. Graphique Financier (Evolution sur 12 mois)
                3. Cartes de Décision d'Investissement (Achat/Vente/Dividendes)
                4. Propositions Spéciales
                Ta mission est de répondre précisément aux questions sur ces composants.
                `
            },
            {
                role: "user",
                content: userMessageRaw
            }
        ];

        if (!process.env.OPENROUTER_API_KEY) {
            return res.json({ reply: "Désolé, la connexion IA n'est pas configurée, mais je reste à votre disposition pour les questions fréquentes." });
        }

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "mistralai/mistral-7b-instruct-v0.3",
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
        aiCache.set(userMessage, botReply);
        res.json({ reply: botReply });
    } catch (error) {
        console.error("Erreur Bourse Chatbot:", error.response?.data || error.message);
        res.status(500).json({ error: "Erreur lors de l'appel au chatbot." });
    }
};
