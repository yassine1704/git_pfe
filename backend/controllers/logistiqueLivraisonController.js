import Decision from '../models/Decision.js';

export const addLivraison = async (req, res) => {
    try {
        const { deliveryMode, zone, selectedTrucks, nbCamion, capaciteAllouee, logiciel, energyType } = req.body;

        if (!deliveryMode || !zone || !nbCamion || !capaciteAllouee || !logiciel || !energyType) {
            return res.status(400).json({ error: 'الرجاء إكمال جميع البيانات' });
        }

        const newLivraison = new Decision({
            department: 'Logistique',
            category: 'DeliveryConfig',
            details: {
                deliveryMode,
                zone,
                selectedTrucks,
                nbCamion,
                capaciteAllouee,
                logiciel,
                energyType
            },
            status: 'CONFIRMED'
        });

        await newLivraison.save();

        res.status(201).json({
            message: '✅ Configuration de livraison enregistrée!',
            data: {
                _id: newLivraison._id,
                ...newLivraison.details,
                department: newLivraison.department,
                category: newLivraison.category,
                status: newLivraison.status,
                createdAt: newLivraison.createdAt
            }
        });
    } catch (error) {
        console.error('Error adding delivery config:', error);
        res.status(500).json({
            error: 'Erreur lors de l\'enregistrement',
            details: error.message
        });
    }
};

export const getAllLivraisons = async (req, res) => {
    try {
        const livraisons = await Decision.find({ 
            department: 'Logistique', 
            category: 'DeliveryConfig' 
        }).sort({ createdAt: -1 });
        const normalizedLivraisons = livraisons.map(l => ({
            _id: l._id,
            ...l.details,
            department: l.department,
            category: l.category,
            status: l.status,
            createdAt: l.createdAt
        }));
        res.status(200).json(normalizedLivraisons);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération' });
    }
};
