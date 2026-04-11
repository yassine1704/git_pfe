import Decision from '../models/Decision.js';

// 1. Add improvement
export const addAmelioration = async (req, res) => {
    try {
        const { tab, investissement } = req.body;

        if (!tab || !investissement) {
            return res.status(400).json({ error: 'Please complete all fields' });
        }

        const newAmelioration = new Decision({
            department: 'Qualite',
            category: 'Amelioration',
            details: {
                tab,
                investissement
            },
            status: 'PENDING'
        });

        await newAmelioration.save();

        res.status(201).json({
            message: '✅ Improvement saved!',
            data: {
                _id: newAmelioration._id,
                ...newAmelioration.details,
                department: newAmelioration.department,
                category: newAmelioration.category,
                status: newAmelioration.status,
                createdAt: newAmelioration.createdAt
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error saving data',
            details: error.message
        });
    }
};

// 2. Get all improvements
export const getAllAmeliorations = async (req, res) => {
    try {
        const ameliorations = await Decision.find({ 
            department: 'Qualite', 
            category: 'Amelioration' 
        }).sort({ createdAt: -1 });

        const normalizedAmeliorations = ameliorations.map(a => ({
            _id: a._id,
            ...a.details,
            department: a.department,
            category: a.category,
            status: a.status,
            createdAt: a.createdAt
        }));

        res.status(200).json(normalizedAmeliorations);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching data' });
    }
};
