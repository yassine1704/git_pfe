import PlayerDecision from '../models/PlayerDecision.js';
import Decision from '../models/Decision.js';
import PerformanceHistory from '../models/PerformanceHistory.js';

// ============================================
// Logic for Dashboard Stats
// ============================================
export const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const playerDecision = await PlayerDecision.findOne({ userId });

        const rd = playerDecision?.rd || {};
        const rh = playerDecision?.rh || {};
        const investment = rd.rdInvestment || 0;
        const activeTab = rd.tab || '';

        // Determine which R&D domains are active
        const rdTabs = ['Technologies', 'Matériaux avancés', 'Design', 'Fonctionnalités'];
        const rdTabLabels = {
            'Technologies': 'Technologies',
            'Matériaux avancés': 'Matériaux',
            'Design': 'Design',
            'Fonctionnalités': 'Fonctionnalités'
        };

        // Taux de réussite: higher investment = better success rate
        const tauxReussite = investment === 0 ? '0%'
            : investment < 2000 ? '40%'
                : investment < 5000 ? '65%'
                    : investment < 10000 ? '80%'
                        : '95%';

        // Délai mise sur marché: higher investment = shorter delay
        const delaiMarcheMap = investment === 0 ? 'N/A'
            : investment < 2000 ? '12 mois'
                : investment < 5000 ? '8 mois'
                    : investment < 10000 ? '5 mois'
                        : '3 mois';

        // How many R&D categories invested (for future multi-tab support — for now just activeTab)
        const activeCategories = rdTabs.filter(t => t === activeTab);

        const kpiData = [
            {
                title: "Nombre d'innovations lancées",
                value: investment > 0 ? Math.floor(investment / 500) : 0,
                color: "blue",
                workshops: [
                    { name: "Technologies", value: activeTab === 'Technologies' ? 'Actif ✓' : 'Inactif' },
                    { name: "Matériaux", value: activeTab === 'Matériaux avancés' ? 'Actif ✓' : 'Inactif' },
                    { name: "Design", value: activeTab === 'Design' ? 'Actif ✓' : 'Inactif' },
                    { name: "Fonctionnalités", value: activeTab === 'Fonctionnalités' ? 'Actif ✓' : 'Inactif' },
                ],
            },
            {
                title: "Taux de réussite des projets R&D",
                value: tauxReussite,
                color: "yellow",
                workshops: [
                    { name: "Technologies", value: activeTab === 'Technologies' ? tauxReussite : '-' },
                    { name: "Design", value: activeTab === 'Design' ? tauxReussite : '-' },
                    { name: "Matériaux", value: activeTab === 'Matériaux avancés' ? tauxReussite : '-' },
                    { name: "Fonctionnalités", value: activeTab === 'Fonctionnalités' ? tauxReussite : '-' },
                ],
            },
            {
                title: "Délai de mise sur le marché",
                value: delaiMarcheMap,
                color: "indigo",
                workshops: [
                    { name: "Technologies", value: activeTab === 'Technologies' ? delaiMarcheMap : '-' },
                    { name: "Design", value: activeTab === 'Design' ? delaiMarcheMap : '-' },
                    { name: "Matériaux", value: activeTab === 'Matériaux avancés' ? delaiMarcheMap : '-' },
                    { name: "Fonctionnalités", value: activeTab === 'Fonctionnalités' ? delaiMarcheMap : '-' },
                ],
            },
        ];

        // 2. Expert Advice based on R&D investment levels
        const adviceItems = [];
        if (investment === 0) {
            adviceItems.push({ type: "danger", text: "Attention ! Aucun investissement R&D ce trimestre. Vos produits risquent de devenir obsolètes face à la concurrence." });
            adviceItems.push({ type: "warning", text: "Conseil : Investissez dans au moins un domaine R&D (Technologies, Design, Matériaux ou Fonctionnalités) pour maintenir votre avantage concurrentiel." });
        } else if (investment < 3000) {
            adviceItems.push({ type: "warning", text: "Votre budget R&D est faible. Augmentez votre investissement pour améliorer votre taux de réussite et réduire les délais de mise sur le marché." });
            adviceItems.push({ type: "success", text: `Vous investissez dans le domaine "${activeTab}". Continuez à renforcer vos capacités R&D.` });
        } else if (investment < 8000) {
            adviceItems.push({ type: "success", text: `Bravo ! Votre investissement R&D en "${activeTab}" est en bonne progression. Taux de réussite estimé : ${tauxReussite}.` });
            adviceItems.push({ type: "warning", text: "Pour maximiser l'impact, envisagez d'investir dans plusieurs domaines R&D à la fois." });
        } else {
            adviceItems.push({ type: "success", text: `Excellent ! Votre fort investissement R&D (${investment.toLocaleString()} DA) garantit un avantage technologique majeur. Délai estimé : ${delaiMarcheMap}.` });
            adviceItems.push({ type: "success", text: "Votre budget de sourcing R&D est optimisé. Continuez sur cette lancée pour maintenir votre leadership !" });
        }

        // 3. Chart Data with 3 filterable series matching the frontend filter options
        let history = await PerformanceHistory.find({ userId }).sort({ date: 1 });

        if (history.length === 0) {
            // Generate realistic mock data seeded from actual investment
            const now = new Date();
            const base = Math.max(50, investment / 10);
            history = [
                { date: new Date(now.getTime() - 86400000 * 90), metrics: { profit: base * 0.5, innovations: base * 0.3, projects: base * 0.2 } },
                { date: new Date(now.getTime() - 86400000 * 60), metrics: { profit: base * 0.75, innovations: base * 0.5, projects: base * 0.4 } },
                { date: new Date(now.getTime() - 86400000 * 30), metrics: { profit: base, innovations: base * 0.7, projects: base * 0.6 } },
                { date: now, metrics: { profit: base * 1.2, innovations: base * 0.9, projects: base * 0.85 } }
            ];
        }

        const chartData = history.map(h => ({
            date: h.date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }).toUpperCase(),
            'Tous': Math.round(h.metrics.profit || 0),
            'Innovations': Math.round(h.metrics.innovations || 0),
            'Projets R&D': Math.round(h.metrics.projects || h.metrics.profit * 0.6 || 0)
        }));

        res.status(200).json({
            success: true,
            data: {
                kpiData,
                adviceItems,
                chartData
            }
        });

    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ============================================
// Financial Stats
// ============================================
export const getFinancialStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const history = await PerformanceHistory.find({ userId }).sort({ date: 1 });

        const rawData = history.length > 0 ? history.map(h => ({
            name: h.date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' }),
            variation: h.metrics.profit ? (h.metrics.profit / 10) : 0 // Simplified variation mapping
        })) : [
            { name: "Janv.", variation: 5 },
            { name: "Févr.", variation: 12 },
            { name: "Mars", variation: 18 }
        ];

        // Mock data for companies
        const entreprises = [
            { name: "TechCorp SA", actions: "100,000", prix: "€85.50", dividende: "+3.2%" },
            { name: "InnovateInc", actions: "95,000", prix: "€72.30", dividende: "-1.8%" }
        ];

        res.status(200).json({
            success: true,
            data: {
                rawData,
                entreprises,
                fournisseurs: [
                    { name: "SupplyChain Ltd", actions: "80,000", prix: "€45.20", dividende: "+2.1%" }
                ],
                startups: [
                    { name: "NextGen AI", actions: "25,000", prix: "€125.80", dividende: "+8.7%" }
                ]
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
