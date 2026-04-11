import Decision from '../models/Decision.js';

// 1. Récupérer tous les camions disponibles
export const getAllCamions = async (req, res) => {
    console.log(">>> [API] GET /api/logistique-camion/all - Request received");
    try {
        const camions = await Decision.find({ 
            department: 'Logistique', 
            category: 'TruckResource' 
        }).sort({ createdAt: 1 }).lean();

        // Normalize data for frontend
        const normalizedCamions = camions.map(c => ({
            _id: c._id,
            name: c.details.name,
            price: c.details.price,
            transporteur: c.details.transporteur,
            energie: c.details.energie || c.details.energy,
            maintenance: c.details.maintenance,
            capacite: c.details.capacite,
            department: c.department,
            category: c.category,
            status: c.status
        }));

        res.status(200).json(normalizedCamions);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des camions' });
    }
};

// 2. Seeding script - Insérer 12 camions Tunisiens
export const seedCamions = async (req, res) => {
    try {
        // Nettoyer la collection avant de seed
        await Decision.deleteMany({ 
            department: 'Logistique', 
            category: 'TruckResource' 
        });

        const tunisianTrucks = [
            { name: 'Camion 1', price: 20000, transporteur: 'Ahmed Trabelsi', energie: 'electrique', maintenance: 10, capacite: '50%' },
            { name: 'Camion 2', price: 25000, transporteur: 'Yassine Ben Salem', energie: 'hybride', maintenance: 15, capacite: '60%' },
            { name: 'Camion 3', price: 18000, transporteur: 'Mohamed Ghariani', energie: 'carburant', maintenance: 20, capacite: '45%' },
            { name: 'Camion 4', price: 30000, transporteur: 'Feryel Saidi', energie: 'electrique', maintenance: 8, capacite: '70%' },
            { name: 'Camion 5', price: 22000, transporteur: 'Sami Khelifi', energie: 'hybride', maintenance: 12, capacite: '55%' },
            { name: 'Camion 6', price: 27000, transporteur: 'Olfa Mansour', energie: 'carburant', maintenance: 18, capacite: '65%' },
            { name: 'Camion 7', price: 19500, transporteur: 'Hamza Brahim', energie: 'electrique', maintenance: 11, capacite: '52%' },
            { name: 'Camion 8', price: 32000, transporteur: 'Riadh Jlassi', energie: 'hybride', maintenance: 14, capacite: '75%' },
            { name: 'Camion 9', price: 21000, transporteur: 'Ameni Dridi', energie: 'carburant', maintenance: 16, capacite: '58%' },
            { name: 'Camion 10', price: 28500, transporteur: 'Wajdi Bouaziz', energie: 'electrique', maintenance: 9, capacite: '68%' },
            { name: 'Camion 11', price: 23000, transporteur: 'Zied Ayari', energie: 'hybride', maintenance: 13, capacite: '62%' },
            { name: 'Camion 12', price: 26000, transporteur: 'Ines Ghrab', energie: 'carburant', maintenance: 17, capacite: '64%' }
        ];

        const trucksToInsert = tunisianTrucks.map(truck => ({
            department: 'Logistique',
            category: 'TruckResource',
            details: truck,
            status: 'CONFIRMED'
        }));

        await Decision.insertMany(trucksToInsert);

        res.status(201).json({
            message: '✅ 12 Camions Tunisiens insérés avec succès!',
            count: tunisianTrucks.length
        });
    } catch (error) {
        console.error('Error seeding trucks:', error);
        res.status(500).json({ error: 'Erreur lors du seeding', details: error.message });
    }
};
