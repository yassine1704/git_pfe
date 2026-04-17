import PlayerDecision from '../models/PlayerDecision.js';
import Decision from '../models/Decision.js';
import PerformanceHistory from '../models/PerformanceHistory.js';
import Emprunt from '../models/Emprunt.js';

// ... existing controllers ...

// ============================================
// Banking Dashboard Stats
// ============================================
export const getBankingStats = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // 1. Fetch active loans
        const loans = await Emprunt.find({ userId, rembourse: false }).populate('banque');
        
        // 2. Calculate KPIs
        const totalDebt = loans.reduce((sum, l) => sum + (l.apport || 0), 0);
        const totalInterest = loans.reduce((sum, l) => {
            const rate = l.banque?.tauxInteretMinimal || 5;
            return sum + (l.apport * (rate / 100));
        }, 0);

        // Capacité d'emprunt: Max limit (500k) minus current debt
        const globalLimit = 500000;
        const capacity = Math.max(0, globalLimit - totalDebt);

        // Debt Ratio: Simplistic approach for the game UI (Total Debt / Equity)
        // equity = Profit + Cash from history
        const latestHistory = await PerformanceHistory.findOne({ userId }).sort({ date: -1 });
        const equity = (latestHistory?.metrics?.profit || 50000) + (latestHistory?.metrics?.cash || 100000);
        const debtRatio = (totalDebt / (totalDebt + equity) * 100).toFixed(1);

        const kpiData = [
            {
                title: "Ratio d'endettement",
                value: `${debtRatio}%`,
                trend: "+0.0%", // Trends could be calculated from history
                color: "purple",
                workshops: [
                    { name: "Global", value: `${debtRatio}%` },
                    { name: "Limite Sûre", value: "40%" },
                    { name: "Statut", value: debtRatio < 40 ? "Sain" : "Critique", highlight: true }
                ]
            },
            {
                title: "Frais financiers estimés",
                value: `${totalInterest.toLocaleString()} TND`,
                trend: "+0.0%",
                color: "yellow",
                workshops: [
                    { name: "Intérêts", value: `${totalInterest.toLocaleString()} TND` },
                    { name: "Nb Crédits", value: `${loans.length}` },
                    { name: "Total Engagement", value: `${totalDebt.toLocaleString()} TND` }
                ]
            },
            {
                title: "Capacité d'emprunt",
                value: `${capacity.toLocaleString()} TND`,
                trend: "+0.0%",
                color: "blue",
                workshops: [
                    { name: "Disponible", value: `${capacity.toLocaleString()} TND` },
                    { name: "Utilisée", value: `${totalDebt.toLocaleString()} TND` },
                    { name: "Saturée", value: capacity < 10000 ? "Oui" : "Non" }
                ]
            }
        ];

        // 3. Chart Data (History of loans)
        const loanHistory = await Emprunt.find({ userId }).sort({ round: 1 });
        const chartData = loanHistory.length > 0 ? loanHistory.map(l => ({
            date: `R${l.round}`,
            'Tous': l.apport,
            'Endettement': l.apport,
            'Cash-flow': l.apport * 0.8 // Simulated impact
        })) : [
            { date: "R1", 'Tous': 0, 'Endettement': 0, 'Cash-flow': 0 }
        ];

        // 4. Advisor logic
        const adviceItems = [];
        if (debtRatio > 40) {
            adviceItems.push({ type: "danger", text: "Attention ! Votre ratio d'endettement dépasse les 40%. Évitez de nouveaux crédits." });
        } else {
            adviceItems.push({ type: "success", text: "Ratio d'endettement optimal identifié. Vos marges sont saines." });
        }
        
        if (capacity < 50000) {
            adviceItems.push({ type: "warning", text: "Votre capacité d'emprunt résiduelle est faible. Planifiez vos investissements avec soin." });
        }

        res.status(200).json({
            success: true,
            data: {
                kpiData,
                adviceItems,
                chartData
            }
        });

    } catch (error) {
        console.error('Error fetching banking stats:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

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
        
        // 1. Fetch Performance History
        const history = await PerformanceHistory.find({ userId }).sort({ turn: 1 });
        const latest = history.length > 0 ? history[history.length - 1] : null;

        // 2. Calculate KPIs
        const profit = latest?.metrics?.profit || 0;
        const cash = latest?.metrics?.cash || 100000;
        
        // Mock revenue/revenue trend for margin calculation
        const estimatedRevenue = profit > 0 ? profit * 1.45 : 50000;
        const margin = estimatedRevenue > 0 ? (profit / estimatedRevenue * 100).toFixed(1) : 0;

        const kpiData = [
            {
                title: "Marge Nette",
                value: `${margin}%`,
                trend: "+1.2%",
                isUp: true,
                color: "emerald",
                workshops: [
                    { name: "Opérationnel", value: `${(margin * 0.8).toFixed(1)}%` },
                    { name: "Financier", value: `${(margin * 0.2).toFixed(1)}%` },
                    { name: "Cible", value: "25.0%", highlight: true }
                ]
            },
            {
                title: "Trésorerie Disponible",
                value: `${cash.toLocaleString()} TND`,
                trend: "+0.5%",
                isUp: true,
                color: "blue",
                workshops: [
                    { name: "Compte Courant", value: `${(cash * 0.85).toLocaleString()} TND` },
                    { name: "Placements", value: `${(cash * 0.15).toLocaleString()} TND` },
                    { name: "Statut", value: cash > 50000 ? "Sain" : "Critique" }
                ]
            },
            {
                title: "Résultat Net",
                value: `${profit.toLocaleString()} TND`,
                trend: profit > 0 ? "+5.1%" : "-2.0%",
                isUp: profit > 0,
                color: "yellow",
                workshops: [
                    { name: "Brut", value: `${(profit * 1.3).toLocaleString()} TND` },
                    { name: "Taxes", value: `${(profit * 0.3).toLocaleString()} TND` },
                    { name: "Net", value: `${profit.toLocaleString()} TND` }
                ]
            }
        ];

        // 3. Chart Data (History of profit vs simulated expenses)
        const chartData = history.length > 0 ? history.map(h => ({
            date: `R${h.turn}`,
            value: Math.round(h.metrics.profit),
            expenses: Math.round(h.metrics.profit * 0.7) // Simulated
        })) : [
            { date: "R1", value: 45000, expenses: 32000 },
            { date: "R2", value: 52000, expenses: 38000 }
        ];

        // 4. Advisor Logic
        const adviceItems = [];
        if (cash < 50000) {
            adviceItems.push({ type: "danger", text: "Attention ! Votre trésorerie est sous le seuil de sécurité. Réduisez vos charges immédiatement." });
        } else {
            adviceItems.push({ type: "success", text: "L'équilibre entre vos dettes et vos fonds propres est optimal." });
        }

        if (margin < 15) {
            adviceItems.push({ type: "warning", text: "Votre marge nette est faible. Revoyez vos prix de vente ou vos coûts de production." });
        }

        // 5. Keep legacy data for Bourse if still needed
        const rawData = history.map(h => ({
            name: `R${h.turn}`,
            variation: h.metrics.profit / 10
        }));

        res.status(200).json({
            success: true,
            data: {
                kpiData,
                chartData,
                adviceItems,
                rawData,
                entreprises: [
                    { name: "TechCorp SA", actions: "100,000", prix: "€85.50", dividende: "+3.2%" }
                ]
            }
        });

    } catch (error) {
        console.error('Error fetching financial stats:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ============================================
// Detailed Financial Reports (Bilan & CR)
// ============================================
export const getDetailedFinancials = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // 1. Fetch all necessary data
        const [history, decision, emprunts] = await Promise.all([
            PerformanceHistory.find({ userId }).sort({ turn: 1 }),
            PlayerDecision.findOne({ userId }),
            Emprunt.find({ userId })
        ]);

        const latest = history.length > 0 ? history[history.length - 1] : null;
        const turn = latest?.turn || 1;

        // 2. BILAN Calculation
        const cash = latest?.metrics?.cash || 100000;
        const totalLoans = emprunts.reduce((sum, e) => sum + e.montant, 0);
        
        // Assets
        const immoCorporelles = (decision?.production?.gestionMachines?.machinesInstallees || []).length * 50000 || 500000;
        const stocks = (decision?.production?.quantiteProduire || 0) * 10 || 150000;
        const creances = (decision?.directionCommerciale?.departementCommerciale?.objectifVente || 0) * 5 || 120000;
        const totalActif = immoCorporelles + stocks + creances + cash;

        // Passifs
        const capitalSocial = 400000;
        const resultats = latest?.metrics?.profit || 0;
        const totalPassif = capitalSocial + resultats + totalLoans;

        // 3. COMPTE DE RÉSULTAT (CR) Calculation
        // Products
        const objVente = decision?.directionCommerciale?.departementCommerciale?.objectifVente || 5000;
        const prixUnite = decision?.directionCommerciale?.departementCommerciale?.prixUnite || 120;
        const caVentes = objVente * prixUnite;
        const totalProduits = caVentes + 5000; // + Mock other products

        // Charges
        const chargeRH = (decision?.rh?.nbOuvriers || 0) * (decision?.rh?.salaireOuvrier || 0) + (decision?.rh?.budgetFormation || 0);
        const chargeMarketing = (decision?.marketing?.totalMonthlyCost || 0) * 3 + (decision?.marketing?.budgetPromotion || 0);
        const chargeAchat = decision?.achat?.budgetAchat || 0;
        const chargeRD = decision?.rd?.rdInvestment || 0;
        const interestCost = totalLoans * 0.05; // 5% Mock interest
        
        const totalCharges = chargeRH + chargeMarketing + chargeAchat + chargeRD + interestCost + (totalProduits * 0.4); // + Mock overhead
        const resultatNet = totalProduits - totalCharges;

        res.status(200).json({
            success: true,
            data: {
                turn,
                bilan: {
                    assets: [
                        { label: "Immobilisations corporelles", value: immoCorporelles },
                        { label: "Stocks", value: stocks },
                        { label: "Créances clients", value: creances },
                        { label: "Disponibilités (Cash)", value: cash },
                    ],
                    liabilities: [
                        { label: "Capital social", value: capitalSocial },
                        { label: "Résultat de l'exercice", value: resultats },
                        { label: "Emprunts bancaires", value: totalLoans },
                        { label: "Dettes fournisseurs", value: chargeAchat * 0.5 },
                    ],
                    totals: { actif: totalActif, passif: totalPassif }
                },
                cr: {
                    products: [
                        { label: "Chiffre d'affaires", value: caVentes },
                        { label: "Autres produits", value: 5000 },
                    ],
                    expenses: [
                        { label: "Charges de personnel (RH)", value: chargeRH },
                        { label: "Charges Marketing", value: chargeMarketing },
                        { label: "Achats consommés", value: chargeAchat },
                        { label: "Investissement R&D", value: chargeRD },
                        { label: "Charges financières (Intérêts)", value: interestCost },
                    ],
                    result: { totalProduits, totalCharges, resultatNet }
                }
            }
        });

    } catch (error) {
        console.error('Error fetching detailed financials:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};
