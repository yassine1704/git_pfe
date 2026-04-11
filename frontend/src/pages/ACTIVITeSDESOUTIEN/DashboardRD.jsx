import React, { useState, useEffect } from "react";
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
import statsService from "../../api/statsService";
import Group from "../../assets/images/Group.png";

// ---------------- MODAL UI COMPONENT (Defined Outside) ----------------
const KpiModal = ({ isOpen, onClose, type, kpi, kpiIndex, allChartData }) => {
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
                        <p className="text-gray-500 dark:text-slate-500 text-sm mt-1">
                            {kpiIndex === 0 ? "Nombre d'innovations lancées" : kpiIndex === 1 ? "Taux de réussite des projets R&D" : kpi.title}
                        </p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-[#2E3440] rounded-xl transition-colors text-gray-400">✕</button>
                </div>

                <div className="p-8">
                    {type === 'history' ? (
                        <div className="space-y-6 text-gray-900 dark:text-white font-bold">
                            <div className="h-64 sm:h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%" minHeight={250}>
                                    <LineChart data={allChartData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" className="dark:stroke-slate-800" />
                                        <XAxis dataKey="date" tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                                        <YAxis tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                                        <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                                        <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={4} dot={{r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff'}} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                                <p className="text-sm text-blue-700 dark:text-blue-400 font-medium">💡 Analyse : Suivi de l'évolution de la R&D au fil du temps.</p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="flex gap-4 p-6 bg-yellow-50 dark:bg-yellow-950/20 rounded-3xl border border-yellow-100 dark:border-yellow-900/40">
                                <div className="p-3 bg-yellow-100 dark:bg-yellow-900/40 rounded-2xl h-fit"><Lightbulb className="w-6 h-6 text-yellow-600" /></div>
                                <div className="space-y-3">
                                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">Optimisation R&D</h4>
                                    <p className="text-gray-600 dark:text-slate-400 leading-relaxed text-sm">
                                        Pour améliorer votre KPI, investissez davantage dans la formation de vos chercheurs et l'acquisition de technologies avancées.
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

function DashboardRD() {
    const [activeFilter, setActiveFilter] = useState("Tous");
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const [loading, setLoading] = useState(true);
    const [kpiData, setKpiData] = useState([]);
    const [adviceItems, setAdviceItems] = useState([]);
    const [allChartData, setAllChartData] = useState([]);
    const [displayChartData, setDisplayChartData] = useState([]);
    
    // KPI States
    const [openKpiMenu, setOpenKpiMenu] = useState(null);
    const [activeModal, setActiveModal] = useState(null);
    const [printingKpi, setPrintingKpi] = useState(null);

    const filterOptions = ["Tous", "Innovations", "Projets R&D"];

    const buildDisplayData = (rawData, filter) => {
        return rawData.map(item => ({
            date: item.date,
            value: item[filter] ?? 0
        }));
    };

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            try {
                const data = await statsService.getDashboardStats();
                setKpiData(data.kpiData || []);
                setAdviceItems(data.adviceItems || []);
                const chart = data.chartData || [];
                setAllChartData(chart);
                setDisplayChartData(buildDisplayData(chart, "Tous"));
            } catch (error) {
                console.error("Error fetching R&D stats:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    useEffect(() => {
        if (allChartData.length > 0) {
            setDisplayChartData(buildDisplayData(allChartData, activeFilter));
        }
    }, [activeFilter, allChartData]);

    const colors = {
        blue: { ring: "stroke-[#3B82F6]", bg: "stroke-blue-200", dot: "bg-[#3B82F6]" },
        yellow: { ring: "stroke-[#CA8A04]", bg: "stroke-yellow-200", dot: "bg-[#CA8A04]" },
        indigo: { ring: "stroke-[#3B82F6]", bg: "stroke-blue-100", dot: "bg-[#3B82F6]" },
    };

    const handlePrint = (kpi) => {
        setPrintingKpi(kpi);
        setTimeout(() => {
            window.print();
            setPrintingKpi(null);
        }, 500);
    };

    if (loading) {
        return (
            <div className="w-full h-80 flex flex-col items-center justify-center gap-4 bg-white rounded-2xl sm:rounded-[3rem] shadow-xl border border-gray-100 mb-8 mt-2">
                <div className="w-10 h-10 border-4 border-[#167ABC] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-400 text-sm font-medium">Chargement du dashboard R&D...</p>
            </div>
        );
    }

    return (
        <div className="w-full relative rounded-2xl sm:rounded-[3rem] overflow-hidden p-4 sm:p-10 bg-white shadow-xl border border-gray-100 mb-8 mt-2">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 text-left">Recherche & Développement</h1>
            
            {/* KPI EXPORT PRINT VIEW */}
            {printingKpi && (
                <div className="hidden kpi-print-area text-gray-950 bg-white p-8">
                    <h1 className="text-2xl font-bold mb-4">Rapport R&D - {printingKpi.title}</h1>
                    <p className="mb-6">Valeur Actuelle: <span className="font-bold">{printingKpi.value}</span> | Période: Trimestre en cours</p>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="py-2 text-gray-600 font-semibold">Catégorie</th>
                                <th className="py-2 text-right text-gray-600 font-semibold">Performances</th>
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

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                {/* ── LEFT : KPIs + Chart ── */}
                <div className="xl:col-span-3 flex flex-col gap-6">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {kpiData.map((kpi, kIdx) => (
                            <div key={kIdx} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
                                <div className="relative mb-2 w-full pr-4 flex justify-between">
                                    <h3 className="text-[10px] sm:text-[11px] lg:text-[10px] xl:text-[11px] font-bold text-gray-900 leading-tight whitespace-nowrap tracking-tighter overflow-hidden text-clip flex-1">
                                        {kIdx === 0 ? "Nombre d'innovations lancées" : kIdx === 1 ? "Taux de réussite des projets R&D" : kpi.title}
                                    </h3>
                                    <div className="relative">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setOpenKpiMenu(openKpiMenu === kIdx ? null : kIdx); }}
                                            className="text-gray-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-1"
                                        >
                                            <span className="text-xl leading-none block h-4">…</span>
                                        </button>

                                        {openKpiMenu === kIdx && (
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
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-xl sm:text-2xl font-bold text-gray-800">{kpi.value}</span>
                                </div>
                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-1 sm:gap-2 mt-2">
                                    <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0 mx-auto sm:mx-0">
                                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                            <circle cx="50" cy="50" r="40" fill="none" strokeWidth="8" className={colors[kpi.color]?.bg || colors.blue.bg} />
                                            <circle cx="50" cy="50" r="40" fill="none" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round" className={colors[kpi.color]?.ring || colors.blue.ring} />
                                        </svg>
                                    </div>
                                    <ul className="text-sm space-y-1.5 w-full pt-0.5 min-w-0 flex-1">
                                        {(kpi.workshops || []).map((workshop, j) => (
                                            <li key={j} className="flex items-center justify-between gap-1 w-full min-w-0">
                                                <div className="flex items-center gap-1 min-w-0 flex-1">
                                                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${colors[kpi.color]?.dot || colors.blue.dot}`}></span>
                                                    <span className="text-gray-600 text-[10px] md:text-[9px] lg:text-[10px] xl:text-[11px] leading-tight overflow-hidden text-ellipsis whitespace-nowrap">{workshop.name === 'Fonctionnalités' ? 'Fonctions.' : workshop.name}</span>
                                                </div>
                                                <span className={`font-bold text-[10px] xl:text-[11px] flex-shrink-0 text-right ${workshop.value?.includes('✓') ? 'text-green-600' : 'text-gray-900'}`}>
                                                    {workshop.value}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Chart */}
                    <div className="w-full bg-white rounded-xl border border-gray-200 p-6 flex flex-col shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-semibold text-gray-800 text-base">Performance R&amp;D</h2>
                            <div className="relative">
                                <div
                                    onClick={() => setShowFilterMenu(!showFilterMenu)}
                                    className="h-8 px-3 bg-gray-100 rounded-lg inline-flex justify-center items-center gap-2 cursor-pointer hover:bg-gray-200 transition-colors"
                                >
                                    <div className="text-gray-800 text-xs font-semibold">{activeFilter}</div>
                                    <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showFilterMenu ? 'rotate-180' : ''}`} />
                                </div>
                                {showFilterMenu && (
                                    <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-100 rounded-xl shadow-lg z-10 py-1">
                                        {filterOptions.map(opt => (
                                            <div
                                                key={opt}
                                                onClick={() => { setActiveFilter(opt); setShowFilterMenu(false); }}
                                                className={`px-4 py-2 text-sm cursor-pointer hover:bg-blue-50 hover:text-[#3B82F6] transition-colors ${activeFilter === opt ? 'font-bold text-[#3B82F6] bg-blue-50/50' : 'text-gray-700'}`}
                                            >
                                                {opt}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="w-full min-w-0 h-80 relative mt-4 min-h-[300px]">
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-50/30 to-transparent rounded-lg pointer-events-none"></div>
                            {displayChartData && displayChartData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%" minWidth={280} minHeight={300}>
                                    <LineChart data={displayChartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                        <defs>
                                            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.1" />
                                                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                                        <XAxis dataKey="date" tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={{ stroke: '#E5E7EB' }} tickLine={false} interval="preserveStartEnd" />
                                        <YAxis tick={{ fill: '#9CA3AF', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 'auto']} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                            formatter={(value) => [value, activeFilter]}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#3B82F6"
                                            strokeWidth={3}
                                            dot={{ r: 4, fill: '#3B82F6' }}
                                            activeDot={{ r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                                            animationDuration={800}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400 italic">Aucune donnée graphique disponible</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* ── RIGHT : Expert Advice ── */}
                <div className="xl:col-span-1">
                    <aside className="w-full bg-white border border-gray-200 rounded-xl p-5 space-y-4 shadow-sm h-full flex flex-col justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Conseils de l'expert</h2>
                            <div className="space-y-3 flex-grow">
                                {adviceItems.map((advice, adviceIdx) => (
                                    <div key={adviceIdx} className={`border rounded-xl p-4 text-sm flex items-start gap-3 ${advice.type === "success" ? "bg-green-50 text-green-800 border-green-100" :
                                        "bg-red-50 text-red-800 border-red-100"
                                        }`}>
                                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${advice.type === "success" ? 'bg-green-200' :
                                            'bg-red-200'
                                            }`}>
                                            {advice.type === "success"
                                                ? <CheckCircle className="w-5 h-5 text-green-700" />
                                                : <AlertCircle className="w-5 h-5 text-red-700" />
                                            }
                                        </div>
                                        <p className="leading-relaxed font-medium mt-1">{advice.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="h-40 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl flex items-center justify-center mt-6">
                            <img src={Group} alt="Expert Advice" className="h-full object-contain -my-4 drop-shadow-sm opacity-90 mix-blend-multiply" />
                        </div>
                    </aside>
                </div>
            </div>
            
            <KpiModal 
                isOpen={activeModal !== null} 
                onClose={() => setActiveModal(null)} 
                type={activeModal?.type} 
                kpi={activeModal?.kpi} 
                kpiIndex={kpiData.findIndex(k => k === activeModal?.kpi)}
                allChartData={allChartData}
            />
        </div>
    );
}

export default DashboardRD;
