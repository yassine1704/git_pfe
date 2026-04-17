import PlayerDecision from '../models/PlayerDecision.js';
import Decision from '../models/Decision.js';

// Utility to flatten object for MongoDB dot notation updates
const flattenObject = (obj, prefix = '') => {
    return Object.keys(obj).reduce((acc, k) => {
        const pre = prefix.length ? prefix + '.' : '';
        if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
            Object.assign(acc, flattenObject(obj[k], pre + k));
        } else {
            acc[pre + k] = obj[k];
        }
        return acc;
    }, {});
};

// Get user decisions
export const getPlayerDecisions = async (req, res) => {
    try {
        const userId = req.user.id;
        let decisions = await PlayerDecision.findOne({ userId });

        if (!decisions) {
            // Create default decisions if none exist
            decisions = new PlayerDecision({ userId });
            await decisions.save();
        } else {
            // Ensure any new fields from the schema are added to existing documents
            let modified = false;
            const fields = [
                'strategie', 'production', 'rh', 'qualite', 'rd', 'logistique', 
                'marketing', 'comptabilite', 'achat', 'directionCommerciale'
            ];
            
            fields.forEach(field => {
                if (!decisions[field]) {
                    decisions[field] = {}; // Mongoose will fill in defaults
                    modified = true;
                }
            });

            // Ensure sub-fields are also present for existing docs
            if (decisions.production && !decisions.production.besoinsAchat) {
                decisions.production.besoinsAchat = {}; // Mongoose fills in atelier defaults
                modified = true;
            }
            if (decisions.rh && !decisions.rh.besoinsRecrutement) {
                decisions.rh.besoinsRecrutement = {}; // Mongoose fills in atelier defaults
                modified = true;
            }
            if (decisions.production && !decisions.production.gestionMachines) {
                decisions.production.gestionMachines = {
                    machinesInstallees: [],
                    actions: []
                };
                modified = true;
            }

            if (modified) {
                await decisions.save();
            }
        }

        res.status(200).json({ success: true, decisions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update user decisions
export const updatePlayerDecisions = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Flatten the body to use dot notation for partial updates of nested objects
        const updateData = flattenObject(req.body);

        const updatedDecisions = await PlayerDecision.findOneAndUpdate(
            { userId },
            { $set: updateData },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );

        // --- Log specific module decisions to the standalone 'decisions' collection ---
        
        // 1. Production
        if (req.body.production) {
            const prodDecision = new Decision({
                department: 'Production',
                category: 'ProductionDecision',
                userId: userId,
                details: req.body.production,
                status: 'CONFIRMED'
            });
            await prodDecision.save();
        }

        // 2. RH (Besoins Recrutement)
        if (req.body.rh?.besoinsRecrutement) {
            const rhDecision = new Decision({
                department: 'RH',
                category: 'RecruitmentNeeds',
                userId: userId,
                details: req.body.rh.besoinsRecrutement,
                status: 'CONFIRMED'
            });
            await rhDecision.save();
        }

        // 3. Marketing
        if (req.body.marketing) {
            const marketingDecision = new Decision({
                department: 'Marketing',
                category: 'MarketingStrategy',
                userId: userId,
                details: req.body.marketing,
                status: 'CONFIRMED'
            });
            await marketingDecision.save();
        }

        // 4. Bourse
        if (req.body.bourse) {
            const bourseDecision = new Decision({
                department: 'Bourse',
                category: 'InvestmentDecision',
                userId: userId,
                details: req.body.bourse,
                status: 'CONFIRMED'
            });
            await bourseDecision.save();
        }

        res.status(200).json({ success: true, decisions: updatedDecisions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
