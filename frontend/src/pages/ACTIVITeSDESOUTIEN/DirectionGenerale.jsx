import React from "react";
import { CheckCircle, AlertCircle, ChevronDown, BarChart2, Lightbulb, Download } from "lucide-react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

import DecisionPanel from '../../Components/dashboard/DecisionPanel';
import InvestmentsPanel from '../../Components/dashboard/InvestmentsPanel';
import ModuleChatbot from '../../Components/ModuleChatbot/ModuleChatbot';
import rhService from "../../api/rhService";
import Dashboard from '../../Components/dashboard/Dashboard';

import TutorielRHModal from "./TutorielRHModal";

// ASSETS
import tuningIcon from "../../assets/icons/solar_tuning-2-linear.png";
import arrowDown from "../../assets/icons/arrow-down.png";
import Group from "../../assets/images/Group.png";
import Bill from "../../assets/icons/Bill.png";
import Unread from "../../assets/icons/Unread.png";

/* ------------------------------------------------------------------ */
/* Donut stroke color lookup                                            */
/* ------------------------------------------------------------------ */
const colors = {
    blue: { ring: "stroke-blue-500", bg: "stroke-blue-200", dot: "bg-blue-500" },
    yellow: { ring: "stroke-yellow-600", bg: "stroke-yellow-200", dot: "bg-yellow-600" },
    indigo: { ring: "stroke-indigo-500", bg: "stroke-indigo-200", dot: "bg-indigo-500" },
};

/* ------------------------------------------------------------------ */
/* Default (blank-slate) shapes returned before backend responds       */
/* ------------------------------------------------------------------ */
const ALL_DEPTS = ['Production', 'Commercial', 'R&D', 'Direction'];
const mockWorkshopsTurnover = ALL_DEPTS.map(name => ({ name, value: "$0" }));
const mockWorkshopsSatisfaction = ALL_DEPTS.map(name => ({ name, value: "0%" }));
const mockWorkshopsProductivity = ALL_DEPTS.map(name => ({ name, value: "Niveau 0" }));

const DEFAULT_KPIS = [
    { title: "Taux de Turnover", value: "$0", dashOffset: "120", color: "blue", workshops: mockWorkshopsTurnover },
    { title: "Taux de satisfaction des employés", value: "0%", dashOffset: "80", color: "yellow", workshops: mockWorkshopsSatisfaction },
    { title: "Taux de productivité", value: "0%", dashOffset: "40", color: "indigo", workshops: mockWorkshopsProductivity },
];

const DEPT_OPTIONS = ["Tous", "Production", "Commercial", "R&D", "Direction"];

/* ================================================================== */
function DirectionGenerale() {

    /* ---------- state ---------- */
    const [kpiData, setKpiData] = React.useState(DEFAULT_KPIS);
    const [adviceItems, setAdviceItems] = React.useState([]);
    const [originalChartData, setOriginalChartData] = React.useState([]);
    const [chartData, setChartData] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [activeFilter, setActiveFilter] = React.useState("Tous");
    const [showFilterMenu, setShowFilterMenu] = React.useState(false);
    const [isTutorielOpen, setIsTutorielOpen] = React.useState(false);

    // KPI UI STATES
    const [openKpiMenu, setOpenKpiMenu] = React.useState(null);
    const [activeModal, setActiveModal] = React.useState(null);
    const [printingKpi, setPrintingKpi] = React.useState(null);

    const handlePrint = (kpi) => {
        setPrintingKpi(kpi);
        setTimeout(() => {
            window.print();
            setPrintingKpi(null);
        }, 500);
    };

    // ---------------- MODAL UI COMPONENTS ----------------
    const KpiModal = ({ isOpen, onClose, type, kpi }) => {
        if (!isOpen || !kpi) return null;

        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 no-print">
                <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
                    onClick={onClose}
                />
                <div className="relative w-full max-w-2xl bg-white dark:bg-[#21252D] rounded-[2rem] border border-gray-100 dark:border-[#2E3440] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-gray-900 dark:text-white">
                    <div className="px-8 py-6 border-b border-gray-50 dark:border-[#2E3440] flex justify-between items-center">
                        <div>
                            <h2 className="text-xl font-extrabold flex items-center gap-3">
                                {type === 'history' ? <BarChart2 className="text-blue-500" /> : <Lightbulb className="text-yellow-500" />}
                                {type === 'history' ? 'Analyse Historique' : 'Conseils Stratégiques'}
                            </h2>
                            <p className="text-gray-500 dark:text-slate-500 text-sm mt-1">{kpi.title}</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-[#2E3440] rounded-xl transition-colors text-gray-400">✕</button>
                    </div>

                    <div className="p-8">
                        {type === 'history' ? (
                            <div className="space-y-6 text-gray-900 dark:text-white font-bold">
                                <div className="h-64 sm:h-80 w-full">
                                    <ResponsiveContainer width="100%" height="100%" minHeight={250}>
                                        <LineChart data={originalChartData}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" className="dark:stroke-slate-800" />
                                            <XAxis dataKey="date" tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                                            <YAxis tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                                            <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                                            <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={4} dot={{r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff'}} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                                    <p className="text-sm text-blue-700 dark:text-blue-400 font-medium">💡 Analyse : Surveillez l'évolution de vos indicateurs RH.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="flex gap-4 p-6 bg-yellow-50 dark:bg-yellow-950/20 rounded-3xl border border-yellow-100 dark:border-yellow-900/40">
                                    <div className="p-3 bg-yellow-100 dark:bg-yellow-900/40 rounded-2xl h-fit"><Lightbulb className="w-6 h-6 text-yellow-600" /></div>
                                    <div className="space-y-3">
                                        <h4 className="font-bold text-gray-900 dark:text-white text-lg">Optimisation RH</h4>
                                        <p className="text-gray-600 dark:text-slate-400 leading-relaxed text-sm">
                                            Pour améliorer votre KPI "{kpi.title}", envisagez de revoir votre politique RH ou d'améliorer les conditions de travail dans les départements clés.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    /* ---------- fetch ---------- */
    const fetchStats = React.useCallback(async () => {
        try {
            setLoading(true);
            const res = await rhService.getRHStats();
            const data = res.data?.data;
            if (!data) return;

            setKpiData(data.kpis || DEFAULT_KPIS);
            setAdviceItems(data.advice || []);
            setOriginalChartData(data.chartData || []);
            setChartData(data.chartData || []);
        } catch (err) {
            console.error("RH stats error:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    React.useEffect(() => { fetchStats(); }, [fetchStats]);

    /* ---------- filter ---------- */
    React.useEffect(() => {
        if (activeFilter === "Tous") {
            setChartData(originalChartData);
        } else {
            setChartData(originalChartData.filter(d => d.dept === activeFilter));
        }
    }, [activeFilter, originalChartData]);

    /* ================================================================ */
    /* UI                                                                 */
    /* ================================================================ */
    return (
        <div className="flex overflow-y-auto bg-slate-50 min-h-screen">
            <div className="w-full h-full p-4 sm:p-6 md:p-8 flex flex-col">

                {/* Dashboard RH Centralisé */}
                <Dashboard
                    title="Ressources Humaines"
                    chartTitle="Évolution de l'Effectif"
                    kpiData={kpiData}
                    chartData={chartData}
                    adviceItems={adviceItems}
                    activeFilter={activeFilter}
                    filterOptions={DEPT_OPTIONS}
                    onFilterChange={setActiveFilter}
                    loading={loading}
                />

                {/* ── BOTTOM : Decision & Investment panels ──────────── */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-[60%_40%] xl:grid-cols-[65%_35%] gap-8 items-stretch w-full">
                    <div className="w-full min-w-0">
                        <DecisionPanel refreshData={fetchStats} />
                    </div>
                    <div className="w-full min-w-0">
                        <InvestmentsPanel />
                    </div>
                </div>

                {/* Tutoriel */}
                <div className="mt-12 mb-4 w-full">
                    <div
                        onClick={() => setIsTutorielOpen(true)}
                        className="w-full h-16 sm:h-20 relative bg-[#1A73E8] rounded-2xl shadow-lg mx-auto flex justify-center items-center gap-4 cursor-pointer hover:bg-[#1557b0] transition-colors"
                    >
                        <img src={Bill} alt="Tutoriel" className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
                        <div className="text-white text-lg sm:text-xl font-bold">
                            Tutoriel Ressources Humaines
                        </div>
                        <img src={Unread} alt="Message" className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
                    </div>
                </div>

            <TutorielRHModal isOpen={isTutorielOpen} onClose={() => setIsTutorielOpen(false)} />
            
                <KpiModal 
                isOpen={activeModal !== null} 
                onClose={() => setActiveModal(null)} 
                type={activeModal?.type} 
                kpi={activeModal?.kpi}
            />

            <ModuleChatbot 
                moduleName="rh" 
                title="Expert RH Support" 
                accentColor="#ec4899" 
                greeting="Bonjour ! Je suis votre expert RH. Des questions sur le recrutement ou le climat social ?" 
            />

            </div>
        </div>
    );
}

export default DirectionGenerale;
