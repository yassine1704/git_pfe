import PlayerDecision from '../models/PlayerDecision.js';
import Decision from '../models/Decision.js';
import Member from '../models/Member.js';

// ============================================
// RH Investments
// ============================================

export const getRHInvestments = async (req, res) => {
    try {
        const userId = req.user.id;
        // In this architecture, investments are part of PlayerDecision
        const playerDecision = await PlayerDecision.findOne({ userId });

        // We'll return it in a format the frontend expects (Array of investments)
        // If it doesn't exist, return empty array
        if (!playerDecision || !playerDecision.rh) {
            return res.json({ success: true, data: [] });
        }

        // Mocking the structure expected by the frontend
        const investments = [
            {
                type: 'Logiciels',
                amount: playerDecision.rh.budgetFormation || 0, // Mapping to budgetFormation for now
                stats: { totalInvested: 10000, level: 1, progress: 0, nextLevelCost: 20000 }
            },
            {
                type: 'Academy interne',
                amount: playerDecision.rh.budgetFormation || 0
            },
            {
                type: 'Plateforme e-learning',
                amount: playerDecision.rh.budgetFormation || 0
            }
        ];

        res.json({ success: true, data: investments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateRHInvestment = async (req, res) => {
    try {
        const userId = req.user.id;
        const { type, amount, choices } = req.body;

        // 1. Update PlayerDecision
        // We map the investment type to budgetFormation or other fields
        await PlayerDecision.findOneAndUpdate(
            { userId },
            {
                $set: {
                    'rh.budgetFormation': amount,
                    // Store extra details if needed
                    'rh.planFormation': type
                }
            },
            { upsert: true, new: true }
        );

        // 2. Log to Decision collection
        await Decision.create({
            department: 'RH',
            category: 'Investissement',
            details: { type, amount, choices, userId },
            status: 'PENDING'
        });

        res.json({ success: true, message: 'Investissement mis à jour' });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// ============================================
// RH Decisions
// ============================================

export const getRHDecisions = async (req, res) => {
    try {
        const userId = req.user.id;
        const decisions = await Decision.find({ department: 'RH', category: 'RH_Decision', 'details.userId': userId });
        res.json({ success: true, data: decisions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const saveRHDecision = async (req, res) => {
    try {
        const userId = req.user.id;
        const {
            recruitment,
            effectif,
            salaire,
            formations,
            sourcing,
            budgetSourcing,
            dept,
            gestionTalent
        } = req.body;

        // 1. Update PlayerDecision
        // We update specific fields based on the department if needed, 
        // or general fields in the rh object.
        const updateData = {
            'rh.salaireOuvrier': salaire, // Example mapping
            'rh.nbOuvriers': effectif,
            'rh.budgetFormation': budgetSourcing, // Example mapping
            'rh.planFormation': formations,
        };

        // Add additional recruitment data to the rh object if schema allows or just store in Decision
        await PlayerDecision.findOneAndUpdate(
            { userId },
            { $set: updateData },
            { upsert: true, new: true }
        );

        // 2. Log to Decision collection (Unified architecture)
        await Decision.create({
            department: 'RH',
            category: 'RH_Decision',
            details: {
                userId,
                recruitment,
                effectif,
                salaire,
                formations,
                sourcing,
                budgetSourcing,
                dept,
                gestionTalent
            },
            status: 'PENDING'
        });

        // 3. Create Member records if recruitment occurred
        if (recruitment && recruitment.length > 0) {
            const memberPromises = recruitment.map(r => Member.create({
                name: r.candidateName,
                role: r.poste,
                dept: dept || r.dept || 'Production',
                date: new Date(),
                level: 'Lvl 1',
                avatar: r.avatar || 'https://ui-avatars.com/api/?name=Employe&background=random&color=fff',
                status: 'Active'
            }));
            await Promise.all(memberPromises);
        }

        res.json({ success: true, message: 'Décision RH enregistrée avec succès' });
    } catch (error) {
        console.error('Error saving RH decision:', error);
        res.status(400).json({ success: false, message: error.message });
    }
};

// ============================================
// RH Stats — Connected to real Decision data
// ============================================
export const getRHStats = async (req, res) => {
    try {
        const userId = req.user.id;

        const decisions = await Decision.find({
            department: 'RH',
            category: 'RH_Decision',
            'details.userId': userId
        }).sort({ createdAt: 1 });

        const fmtCurrency = (v) => `$${Number(Math.round(v || 0)).toLocaleString('en-US')}`;
        const fmtPrs = (v) => `${v || 0} pers.`;
        const fmtPct = (v) => `${(v || 0).toFixed(1)}%`;

        const ALL_DEPTS = ['Production', 'Commercial', 'R&D', 'Direction'];

        if (!decisions || decisions.length === 0) {
            const mockWorkshopsTurnover = ALL_DEPTS.map(name => ({ name, value: fmtCurrency(0) }));
            const mockWorkshopsSatisfaction = ALL_DEPTS.map(name => ({ name, value: fmtPct(0) }));
            const mockWorkshopsProductivity = ALL_DEPTS.map(name => ({ name, value: 'Niveau 0' }));

            const defaultKpis = [
                {
                    title: "Taux de Turnover",
                    value: fmtCurrency(0),
                    dashOffset: "120",
                    color: "blue",
                    workshops: mockWorkshopsTurnover
                },
                {
                    title: "Taux de satisfaction des employés",
                    value: fmtPct(0),
                    dashOffset: "80",
                    color: "yellow",
                    workshops: mockWorkshopsSatisfaction
                },
                {
                    title: "Taux de productivité",
                    value: fmtPct(0),
                    dashOffset: "40",
                    color: "indigo",
                    workshops: mockWorkshopsProductivity
                }
            ];

            let mockChartData = [];
            const today = new Date();
            for (let i = 30; i >= 0; i--) {
                const d = new Date(today);
                d.setDate(d.getDate() - i);
                const dateStr = `${d.getDate()} ${d.toLocaleString('fr-FR', { month: 'short' }).toUpperCase()}`;
                mockChartData.push({ date: dateStr, value: Math.floor(Math.random() * 50) + 150, dept: 'Production' });
                mockChartData.push({ date: dateStr, value: Math.floor(Math.random() * 20) + 50, dept: 'Commercial' });
                mockChartData.push({ date: dateStr, value: Math.floor(Math.random() * 10) + 20, dept: 'R&D' });
                mockChartData.push({ date: dateStr, value: Math.floor(Math.random() * 5) + 5, dept: 'Direction' });
            }

            return res.json({
                success: true,
                data: { kpis: defaultKpis, chartData: mockChartData, advice: [] }
            });
        }

        const currentStates = {};
        ALL_DEPTS.forEach(dept => {
            currentStates[dept] = { effectif: 0, salaire: 0, budgetSourcing: 0, level: 'Niveau 0' };
        });

        decisions.forEach(d => {
            let dept = d.details?.dept || 'Non défini';
            dept = dept.replace(/^Département\s+/, '').trim();
            // Fallbacks for known naming mismatches
            if (dept === 'Human-resources' || dept === 'HR') dept = 'Direction';
            if (dept === 'Sales' || dept === 'Marketing') dept = 'Commercial';
            if (dept === 'Finance') dept = 'Direction';

            if (!currentStates[dept]) {
                currentStates[dept] = { effectif: 0, salaire: 0, budgetSourcing: 0 };
            }
            // Keep latest state for that dept
            currentStates[dept] = { ...currentStates[dept], ...d.details };
        });

        const activeDepts = ALL_DEPTS;
        let totalEffectif = 0;
        let avgSalary = 0;
        let totalSourcing = 0;

        activeDepts.forEach(dept => {
            const state = currentStates[dept];
            totalEffectif += Number(state.effectif || 0);
            avgSalary += Number(state.salaire || 0);
            totalSourcing += Number(state.budgetSourcing || 0);
        });

        if (activeDepts.length > 0) avgSalary /= activeDepts.length;

        const turnoverCost = totalEffectif * (avgSalary * 0.12) + (totalSourcing * 0.45);
        const satisfactionScore = Math.min(100, 62 + (avgSalary / 180) + (totalSourcing / 800));
        const productivityValue = Math.min(100, 52 + (totalEffectif * 2.1) + (avgSalary / 450));


        const kpis = [
            {
                title: "Taux de Turnover",
                value: fmtCurrency(turnoverCost),
                dashOffset: "120",
                color: "blue",
                workshops: activeDepts.map(name => ({ 
                    name, 
                    value: fmtCurrency(currentStates[name].salaire * 0.12 || 0) 
                }))
            },
            {
                title: "Taux de satisfaction des employés",
                value: fmtPct(satisfactionScore),
                dashOffset: "80",
                color: "yellow",
                workshops: activeDepts.map(name => ({ 
                    name, 
                    value: (Math.min(100, 50 + (currentStates[name].salaire / 100))).toFixed(1) + "%" 
                }))
            },
            {
                title: "Taux de productivité",
                value: fmtPct(productivityValue),
                dashOffset: "40",
                color: "indigo",
                workshops: activeDepts.map(name => ({ 
                    name, 
                    value: "Niveau " + Math.floor(productivityValue / 20) 
                }))
            }
        ];

        let chartData = decisions
            .filter(d => d.details?.effectif)
            .map(d => {
                const date = new Date(d.createdAt);
                return {
                    date: `${date.getDate()} ${date.toLocaleString('fr-FR', { month: 'short' }).toUpperCase()}`,
                    value: d.details.effectif,
                    dept: (d.details.dept || 'RH').replace(/^Département\s+/, '').trim()
                };
            });

        const advice = [];
        if (totalSourcing > 0) advice.push({ type: 'success', text: "L'investissement en sourcing améliore la qualité de vos recrues." });
        if (avgSalary > 2000) advice.push({ type: 'success', text: "Votre politique salariale est attractive pour les talents." });
        if (totalEffectif < 15) advice.push({ type: 'warning', text: "Effectif global faible ; surveillez la charge de travail." });

        res.json({
            success: true,
            data: { kpis, chartData, advice }
        });
    } catch (error) {
        console.error('getRHStats error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

