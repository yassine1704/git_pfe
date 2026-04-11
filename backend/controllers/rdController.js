import RDDecision from '../models/RDDecision.js';
import RDRecruitment from '../models/RDRecruitment.js';
import Partnership from '../models/Partnership.js';
import PlayerDecision from '../models/PlayerDecision.js';
import Decision from '../models/Decision.js';

// ============================================
// R&D Decisions
// ============================================

export const getRDDecisions = async (req, res) => {
    try {
        const userId = req.user.id;
        const decisions = await RDDecision.find({ userId });
        res.json({ success: true, data: decisions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const saveRDDecision = async (req, res) => {
    try {
        const userId = req.user.id;
        const { quarter, tab, investment, selections, partnershipType } = req.body;

        // 1. Save to RDDecision collection
        const rdDecision = await RDDecision.findOneAndUpdate(
            { userId, quarter, tab },
            { userId, quarter, tab, investment, selections, partnershipType },
            { new: true, upsert: true }
        );

        // 2. Update PlayerDecision.rd
        await PlayerDecision.findOneAndUpdate(
            { userId },
            {
                $set: {
                    'rd.rdInvestment': investment || 0,
                    'rd.tab': tab || '',
                    'rd.gamme': selections?.gamme || '',
                    'rd.investmentType': selections?.investmentType || '',
                    'rd.partnershipType': partnershipType || ''
                }
            },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );

        // 3. Save to Decision collection (for centralized tracking)
        await Decision.create({
            department: 'R&D',
            category: `RD_${tab || 'Decision'}`,
            details: {
                tab,
                investment,
                selections,
                partnershipType,
                userId
            },
            status: 'PENDING'
        });

        res.json({ success: true, data: rdDecision });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// ============================================
// R&D Recruitment
// ============================================

export const getRDRecruitments = async (req, res) => {
    try {
        const userId = req.user.id;
        const recruitments = await RDRecruitment.find({ userId });
        res.json({ success: true, data: recruitments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const saveRDRecruitment = async (req, res) => {
    try {
        const userId = req.user.id;
        const { quarter, effectif, qualification, formation } = req.body;

        const recruitment = await RDRecruitment.findOneAndUpdate(
            { userId, quarter },
            { userId, quarter, effectif, qualification, formation },
            { new: true, upsert: true }
        );

        // Also log to Decision collection
        await Decision.create({
            department: 'R&D',
            category: 'RD_Recrutement',
            details: { effectif, qualification, formation, userId },
            status: 'PENDING'
        });

        res.json({ success: true, data: recruitment });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// ============================================
// Partnerships
// ============================================

export const getPartnerships = async (req, res) => {
    try {
        const userId = req.user.id;
        const partnerships = await Partnership.find({ userId });
        res.json({ success: true, data: partnerships });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updatePartnership = async (req, res) => {
    try {
        const userId = req.user.id;
        const { name, type, isActive, progress, stats, cost } = req.body;

        const partnership = await Partnership.findOneAndUpdate(
            { userId, name },
            { userId, name, type, isActive, progress, stats, cost: cost || 20000 },
            { new: true, upsert: true }
        );

        // Log to Decision collection if activating
        if (isActive) {
            await Decision.create({
                department: 'R&D',
                category: 'RD_Partenariat',
                details: { name, type, progress, stats, userId },
                status: 'PENDING'
            });
        }

        res.json({ success: true, data: partnership });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
