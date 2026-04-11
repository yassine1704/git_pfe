import Decision from '../models/Decision.js';

// ============================================
// Controller for Assurance et Logiciels
// ============================================

// 1. Add new choice
export const createAssurance = async (req, res) => {
    try {
        const { type, items, totalCost } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({
                error: 'Please select at least one item'
            });
        }

        const newEntry = new Decision({
            department: 'Achat',
            category: 'Assurance',
            details: {
                type,
                items,
                totalCost
            },
            status: 'PENDING'
        });

        await newEntry.save();

        res.status(201).json({
            message: 'Choices registered successfully!',
            data: {
                _id: newEntry._id,
                ...newEntry.details,
                department: newEntry.department,
                category: newEntry.category,
                status: newEntry.status,
                createdAt: newEntry.createdAt
            }
        });

    } catch (error) {
        console.error('Error creating assurance entry:', error);
        res.status(500).json({
            error: 'Error saving data',
            details: error.message
        });
    }
};

// 2. Get all choices
export const getAllAssurances = async (req, res) => {
    try {
        const entries = await Decision.find({ 
            department: 'Achat', 
            category: 'Assurance' 
        }).sort({ createdAt: -1 });

        const normalizedEntries = entries.map(e => ({
            _id: e._id,
            ...e.details,
            department: e.department,
            category: e.category,
            status: e.status,
            createdAt: e.createdAt
        }));


        res.status(200).json({
            count: normalizedEntries.length,
            data: normalizedEntries
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error fetching data'
        });
    }
};

// 3. Get Catalogue Assurances
export const getCatalogueAssurances = async (req, res) => {
    try {
        const entries = await Decision.find({ 
            department: 'Achat', 
            category: 'CatalogueAssurance' 
        });

        const normalizedEntries = entries.map(e => ({
            _id: e._id,
            ...e.details
        }));

        res.status(200).json(normalizedEntries);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching assurances catalogue' });
    }
};

// 4. Get Catalogue Logiciels
export const getCatalogueLogiciels = async (req, res) => {
    try {
        const entries = await Decision.find({ 
            department: 'Achat', 
            category: 'CatalogueLogiciel' 
        });

        const normalizedEntries = entries.map(e => ({
            _id: e._id,
            ...e.details
        }));

        res.status(200).json(normalizedEntries);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching logiciels catalogue' });
    }
};
