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
import rhService from "../../api/rhService";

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

                {/* Header */}
                <div className="pb-5 flex justify-between items-center">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Ressources Humaines
                    </h1>
                    {loading && (
                        <span className="text-xs text-blue-500 animate-pulse font-medium">
                            Chargement…
                        </span>
                    )}
                </div>

                {/* KPI EXPORT PRINT VIEW */}
                {printingKpi && (
                    <div className="hidden kpi-print-area text-gray-950 bg-white p-8">
                        <h1 className="text-2xl font-bold mb-4">Rapport RH - {printingKpi.title}</h1>
                        <p className="mb-6">Valeur Actuelle: <span className="font-bold">{printingKpi.value}</span> | Période: Trimestre en cours</p>
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-2 text-gray-600 font-semibold">Département</th>
                                    <th className="py-2 text-right text-gray-600 font-semibold">Indicateur</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(printingKpi.workshops || []).map((w, idx) => (
                                    <tr key={idx} className="border-b border-gray-100">
                                        <td className="py-3 text-gray-800">{w.name}</td>
                                        <td className="py-3 text-right font-bold text-blue-600">{w.value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="mt-10 pt-6 border-t border-gray-200 text-xs text-gray-400 italic">
                            Document certifié par le système BIZ-LTE Strategic Management
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">

                    {/* ── LEFT : KPIs + Chart ───────────────────────────── */}
                    <div className="xl:col-span-2 space-y-4 sm:space-y-6">

                        {/* KPI CARDS */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
                            {kpiData.map((kpi, i) => (
                                <div
                                    key={i}
                                    className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 hover:shadow-md transition-shadow"
                                >
                                    {/* Title row */}
                                    <div className="flex justify-between mb-2 gap-2 relative">
                                        <h3 className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight flex-1 break-words">
                                            {kpi.title}
                                        </h3>
                                        <div className="relative">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setOpenKpiMenu(openKpiMenu === i ? null : i); }}
                                                className="text-gray-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-1"
                                            >
                                                <span className="text-xl leading-none block h-4">…</span>
                                            </button>

                                            {openKpiMenu === i && (
                                                <>
                                                    <div className="fixed inset-0 z-40" onClick={(e) => { e.stopPropagation(); setOpenKpiMenu(null); }} />
                                                    <div className="absolute right-0 top-6 mt-2 w-56 bg-white dark:bg-[#2A2F3A] rounded-2xl shadow-xl border border-gray-100 dark:border-[#373E4A] py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                                        <button onClick={() => { setActiveModal({ type: 'history', kpi }); setOpenKpiMenu(null); }} className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-[#323844] flex items-center gap-3 text-gray-700 dark:text-slate-300 font-medium transition-colors">
                                                            <BarChart2 className="w-4 h-4 text-blue-500" /> Historique détaillé
                                                        </button>
                                                        <button onClick={() => { setActiveModal({ type: 'advice', kpi }); setOpenKpiMenu(null); }} className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-[#323844] flex items-center gap-3 text-gray-700 dark:text-slate-300 font-medium transition-colors">
                                                            <Lightbulb className="w-4 h-4 text-yellow-500" /> Conseils stratégiques
                                                        </button>
                                                        <div className="h-px bg-gray-100 dark:bg-[#373E4A] my-1 mx-3" />
                                                        <button onClick={() => { handlePrint(kpi); setOpenKpiMenu(null); }} className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 dark:hover:bg-[#323844] flex items-center gap-3 text-gray-700 dark:text-slate-300 font-medium transition-colors">
                                                            <Download className="w-4 h-4 text-emerald-500" /> Exporter le KPI (PDF)
                                                        </button>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* Main value */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="text-2xl sm:text-3xl font-bold text-gray-800">
                                            {kpi.value}
                                        </span>
                                        <div className="flex items-center gap-1 bg-green-100 text-green-600 px-2.5 py-1 rounded-full text-[10px] font-bold">
                                            <span>▲</span>
                                            <span>3.3%</span>
                                        </div>
                                    </div>

                                    {/* Donut + workshop list */}
                                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2">

                                        {/* Donut — offset comes from backend */}
                                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0">
                                            <svg
                                                className="w-full h-full transform -rotate-90"
                                                viewBox="0 0 100 100"
                                            >
                                                <circle
                                                    cx="50" cy="50" r="40"
                                                    fill="none" strokeWidth="8"
                                                    className={colors[kpi.color].bg}
                                                />
                                                <circle
                                                    cx="50" cy="50" r="40"
                                                    fill="none" strokeWidth="8"
                                                    strokeDasharray="251.2"
                                                    strokeDashoffset={kpi.dashOffset}
                                                    strokeLinecap="round"
                                                    className={colors[kpi.color].ring}
                                                />
                                            </svg>
                                        </div>

                                        {/* Workshop / dept breakdown */}
                                        <ul className="text-xs sm:text-sm space-y-1.5 w-full flex-1">
                                            {kpi.workshops.length === 0 ? (
                                                <li className="text-gray-400 italic text-xs">
                                                    Aucune décision enregistrée
                                                </li>
                                            ) : (
                                                kpi.workshops.map((w, j) => (
                                                    <li
                                                        key={j}
                                                        className="flex items-center justify-between gap-1.5"
                                                    >
                                                        <div className="flex items-center gap-1.5 flex-1 min-w-0">
                                                            <span
                                                                className={`w-1.5 h-1.5 rounded-full ${colors[kpi.color].dot} flex-shrink-0`}
                                                            />
                                                            <span className="text-gray-500 truncate text-[11px] sm:text-xs min-w-0">
                                                                {w.name}
                                                            </span>
                                                        </div>
                                                        <span className="font-bold text-gray-700 whitespace-nowrap flex-shrink-0 text-[11px] sm:text-xs">
                                                            {w.value}
                                                        </span>
                                                    </li>
                                                ))
                                            )}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CHART */}
                        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6 w-full">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-semibold text-gray-800 text-sm sm:text-base">
                                    Évolution de l'Effectif
                                </h2>

                                {/* Filter button */}
                                <div className="relative">
                                    <div
                                        onClick={() => setShowFilterMenu(v => !v)}
                                        className="h-9 px-3.5 bg-gray-100 rounded-lg inline-flex justify-center items-center gap-3.5 cursor-pointer hover:bg-gray-200 transition-colors"
                                    >
                                        <img src={tuningIcon} alt="filter" className="w-5 h-5 object-contain" />
                                        <div className="text-gray-800 text-sm font-semibold leading-5 text-nowrap">
                                            {activeFilter === "Tous" ? "Filtrer" : activeFilter}
                                        </div>
                                        <ChevronDown className="w-5 h-5 text-gray-500" />
                                    </div>

                                    {showFilterMenu && (
                                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-50 py-1">
                                            {DEPT_OPTIONS.map(opt => (
                                                <div
                                                    key={opt}
                                                    onClick={() => { setActiveFilter(opt); setShowFilterMenu(false); }}
                                                    className={`px-4 py-2.5 text-sm cursor-pointer hover:bg-blue-50 hover:text-blue-600 transition-colors ${activeFilter === opt
                                                        ? "font-bold text-blue-600 bg-blue-50/50"
                                                        : "text-gray-700"
                                                        }`}
                                                >
                                                    {opt}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="w-full h-64 sm:h-72 md:h-80 relative">
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-50/30 to-transparent rounded-lg pointer-events-none" />
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart
                                        data={chartData}
                                        margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
                                    >
                                        <defs>
                                            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.1" />
                                                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                                        <XAxis
                                            dataKey="date"
                                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
                                            axisLine={{ stroke: '#E5E7EB' }}
                                            tickLine={false}
                                            interval="preserveStartEnd"
                                        />
                                        <YAxis
                                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: '#fff',
                                                border: '1px solid #e5e7eb',
                                                borderRadius: '8px',
                                                padding: '8px 12px',
                                                boxShadow: '0 4px 6px -1px rgba(0,0,0,.1)'
                                            }}
                                            labelStyle={{ color: '#374151', fontWeight: 600 }}
                                        />
                                        <Line
                                            type="linear"
                                            dataKey="value"
                                            stroke="#3B82F6"
                                            strokeWidth={2.5}
                                            dot={false}
                                            activeDot={{ r: 5, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT : Expert advice ────────────────────────── */}
                    <div className="xl:col-span-1">
                        <aside className="bg-white border border-gray-200 rounded-xl p-5 space-y-4 h-fit w-full">
                            <h2 className="text-lg font-bold text-gray-900">Conseils de l'expert</h2>

                            {adviceItems.length === 0 && !loading && (
                                <p className="text-xs text-gray-400 italic">
                                    Enregistrez une décision RH pour recevoir des conseils.
                                </p>
                            )}

                            {adviceItems.map((advice, i) => {
                                const ok = advice.type === "success";
                                return (
                                    <div
                                        key={i}
                                        className={`border rounded-lg p-3 sm:p-4 text-xs sm:text-sm flex items-start gap-2 sm:gap-3 ${ok
                                            ? "bg-green-50 text-green-800 border-green-100"
                                            : "bg-red-50  text-red-800  border-red-100"
                                            }`}
                                    >
                                        <div
                                            className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center ${ok ? "bg-green-100" : "bg-red-100"
                                                }`}
                                        >
                                            {ok
                                                ? <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-800" />
                                                : <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-800" />
                                            }
                                        </div>
                                        <p className="leading-relaxed flex-1">{advice.text}</p>
                                    </div>
                                );
                            })}

                            <div className="h-40 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center">
                                <img src={Group} alt="Expert" />
                            </div>
                        </aside>
                    </div>

                </div>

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

            </div>
        </div>
    );
}

export default DirectionGenerale;
