import React, { useState, useEffect, useMemo } from 'react';
import RecruitmentPlanning from '../../Components/rd/RecruitmentPlanning';
import RDDecisions from '../../Components/rd/RDDecisions';
import PartnershipList from '../../Components/rd/PartnershipList';
import TutorielRD from './TutorielRD';
import TutorielRDModal from './TutorielRDModal';
import ModuleChatbot from '../../Components/ModuleChatbot/ModuleChatbot';
import Dashboard from '../../Components/dashboard/Dashboard';
import statsService from "../../api/statsService";

const RDDecision = () => {
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);
    
    // --- Dashboard logic starts here ---
    const [loading, setLoading] = useState(true);
    const [kpiRawData, setKpiRawData] = useState([]);
    const [adviceItems, setAdviceItems] = useState([]);
    const [allChartData, setAllChartData] = useState([]);
    const [activeFilter, setActiveFilter] = useState("Tous");

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            try {
                const data = await statsService.getDashboardStats();
                setKpiRawData(data.kpiData || []);
                setAdviceItems(data.adviceItems || []);
                setAllChartData(data.chartData || []);
            } catch (error) {
                console.error("Error fetching R&D stats:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const dashboardData = useMemo(() => {
        const cData = allChartData.map(item => ({
            date: item.date,
            value: item[activeFilter] ?? 0
        }));

        const kpis = kpiRawData.map((kpi, idx) => ({
            ...kpi,
            title: idx === 0 ? "Nombre d'innovations lancées" : idx === 1 ? "Taux de réussite des projets R&D" : kpi.title,
            workshops: kpi.workshops?.map(w => ({
                ...w,
                name: w.name === 'Fonctionnalités' ? 'Fonctions.' : w.name
            }))
        }));

        return {
            title: "Recherche & Développement",
            chartTitle: "Performance R&D",
            kpiData: kpis,
            chartData: cData,
            adviceItems,
            activeFilter,
            filterOptions: ["Tous", "Innovations", "Projets R&D"],
            onFilterChange: setActiveFilter,
            loading
        };
    }, [kpiRawData, allChartData, adviceItems, activeFilter, loading]);

    return (
        <div className="min-h-screen bg-transparent flex flex-col overflow-x-hidden font-['Inter']">
            <div className="flex-grow p-2 sm:p-4 lg:p-6">
                <div className="max-w-[1500px] mx-auto space-y-8">
                    {/* Top Section - Dashboard */}
                    <Dashboard {...dashboardData} />

                    {/* Middle Section - Recrutement R&D */}
                    <div className="w-full">
                        <RecruitmentPlanning />
                    </div>

                    {/* Bottom Section - Décisions + Partenariats */}
                    <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-stretch">
                        <div className="xl:col-span-3">
                            <RDDecisions />
                        </div>
                        <div className="xl:col-span-2">
                            <PartnershipList />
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
                    <TutorielRD />
                </div>
            </div>

            <TutorielRDModal
                isOpen={isTutorielOpen}
                onClose={() => setIsTutorielOpen(false)}
            />

            <ModuleChatbot 
                moduleName="rd" 
                title="Expert R&D Support" 
                accentColor="#8b5cf6" 
                greeting="Bonjour ! Des questions sur vos innovations ou vos technologies ?" 
            />
        </div>
    );
};


export default RDDecision;
