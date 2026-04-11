import Decision from '../models/Decision.js';
import PlayerDecision from '../models/PlayerDecision.js';

// 1. Ajouter une décision d'infrastructure
export const addInfrastructureDecision = async (req, res) => {
    try {
        const { category, type, range, superficie } = req.body;
        const userId = req.user.id;

        if (!category || !type || !range || superficie === undefined) {
            return res.status(400).json({ error: 'الرجاء إكمال جميع البيانات' });
        }

        const newDecision = new Decision({
            department: 'Logistique',
            category: 'Infrastructure',
            details: {
                category,
                type,
                range,
                superficie
            }
        });

        await newDecision.save();

        // 🎉 Unified HUB: Update central strategy based on category
        let updateField = "";
        if (category === 'Entrepôts') updateField = "logistique.espaceStockage";
        else if (category === 'Ateliers') updateField = "logistique.espaceUsine";
        else if (category === 'Administratif') updateField = "logistique.espaceAdministration";

        if (updateField) {
            await PlayerDecision.findOneAndUpdate(
                { userId },
                { $set: { [updateField]: superficie } },
                { upsert: true }
            );
        }

        res.status(201).json({
            message: '✅ Décision infrastructure enregistrée et synchronisée!',
            data: {
                _id: newDecision._id,
                ...newDecision.details,
                department: newDecision.department,
                category: newDecision.category,
                status: newDecision.status,
                createdAt: newDecision.createdAt
            }
        });
    } catch (error) {
        console.error('Error adding infra decision:', error);
        res.status(500).json({
            error: 'Erreur lors de l\'enregistrement',
            details: error.message
        });
    }
};

// 2. Récupérer toutes les décisions
export const getAllDecisions = async (req, res) => {
    try {
        const decisions = await Decision.find({ 
            department: 'Logistique', 
            category: 'Infrastructure' 
        }).sort({ createdAt: -1 });
        const normalizedDecisions = decisions.map(d => ({
            _id: d._id,
            ...d.details,
            department: d.department,
            category: d.category,
            status: d.status,
            createdAt: d.createdAt
        }));
        res.status(200).json(normalizedDecisions);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération' });
    }
};

// 3. Récupérer le catalogue dynamique des Infrastructures
export const getCatalogueInfrastructures = async (req, res) => {
    try {
        const infrastructures = await Decision.find({ 
            department: 'Logistique', 
            category: 'CatalogueInfrastructure' 
        });

        const normalizedInfra = infrastructures.map(d => ({
            _id: d._id,
            ...d.details
        }));

        res.status(200).json(normalizedInfra);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération du catalogue' });
    }
};
