import PlayerDecision from '../models/PlayerDecision.js';
import Decision from '../models/Decision.js';

// Get current production stats
export const getProductionStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const playerDecision = await PlayerDecision.findOne({ userId });

        if (!playerDecision) {
            return res.status(200).json({ success: true, stats: null });
        }

        // --- KPI 1: Quantités produites ---
        const totalQuantite = playerDecision.production?.quantiteProduire || 0;
        // Mocking atelier split based on typical simulation patterns
        const at1Value = Math.floor(totalQuantite * 0.45);
        const at2Value = Math.floor(totalQuantite * 0.25);
        const at3Value = totalQuantite - at1Value - at2Value;

        // --- KPI 2: Taux d'utilisation ---
        const machines = playerDecision.production?.gestionMachines?.machinesInstallees || [];
        // Assuming base capacity: BAE: 50, BAM: 100, BAH: 200 units per machine
        const capacityMap = { 'BAE': 50, 'BAM': 100, 'BAH': 200 };
        const totalCapacity = machines.reduce((sum, m) => sum + (capacityMap[m.categorie] || 0), 0) || 1; // avoid /0
        const usageRate = Math.min(100, Math.round((totalQuantite / totalCapacity) * 100));

        // --- KPI 3: Coût de production ---
        // Mocking cost per unit based on components and machine state
        const avgMachineWear = machines.length ? machines.reduce((sum, m) => sum + (m.etat || 100), 0) / machines.length : 100;
        const unitCost = 50 + (100 - avgMachineWear) * 0.5 + (totalQuantite > 0 ? (totalCapacity / totalQuantite) * 5 : 0);

        const stats = {
            quantite: {
                total: totalQuantite,
                ateliers: [
                    { name: 'Atelier 1', value: at1Value },
                    { name: 'Atelier 2', value: at2Value },
                    { name: 'Atelier 3', value: at3Value }
                ]
            },
            usage: {
                total: usageRate,
                ateliers: [
                    { name: 'Atelier 1', value: Math.max(0, usageRate - 5) + '%' },
                    { name: 'Atelier 2', value: Math.max(0, usageRate + 2) + '%' },
                    { name: 'Atelier 3', value: usageRate + '%' }
                ]
            },
            cost: {
                total: unitCost.toFixed(2),
                ateliers: [
                    { name: 'Atelier 1', value: '$' + (unitCost * 0.95).toFixed(2) },
                    { name: 'Atelier 2', value: '$' + (unitCost * 1.05).toFixed(2) },
                    { name: 'Atelier 3', value: '$' + unitCost.toFixed(2) }
                ]
            },
            machineHealth: avgMachineWear
        };

        res.status(200).json({ success: true, stats });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get production history for graphs
export const getProductionHistory = async (req, res) => {
    try {
        const userId = req.user.id;
        // Fetch last production decisions logged in Decision collection
        const productionHistory = await Decision.find({ 
            userId, 
            department: 'Production',
            category: 'ProductionDecision'
        }).sort({ createdAt: 1 }).limit(20);

        const history = productionHistory.map(h => ({
            date: h.createdAt,
            value: h.details?.quantiteProduire || 0
        }));

        res.status(200).json({ success: true, history });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
