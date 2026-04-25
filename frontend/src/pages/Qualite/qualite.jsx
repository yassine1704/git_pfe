import React, { useState, useEffect, useMemo } from 'react';
import Dashboard from '../../Components/dashboard/Dashboard';
import Besoin from './besoin';
import Decision from './decision';
import Amelioration from './amelioration';
import TutorielButton from './TutorielButton';
import TutorielQualiteModal from './TutorielQualiteModal';
import ModuleChatbot from '../../Components/ModuleChatbot/ModuleChatbot';
import ameliorationService from "../../api/ameliorationService";
import qualiteDecisionService from "../../api/qualiteDecisionService";

const Qualite = () => {
    const [refreshKey, setRefreshKey] = useState(0);
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);

    // --- Dashboard logic starts here ---
    const [ameliorations, setAmeliorations] = useState([]);
    const [decisions, setDecisions] = useState([]);
    const [activeFilter, setActiveFilter] = useState("Tous");

    useEffect(() => {
        const load = async () => {
            try {
                const [ameliaData, decData] = await Promise.all([
                    ameliorationService.getAllAmeliorations(),
                    qualiteDecisionService.getDecisions()
                ]);
                setAmeliorations(ameliaData || []);
                setDecisions(decData || []);
            } catch (error) {
                console.error("Erreur chargement Dashboard Qualite:", error);
            }
        };
        load();
    }, [refreshKey]);

    const dashboardData = useMemo(() => {
        // ---------------- KPI 1: Taux de conformité aux normes (Certifications) ----------------
        const allSelectedCerts = new Set();
        decisions.forEach(dec => {
            if (dec.selectedCertifications && Array.isArray(dec.selectedCertifications)) {
                dec.selectedCertifications.forEach(c => allSelectedCerts.add(Number(c.id)));
            }
        });

        const hasIntern = allSelectedCerts.has(1) ? "Acquis" : "Non acquis";
        const hasSect = allSelectedCerts.has(2) ? "Acquis" : "Non acquis";
        const hasEco = allSelectedCerts.has(3) ? "Acquis" : "Non acquis";

        const certCount = allSelectedCerts.size;
        const certPercentage = Math.round((certCount / 3) * 100);

        // ---------------- KPI 2 & KPI 3: Améliorations (Retours / Amélioration) ----------------
        let totals = { fonctionnement: 0, capacite: 0, efficacite: 0, regularite: 0, totalGlo: 0 };
        ameliorations.forEach(item => {
            if (totals[item.tab] !== undefined && typeof item.investissement === 'number') {
                totals[item.tab] += item.investissement;
                totals.totalGlo += item.investissement;
            }
        });

        const getLevel = (total) => {
            const thresholds = [10000, 25000, 50000, 100000];
            let level = 0;
            for (let i = 0; i < thresholds.length; i++) {
                if (total >= thresholds[i]) level = i + 1;
                else break;
            }
            return level;
        };

        const nivCapa = getLevel(totals.capacite);
        const nivReg = getLevel(totals.regularite);
        const nivEffi = getLevel(totals.efficacite);

        const formatCurrency = (val) => `$${(Number(val) || 0).toLocaleString()}`;

        // ---------------- LOGIQUE AXE X (FIXE 1 FEB - 18 JUL) ----------------
        const fixedLabels = ["1 FEB", "1 MAR", "29 MAR", "1 APR", "1 MAY", "1 JUN", "1 JUL", "18 JUL"];
        let cData = fixedLabels.map(label => ({ date: label, value: 0 }));

        ameliorations.forEach(o => {
            if (o.createdAt) {
                const d = new Date(o.createdAt);
                const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
                const day = d.getDate();
                const month = monthNames[d.getMonth()];
                const dateStr = `${day} ${month}`;

                let amountToAdd = 0;
                const filterToTab = {
                    "Fonctionnement": "fonctionnement",
                    "Capacité": "capacite",
                    "Efficacité": "efficacite",
                    "Régularité": "regularite"
                };

                if (activeFilter === "Tous") {
                    amountToAdd = o.investissement || 0;
                } else if (o.tab === filterToTab[activeFilter]) {
                    amountToAdd = o.investissement || 0;
                }

                const index = cData.findIndex(item => item.date === dateStr);
                if (index !== -1) {
                    cData[index].value += amountToAdd;
                } else {
                    if (d.getMonth() >= 1 && d.getMonth() <= 6) { // Février (1) à Juillet (6)
                        cData.push({ date: dateStr, value: amountToAdd });
                    }
                }
            }
        });

        cData.sort((a, b) => {
            const months = { "FEB": 1, "MAR": 2, "APR": 3, "MAY": 4, "JUN": 5, "JUL": 6 };
            const [dayA, monthA] = a.date.split(' ');
            const [dayB, monthB] = b.date.split(' ');
            if (months[monthA] !== months[monthB]) return months[monthA] - months[monthB];
            return parseInt(dayA) - parseInt(dayB);
        });

        const kpis = [
            {
                title: "Taux de conformité aux normes",
                value: `${certPercentage}%`,
                trend: "▲ 3.3%",
                color: "blue",
                workshops: [
                    { name: "Certif. Inter.", value: hasIntern },
                    { name: "Certif. Sect.", value: hasSect },
                    { name: "Certif. Eco.", value: hasEco },
                ],
            },
            {
                title: "Taux de retours clients",
                value: `${Math.max(0, 15 - (nivCapa + nivReg + nivEffi) * 1.5).toFixed(1)}%`,
                trend: "▼ 1.2%",
                color: "yellow",
                workshops: [
                    { name: "Niveau Capacité", value: `Niv ${nivCapa}` },
                    { name: "Niveau Régularité", value: `Niv ${nivReg}` },
                    { name: "Niveau Efficacité", value: `Niv ${nivEffi}` },
                ],
            },
            {
                title: "Taux d'amélioration de la qualité",
                value: formatCurrency(totals.totalGlo),
                trend: "▲ 5.5%",
                color: "indigo",
                workshops: [
                    { name: "Inv. Fonctionnement", value: formatCurrency(totals.fonctionnement) },
                    { name: "Inv. Efficacité", value: formatCurrency(totals.efficacite) },
                    { name: "Inv. Régularité", value: formatCurrency(totals.regularite) },
                ],
            },
        ];

        const adviceItems = [];
        if (totals.totalGlo === 0) {
            adviceItems.push({ type: "danger", text: "Attention ! Aucun investissement Qualité. Vos produits risquent de devenir obsolètes face à la concurrence." });
        } else {
            adviceItems.push({ type: "success", text: "Félicitations ! Votre engagement envers la qualité renforce votre position sur le marché." });
            if (certCount === 3) {
                adviceItems.push({ type: "success", text: "Performance optimale : Avec les trois certifications acquises, votre conformité est totale." });
            } else if (certCount === 0) {
                adviceItems.push({ type: "danger", text: "Alerte de conformité : Vous n'avez acquis aucune certification." });
            }
        }

        return {
            title: "Qualité",
            chartTitle: "Évolution des investissements Qualité",
            kpiData: kpis,
            chartData: cData,
            adviceItems,
            activeFilter,
            filterOptions: ["Tous", "Fonctionnement", "Capacité", "Efficacité", "Régularité"],
            onFilterChange: setActiveFilter,
            totalGlo: totals.totalGlo
        };
    }, [ameliorations, decisions, activeFilter]);

    const handleRefresh = () => setRefreshKey(prev => prev + 1);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col overflow-x-hidden font-['Inter']">
            <div className="flex-grow p-2 sm:p-4 lg:p-6">
                <div className="max-w-[1500px] mx-auto space-y-8">

                    {/* Dashboard Principal Qualité */}
                    <Dashboard {...dashboardData} />

                    {/* Top Section - Besoin (Full Width) */}
                    <div className="w-full">
                        <Besoin />
                    </div>

                    {/* Middle Section - Grid for Decision and Amelioration */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-4">
                        <div className="h-full">
                            <Decision onRefresh={handleRefresh} />
                        </div>
                        <div className="h-full">
                            <Amelioration onRefresh={handleRefresh} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Tutorial Button at Bottom */}
            <div className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 mt-6 mb-24">
                <div
                    onClick={() => setIsTutorielOpen(true)}
                    className="cursor-pointer"
                >
                    <TutorielButton />
                </div>
            </div>

            <TutorielQualiteModal
                isOpen={isTutorielOpen}
                onClose={() => setIsTutorielOpen(false)}
            />

            <ModuleChatbot
                moduleName="qualite"
                title="Expert Qualité Support"
                accentColor="#06b6d4"
                greeting="Bonjour ! Discutons de vos certifications et de l'optimisation de vos processus."
            />
        </div>
    );
};


export default Qualite;
