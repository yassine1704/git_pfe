import React, { useState, useEffect, useMemo } from 'react';
import Dashboard from '../../Components/dashboard/Dashboard';
import MarketingDashboard from '../../Components/marketing/Dashboard/MarketingDashboard';
import ModuleChatbot from '../../Components/ModuleChatbot/ModuleChatbot';
import TutorielMarketingModal from './TutorielMarketingModal';
import marketingService from '../../api/marketingService';
import Bill from '../../assets/icons/Bill.png';
import Unread from '../../assets/icons/Unread.png';

const Marketing = () => {
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState('Tous');
    const [decisions, setDecisions] = useState([]);
    const [refreshKey, setRefreshKey] = useState(0);

    // Charger les décisions marketing depuis le backend
    useEffect(() => {
        const load = async () => {
            try {
                const data = await marketingService.getDecisions();
                // L'API peut retourner { success, data } ou directement un tableau
                const list = Array.isArray(data) ? data : (data?.data || []);
                setDecisions(list);
            } catch (error) {
                console.error('Erreur chargement Dashboard Marketing:', error);
            }
        };
        load();
    }, [refreshKey]);

    // ---- KPIs Marketing calculés depuis les décisions backend ----
    const dashboardData = useMemo(() => {
        // Agréger toutes les campagnes de toutes les décisions confirmées
        const allCampaigns = decisions.flatMap(d =>
            d.details?.selectedCampaigns || []
        );

        const totalDecisions = decisions.length;
        const totalCost = decisions.reduce((s, d) => s + (d.details?.totalMonthlyCost || 0), 0);

        // KPI 1 — Notoriété moyenne
        const avgNotoriete = allCampaigns.length > 0
            ? (allCampaigns.reduce((s, c) => s + (c.notorietéContribution || 0), 0) / allCampaigns.length).toFixed(1)
            : 0;

        // KPI 2 — Taux de conversion moyen
        const avgConversion = allCampaigns.length > 0
            ? (allCampaigns.reduce((s, c) => s + (c.tauxAchat || 0), 0) / allCampaigns.length).toFixed(1)
            : 0;

        // KPI 3 — Portée totale (nb personnes exposées / mois)
        const totalReach = allCampaigns.reduce((s, c) => {
            const val = parseInt(c.nombrePersonnesExposeesParMois || 0);
            return s + (isNaN(val) ? 0 : val);
        }, 0);

        const formatReach = (val) => {
            if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
            if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
            return `${val}`;
        };

        // Campagnes par catégorie
        const byCategory = {};
        allCampaigns.forEach(c => {
            const cat = c.category || 'Autre';
            if (!byCategory[cat]) byCategory[cat] = 0;
            byCategory[cat]++;
        });
        const categoryWorkshops = Object.entries(byCategory).slice(0, 3).map(([name, count]) => ({
            name,
            value: `${count} campagne${count > 1 ? 's' : ''}`
        }));

        const kpiData = [
            {
                title: 'Notoriété de la Marque',
                value: `${avgNotoriete}%`,
                trend: avgNotoriete > 0 ? `▲ ${avgNotoriete}%` : '— Inactive',
                color: 'blue',
                workshops: categoryWorkshops.length > 0 ? categoryWorkshops : [
                    { name: 'Aucune campagne', value: '—' },
                    { name: 'Budget total', value: `${totalCost.toLocaleString()} TND` },
                    { name: 'Décisions', value: `${totalDecisions}` },
                ],
            },
            {
                title: 'Taux de Conversion Moyen',
                value: `${avgConversion}%`,
                trend: avgConversion > 5 ? '▲ Bon taux' : avgConversion > 0 ? '▼ À améliorer' : '— Non défini',
                color: 'yellow',
                workshops: allCampaigns.slice(0, 3).map((c, i) => ({
                    name: c.packName || `Campagne ${i + 1}`,
                    value: `${c.tauxAchat || 0}%`
                })).length > 0 ? allCampaigns.slice(0, 3).map((c, i) => ({
                    name: c.packName || `Campagne ${i + 1}`,
                    value: `${c.tauxAchat || 0}%`
                })) : [
                    { name: 'Digital', value: '—' },
                    { name: 'Terrain', value: '—' },
                    { name: 'Événementiel', value: '—' },
                ],
            },
            {
                title: 'Portée Mensuelle Totale',
                value: formatReach(totalReach),
                trend: totalReach > 0 ? '▲ En cours' : '— Aucune campagne',
                color: 'indigo',
                workshops: [
                    { name: 'Campagnes actives', value: `${allCampaigns.length}` },
                    { name: 'Décisions validées', value: `${totalDecisions}` },
                    { name: 'Coût mensuel total', value: `${totalCost.toLocaleString()} TND` },
                ],
            },
        ];

        // Graphique — portée par décision (chronologique)
        const fixedLabels = ['1 FEB', '1 MAR', '1 APR', '1 MAY', '1 JUN', '1 JUL', '18 JUL'];
        let chartData = fixedLabels.map(date => ({ date, value: 0 }));

        decisions.forEach(d => {
            if (d.createdAt) {
                const dt = new Date(d.createdAt);
                const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
                const label = `${dt.getDate()} ${monthNames[dt.getMonth()]}`;
                const campReach = (d.details?.selectedCampaigns || []).reduce((s, c) => {
                    const val = parseInt(c.nombrePersonnesExposeesParMois || c['Nombre_personnes_exposees_par_mois'] || 0);
                    return s + (isNaN(val) ? 0 : val);
                }, 0);

                const idx = chartData.findIndex(item => item.date === label);
                if (idx !== -1) {
                    chartData[idx].value += campReach;
                } else {
                    chartData.push({ date: label, value: campReach });
                }
            }
        });

        // Effectuer un tri chronologique si des nouvelles dates ont été ajoutées
        chartData.sort((a, b) => {
            const [dayA, monA] = a.date.split(' ');
            const [dayB, monB] = b.date.split(' ');
            if (monA !== monB) {
                const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
                return months.indexOf(monA) - months.indexOf(monB);
            }
            return parseInt(dayA) - parseInt(dayB);
        });

        // Conseils dynamiques
        const adviceItems = [];
        if (allCampaigns.length === 0) {
            adviceItems.push({ type: 'danger', text: 'Aucune campagne sélectionnée. Commencez par définir votre budget et choisir vos campagnes marketing.' });
            adviceItems.push({ type: 'danger', text: 'Sans investissement marketing, la notoriété de votre marque reste nulle face à la concurrence.' });
        } else {
            adviceItems.push({ type: 'success', text: `Excellent ! ${allCampaigns.length} campagne(s) active(s) avec une portée totale de ${formatReach(totalReach)} personnes/mois.` });
            if (parseFloat(avgNotoriete) > 30) {
                adviceItems.push({ type: 'success', text: 'Votre taux de notoriété est élevé. Continuez à investir dans des campagnes à forte portée.' });
            } else {
                adviceItems.push({ type: 'danger', text: 'La notoriété peut être améliorée. Envisagez des campagnes TV ou influenceurs.' });
            }
            if (totalCost > 50000) {
                adviceItems.push({ type: 'danger', text: 'Budget marketing élevé. Assurez-vous que le ROI justifie cet investissement.' });
            }
        }

        return {
            title: 'Marketing',
            chartTitle: 'Évolution de la portée mensuelle (personnes exposées)',
            kpiData,
            chartData,
            adviceItems,
            activeFilter,
            filterOptions: ['Tous', 'Notoriété', 'Conversion', 'Portée'],
            onFilterChange: setActiveFilter,
            totalGlo: allCampaigns.length,
        };
    }, [decisions, activeFilter]);

    const handleRefresh = () => setRefreshKey(prev => prev + 1);

    return (
        <div className="marketing-page-wrapper pt-16 flex flex-col min-h-screen overflow-x-hidden">
            <div className="flex-grow p-2 sm:p-4 lg:p-6">
                <div className="w-full max-w-7xl mx-auto space-y-8">

                    {/* Dashboard Principal Marketing */}
                    <Dashboard {...dashboardData} />

                    {/* Décisions & Campagnes Marketing */}
                    <MarketingDashboard onDecisionSaved={handleRefresh} />

                </div>
            </div>

            <br />
            <div className="px-2 sm:px-4 md:px-6 lg:px-8 mt-6 mb-24">
                <div
                    onClick={() => setIsTutorielOpen(true)}
                    className="w-full max-w-[1707px] h-16 sm:h-20 relative bg-[#167ABC] rounded-2xl shadow-lg flex justify-center items-center cursor-pointer hover:opacity-90 transition-all active:scale-[0.99] mx-auto overflow-hidden group"
                >
                    <div className="flex items-center gap-3.5 relative z-10 px-4 text-center">
                        <img src={Bill} alt="Bill icon" className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
                        <div className="text-white text-sm sm:text-lg md:text-xl font-bold font-['Inter'] leading-tight uppercase">
                            Tutoriel Marketing
                        </div>
                        <img src={Unread} alt="Unread icon" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
                    </div>
                </div>
            </div>

            <TutorielMarketingModal isOpen={isTutorielOpen} onClose={() => setIsTutorielOpen(false)} />

            <ModuleChatbot
                moduleName="marketing"
                title="Expert Marketing Support"
                accentColor="#f59e0b"
                greeting="Bonjour ! Je suis votre conseiller Marketing. Besoin d'aide pour vos campagnes ou votre budget ?"
            />
        </div>
    );
};

export default Marketing;
