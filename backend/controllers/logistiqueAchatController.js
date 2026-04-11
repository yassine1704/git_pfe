import Decision from '../models/Decision.js';

// 1. Enregistrer un achat de camion
export const addAchat = async (req, res) => {
    try {
        const { truckName, price, transporteur, energie, maintenance, capacite, quantity } = req.body;

        if (!truckName || !price || !transporteur || !energie || !maintenance || !capacite || !quantity) {
            return res.status(400).json({ error: 'الرجاء إكمال جميع البيانات' });
        }

        const newAchat = new Decision({
            department: 'Logistique',
            category: 'TruckPurchase',
            userId: req.user._id,
            details: {
                truckName,
                price,
                transporteur,
                energie,
                maintenance,
                capacite,
                quantity
            },
            status: 'CONFIRMED'
        });

        await newAchat.save();

        res.status(201).json({
            message: '✅ Achat de camion enregistré!',
            data: {
                _id: newAchat._id,
                ...newAchat.details,
                department: newAchat.department,
                category: newAchat.category,
                status: newAchat.status,
                createdAt: newAchat.createdAt
            }
        });
    } catch (error) {
        console.error('Error adding truck purchase:', error);
        res.status(500).json({
            error: 'Erreur lors de l\'enregistrement',
            details: error.message
        });
    }
};

// 2. Récupérer tous les achats
export const getAllAchats = async (req, res) => {
    try {
        const achats = await Decision.find({ 
            department: 'Logistique', 
            category: 'TruckPurchase',
            userId: req.user._id
        }).sort({ createdAt: -1 });
        const normalizedAchats = achats.map(a => ({
            _id: a._id,
            ...a.details,
            department: a.department,
            category: a.category,
            status: a.status,
            createdAt: a.createdAt
        }));
        res.status(200).json(normalizedAchats);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération' });
    }
};
