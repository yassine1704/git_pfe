import Decision from '../models/Decision.js';

// ============================================
// Controller for Recrutement
// ============================================

// 1. Add new need
export const createBesoin = async (req, res) => {
    try {
        const { effectif, qualification, formation, departement } = req.body;

        if (!effectif || !qualification || !formation) {
            return res.status(400).json({
                error: 'Please complete all fields'
            });
        }

        const newBesoin = new Decision({
            department: departement || 'RH',
            category: 'Recrutement',
            details: {
                effectif,
                qualification,
                formation
            },
            status: 'PENDING'
        });

        await newBesoin.save();

        res.status(201).json({
            message: 'Need registered successfully!',
            data: {
                _id: newBesoin._id,
                ...newBesoin.details,
                department: newBesoin.department,
                category: newBesoin.category,
                status: newBesoin.status,
                createdAt: newBesoin.createdAt
            }
        });

    } catch (error) {
        console.error('Error creating recrutement besoin:', error);
        res.status(500).json({
            error: 'Error saving data',
            details: error.message
        });
    }
};

// 2. Get all needs
export const getAllBesoins = async (req, res) => {
    try {
        const besoins = await Decision.find({ 
            category: 'Recrutement' 
        }).sort({ createdAt: -1 });
        
        const normalizedBesoins = besoins.map(b => ({
            _id: b._id,
            ...b.details,
            department: b.department,
            category: b.category,
            status: b.status,
            createdAt: b.createdAt
        }));

        res.status(200).json({
            count: normalizedBesoins.length,
            data: normalizedBesoins
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error fetching data'
        });
    }
};
