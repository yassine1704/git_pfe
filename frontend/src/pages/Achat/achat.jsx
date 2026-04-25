import React, { useState, useEffect, useMemo } from 'react';
import Dashboard from '../../Components/dashboard/Dashboard';
import BesoinAchat from './besoin_achat';
import DecisionAchat from './decision_achat';
import Assurance from './assurance';
import TutorielAchat from './TutorielAchat';
import TutorielAchatModal from './TutorielAchatModal';
import ModuleChatbot from '../../Components/ModuleChatbot/ModuleChatbot';
import achatService from "../../api/achatService";

const Achat = () => {
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);

    // --- Dashboard logic starts here ---
    const [orders, setOrders] = useState([]);
    const [activeFilter, setActiveFilter] = useState("Tous");

    useEffect(() => {
        const load = async () => {
            try {
                const data = await achatService.getAllOrders();
                setOrders(data || []);
            } catch (error) {
                console.error("Erreur de chargement Dashboard Achat:", error);
            }
        };
        load();
    }, []);

    const dashboardData = useMemo(() => {
        let totalCost = 0;
        let articlesBreakdown = { composant1: 0, composant2: 0, emballage: 0 };
        let rangesBreakdown = { HAUT: 0, MOYEN: 0, BAS: 0 };

        orders.forEach(o => {
            const tot = o.total || 0;
            totalCost += tot;
            if (o.articles) {
                o.articles.forEach(a => {
                    const name = (a.nom || "").toLowerCase();
                    if (name.includes('composant1') || name.includes('composant 1')) articlesBreakdown.composant1 += (a.quantite * a.prixUnitaire);
                    else if (name.includes('composant2') || name.includes('composant 2')) articlesBreakdown.composant2 += (a.quantite * a.prixUnitaire);
                    else if (name.includes('emballage')) articlesBreakdown.emballage += (a.quantite * a.prixUnitaire);
                });
            }
            const frName = o.fournisseur ? o.fournisseur.toUpperCase() : '';
            if (frName.includes('HAUT')) rangesBreakdown.HAUT += tot;
            else if (frName.includes('MOYEN')) rangesBreakdown.MOYEN += tot;
            else if (frName.includes('BAS')) rangesBreakdown.BAS += tot;
        });

        const fixedLabels = ["1 FEB", "1 MAR", "1 APR", "1 MAY", "1 JUN", "1 JUL", "18 JUL"];
        let cData = fixedLabels.map(label => ({ date: label, value: 0 }));

        orders.forEach(o => {
            if (o.createdAt) {
                const d = new Date(o.createdAt);
                const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
                const dateStr = `${d.getDate()} ${monthNames[d.getMonth()]}`;
                let amountToAdd = 0;
                if (activeFilter === "Tous") {
                    amountToAdd = o.total || 0;
                } else if (o.articles) {
                    o.articles.forEach(art => {
                        const artName = (art.nom || "").toLowerCase();
                        if (activeFilter === "Composant 1" && (artName.includes("composant1") || artName.includes("composant 1"))) amountToAdd += (art.quantite * art.prixUnitaire);
                        else if (activeFilter === "Composant 2" && (artName.includes("composant2") || artName.includes("composant 2"))) amountToAdd += (art.quantite * art.prixUnitaire);
                        else if (activeFilter === "Emballage" && artName.includes("emballage")) amountToAdd += (art.quantite * art.prixUnitaire);
                    });
                }
                const index = cData.findIndex(item => item.date === dateStr);
                if (index !== -1) cData[index].value += amountToAdd;
                else if (d.getMonth() >= 1 && d.getMonth() <= 6) cData.push({ date: dateStr, value: amountToAdd });
            }
        });

        cData.sort((a, b) => {
            const months = { "FEB": 1, "MAR": 2, "APR": 3, "MAY": 4, "JUN": 5, "JUL": 6 };
            const [dayA, monthA] = a.date.split(' ');
            const [dayB, monthB] = b.date.split(' ');
            return (months[monthA] || 0) - (months[monthB] || 0) || parseInt(dayA) - parseInt(dayB);
        });

        const formatCurrency = (val) => `$${(Number(val) || 0).toLocaleString()}`;

        const kpis = [
            {
                title: "Coût total des matières premières",
                value: formatCurrency(totalCost),
                trend: "▲ 3.3%",
                color: "blue",
                workshops: [
                    { name: "Composant 1", value: formatCurrency(articlesBreakdown.composant1) },
                    { name: "Composant 2", value: formatCurrency(articlesBreakdown.composant2) },
                    { name: "Emballage", value: formatCurrency(articlesBreakdown.emballage) },
                ],
                progress: totalCost > 0 ? 25 : 0
            },
            {
                title: "Achats par gamme de fournisseurs",
                value: formatCurrency(totalCost),
                trend: "▲ 1.2%",
                color: "yellow",
                workshops: [
                    { name: "Haut de gamme", value: formatCurrency(rangesBreakdown.HAUT) },
                    { name: "Moyen de gamme", value: formatCurrency(rangesBreakdown.MOYEN) },
                    { name: "Bas de gamme", value: formatCurrency(rangesBreakdown.BAS) },
                ],
                progress: totalCost > 0 ? 25 : 0
            },
            {
                title: "Coût moyen par commande",
                value: formatCurrency(orders.length > 0 ? (totalCost / orders.length) : 0),
                trend: "▼ 2.5%",
                color: "indigo",
                workshops: [
                    { name: "Dernière cmd", value: formatCurrency(orders.length > 0 ? orders[orders.length - 1].total : 0) },
                    { name: "Avant-dernière", value: formatCurrency(orders.length > 1 ? orders[orders.length - 2].total : 0) },
                    { name: "Moyenne / cmd", value: formatCurrency(orders.length > 0 ? Math.round(totalCost / orders.length) : 0) },
                ],
                progress: totalCost > 0 ? 25 : 0
            },
        ];

        const adviceItems = [];
        if (totalCost === 0) {
            adviceItems.push({ type: "danger", text: "Attention ! Vous n'avez effectué aucun achat. Vos stocks risquent d'être vides pour la production." });
        } else {
            adviceItems.push({ type: "success", text: "Excellent ! Vous assurez un approvisionnement régulier de matières pour l'entreprise." });
            if (rangesBreakdown.HAUT > rangesBreakdown.BAS && rangesBreakdown.HAUT > rangesBreakdown.MOYEN) adviceItems.push({ type: "success", text: "Votre stratégie privilégie la qualité en achetant majoritairement Haut de Gamme." });
            else if (rangesBreakdown.BAS > rangesBreakdown.HAUT) adviceItems.push({ type: "danger", text: "Prudence : Un excès d'achats Bas de Gamme pourrait impacter la satisfaction de vos clients." });
        }

        return {
            title: "Achat",
            chartTitle: "Historique des commandes",
            kpiData: kpis,
            chartData: cData,
            adviceItems,
            activeFilter,
            filterOptions: ["Tous", "Composant 1", "Composant 2", "Emballage"],
            onFilterChange: setActiveFilter
        };
    }, [orders, activeFilter]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col overflow-x-hidden font-['Inter']">
            <div className="flex-grow p-2 sm:p-4 lg:p-6">
                <div className="max-w-[1500px] mx-auto space-y-8">
                    {/* Grand Dashboard Intégré en haut */}
                    <Dashboard {...dashboardData} />

                    {/* Top Section - Besoin Achat (Full Width) */}
                    <div className="w-full">
                        <BesoinAchat />
                    </div>

                    {/* Middle Section - Grid Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left Side - Decisions Achat */}
                        <div className="h-full">
                            <DecisionAchat />
                        </div>

                        {/* Right Side - Assurance et Logiciels */}
                        <div className="h-full">
                            <Assurance />
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Tutorial Button */}
            <div className="max-w-[1500px] mx-auto w-full px-4 sm:px-6 lg:px-8 mt-6 mb-24">
                <div
                    onClick={() => setIsTutorielOpen(true)}
                    className="cursor-pointer"
                >
                    <TutorielAchat />
                </div>
            </div>

            <TutorielAchatModal
                isOpen={isTutorielOpen}
                onClose={() => setIsTutorielOpen(false)}
            />

            <ModuleChatbot
                moduleName="achat"
                title="Expert Achats Support"
                accentColor="#f97316"
                greeting="Bonjour ! Je vous assiste dans la gestion de vos fournisseurs et stocks."
            />
        </div>
    );
};


export default Achat;
