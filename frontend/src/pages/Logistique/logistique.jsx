import React, { useState, useEffect, useMemo } from 'react';
import Dashboard from '../../Components/dashboard/Dashboard';
import BesoinLog from './besoin_log';
import DecisionLog from './decision_log';
import ListeCam from './liste_cam';
import TutorielLog from './TutorielLog';
import TutorielLogistiqueModal from './TutorielLogistiqueModal';
import ModuleChatbot from '../../Components/ModuleChatbot/ModuleChatbot';
import logistiqueCamionService from "../../api/logistiqueCamionService";
import logistiqueLivraisonService from "../../api/logistiqueLivraisonService";

const normalizeEnergyType = (value) => {
    const normalizedValue = (value || "")
        .toString().trim().toLowerCase().normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    if (["electrique", "electricite", "electric", "elec"].includes(normalizedValue)) return "electrique";
    if (["hybride", "hybrid", "hyb"].includes(normalizedValue)) return "hybride";
    if (["carburant", "fuel", "essence", "diesel", "thermique"].includes(normalizedValue)) return "carburant";
    if (normalizedValue === "tous") return "tous";
    return "";
};

const Logistique = () => {
    const [refreshKey, setRefreshKey] = useState(0);
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);

    // --- Dashboard logic starts here ---
    const [camions, setCamions] = useState([]);
    const [livraisons, setLivraisons] = useState([]);
    const [activeFilter, setActiveFilter] = useState("Tous");

    useEffect(() => {
        const load = async () => {
            try {
                const [camData, livData] = await Promise.all([
                    logistiqueCamionService.getAllCamions(),
                    logistiqueLivraisonService.getAllLivraisons()
                ]);
                setCamions(camData || []);
                setLivraisons(livData || []);
            } catch (error) {
                console.error("Erreur chargement Dashboard Logistique:", error);
            }
        };
        load();
    }, [refreshKey]);

    const dashboardData = useMemo(() => {
        const zonesRes = {
            "Zone Nord": { qty: 0, ontimerate: 0 },
            "Zone Sud": { qty: 0, ontimerate: 0 },
            "Zone Centre": { qty: 0, ontimerate: 0 }
        };
        livraisons.forEach(liv => {
            const zone = liv.zone || "Zone Nord";
            if (zonesRes[zone]) {
                zonesRes[zone].qty += (liv.nbCamion || 0);
                const boost = liv.logiciel ? 20 : 0;
                zonesRes[zone].ontimerate = Math.min(98, 75 + boost + (Math.random() * 5));
            }
        });
        const avgOnTime = livraisons.length > 0
            ? Object.values(zonesRes).reduce((acc, z) => acc + z.ontimerate, 0) / 3
            : 0;

        let totalMaint = 0;
        camions.forEach(c => totalMaint += (Number(c.maintenance) || 0));
        let totalFuel = livraisons.reduce((acc, curr) => {
            const normalizedEnergy = normalizeEnergyType(curr.energyType);
            const base = normalizedEnergy === 'electrique' ? 50 : (normalizedEnergy === 'hybride' ? 80 : 120);
            return acc + (base * (curr.nbCamion || 1));
        }, 0);
        const totalQty = livraisons.reduce((acc, curr) => acc + (curr.nbCamion || 0) * 100, 0);
        const costPerUnit = totalQty > 0 ? (totalMaint + totalFuel) / totalQty : 0;

        const avgFilling = livraisons.length > 0
            ? livraisons.reduce((acc, curr) => acc + (Number(curr.capaciteAllouee) || 0), 0) / livraisons.length
            : 0;
        const fillingPercent = Math.min(100, (avgFilling / 5) * 100);

        const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        const fixedLabels = ["1 FEB", "1 MAR", "29 MAR", "1 APR", "1 MAY", "1 JUN", "1 JUL", "18 JUL"];
        let chartData = fixedLabels.map(label => ({ date: label, value: 0 }));

        livraisons.forEach(liv => {
            if (liv && liv.createdAt) {
                const d = new Date(liv.createdAt);
                const dateStr = `${d.getDate()} ${monthNames[d.getMonth() || 0]}`;
                let shouldAdd = false;
                const filter = normalizeEnergyType(activeFilter || "Tous");
                const truckFilter = normalizeEnergyType(liv.energyType);
                if (filter === "" || filter === "tous") shouldAdd = true;
                else if (truckFilter === filter) shouldAdd = true;
                if (shouldAdd) {
                    const index = chartData.findIndex(item => item.date === dateStr);
                    if (index !== -1) chartData[index].value += 1;
                    else if (d.getMonth() >= 1 && d.getMonth() <= 6) chartData.push({ date: dateStr, value: 1 });
                }
            }
        });
        chartData.sort((a, b) => {
            const monthsIdx = { "JAN": 0, "FEB": 1, "MAR": 2, "APR": 3, "MAY": 4, "JUN": 5, "JUL": 6, "AUG": 7, "SEP": 8, "OCT": 9, "NOV": 10, "DEC": 11 };
            const [, monthA] = a.date.split(' ');
            const [, monthB] = b.date.split(' ');
            return (monthsIdx[monthA] || 0) - (monthsIdx[monthB] || 0);
        });

        const kpis = [
            {
                title: "Taux de livraisons à temps",
                value: `${(avgOnTime || 0).toFixed(1)}%`,
                trend: "▲ 3.3%",
                color: "blue",
                workshops: [
                    { name: "Zone Nord", value: `${zonesRes["Zone Nord"]?.ontimerate?.toFixed(1) || "0.0"}%` },
                    { name: "Zone Sud", value: `${zonesRes["Zone Sud"]?.ontimerate?.toFixed(1) || "0.0"}%` },
                    { name: "Zone Centre", value: `${zonesRes["Zone Centre"]?.ontimerate?.toFixed(1) || "0.0"}%` },
                ],
                progress: avgOnTime || 0
            },
            {
                title: "Coût logistique par unité",
                value: `$${(costPerUnit || 0).toFixed(1)}`,
                trend: "▼ 1.2%",
                color: "yellow",
                workshops: [
                    { name: "Maintenance", value: `$${totalMaint.toLocaleString()}` },
                    { name: "Carburant", value: `$${totalFuel.toLocaleString()}` },
                    { name: "Frais fixes", value: "$420.0" },
                ],
                progress: costPerUnit < 50 ? 80 : 40
            },
            {
                title: "Taux de remplissage des camions",
                value: `${(fillingPercent || 0).toFixed(1)}%`,
                trend: "▲ 2.5%",
                color: "indigo",
                workshops: [
                    { name: "Électrique", value: `${((fillingPercent || 0) * 0.4).toFixed(1)}%` },
                    { name: "Hybride", value: `${((fillingPercent || 0) * 0.35).toFixed(1)}%` },
                    { name: "Carburant", value: `${((fillingPercent || 0) * 0.25).toFixed(1)}%` },
                ],
                progress: fillingPercent || 0
            },
        ];

        const adviceItems = [];
        if (!livraisons || livraisons.length === 0) {
            adviceItems.push({ type: "danger", text: "Attention ! Aucun flux de livraison détecté. Vos clients sont en attente." });
        } else {
            adviceItems.push({ type: "success", text: "Excellent ! Votre chaîne logistique est bien amorcée avec un flux de transport régulier." });
            if (costPerUnit > 50) adviceItems.push({ type: "danger", text: "Alerte Coût : Vos frais logistiques par unité sont élevés. Optimisez vos trajets." });
        }

        return {
            title: "Logistique",
            chartTitle: "Flux de livraisons",
            kpiData: kpis,
            chartData,
            adviceItems,
            activeFilter,
            filterOptions: ["Tous", "Electrique", "Hybride", "Carburant"],
            onFilterChange: setActiveFilter
        };
    }, [camions, livraisons, activeFilter]);

    const handleRefresh = () => setRefreshKey(prev => prev + 1);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col overflow-x-hidden font-['Inter']">
            <div className="flex-grow p-2 sm:p-4 lg:p-6">
                <div className="max-w-[1500px] mx-auto space-y-8">
                    {/* Dashboard Logistique Dynamique */}
                    <Dashboard {...dashboardData} />

                    {/* Top Section - Besoin Logistique (Full Width) */}
                    <div className="w-full">
                        <BesoinLog />
                    </div>

                    {/* Middle Section - Decisions Logistique */}
                    <div className="w-full">
                        <DecisionLog />
                    </div>

                    {/* Bottom Section - Flotte de Camions */}
                    <div className="w-full">
                        <ListeCam onRefresh={handleRefresh} />
                    </div>
                </div>
            </div>

            {/* Footer Tutorial Button */}
            <div className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 mt-6 mb-24">
                <div
                    onClick={() => setIsTutorielOpen(true)}
                    className="cursor-pointer"
                >
                    <TutorielLog />
                </div>
            </div>

            <TutorielLogistiqueModal
                isOpen={isTutorielOpen}
                onClose={() => setIsTutorielOpen(false)}
            />

            <ModuleChatbot
                moduleName="logistique"
                title="Expert Logistique Support"
                accentColor="#6366f1"
                greeting="Bonjour ! Je vous aide à piloter votre flotte et vos livraisons."
            />
        </div>
    );
};


export default Logistique;
