import Decision from '../models/Decision.js';
import PlayerDecision from '../models/PlayerDecision.js';

// 1. Save global decision
export const saveDecision = async (req, res) => {
    try {
        const { selectedCertifications } = req.body;
        const userId = req.user.id; // From protect middleware

        // Save to specific Decision collection (existing logic)
        const newDecision = new Decision({
            department: 'Qualite',
            category: 'GlobalDecision',
            details: {
                selectedCertifications
            },
            status: 'CONFIRMED'
        });

        await newDecision.save();

        // 🎉 Unified HUB: Also update the PlayerDecision central strategy
        // We simulate a "budget" based on number of certifications for the summary panel
        const certBudget = (selectedCertifications?.length || 0) * 1000; 

        await PlayerDecision.findOneAndUpdate(
            { userId },
            { 
                $set: { 
                    "qualite.certificatesBudget": certBudget 
                } 
            },
            { upsert: true }
        );

        res.status(201).json({
            message: '✅ Global Quality decision saved and synced!',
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
        res.status(500).json({
            error: 'Error saving global decision',
            details: error.message
        });
    }
};

// 2. Get decisions
export const getDecisions = async (req, res) => {
    try {
        const decisions = await Decision.find({
            department: 'Qualite',
            category: 'GlobalDecision'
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
        res.status(500).json({ error: 'Error fetching data' });
    }
};
