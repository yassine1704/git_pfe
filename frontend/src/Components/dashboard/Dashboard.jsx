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

// ASSETS
import Group from "../../assets/images/Group.png";

const defaultColors = {
    blue: { ring: "stroke-[#167ABC]", bg: "stroke-blue-200", dot: "bg-[#167ABC]" },
    yellow: { ring: "stroke-yellow-600", bg: "stroke-yellow-200", dot: "bg-yellow-600" },
    indigo: { ring: "stroke-[#167ABC]", bg: "stroke-blue-100", dot: "bg-[#167ABC]" },
};

function Dashboard({
    title = "Tableau de Bord",
    kpiData = [],
    chartData = [],
    adviceItems = [],
    chartTitle = "Évolution",
    activeFilter = "Tous",
    filterOptions = ["Tous"],
    onFilterChange = () => { },
    colors = defaultColors,
    totalGlo = 0
}) {
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const [openKpiMenu, setOpenKpiMenu] = useState(null);
    const [activeModal, setActiveModal] = useState(null);
    const [printingKpi, setPrintingKpi] = useState(null);

    useEffect(() => {
        if (printingKpi) {
            window.print();
            setPrintingKpi(null);
        }
    }, [printingKpi]);

    const KpiModal = ({ isOpen, onClose, type, kpi }) => {
        if (!isOpen || !kpi) return null;

        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 no-print">
                <div
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
                    onClick={onClose}
                />
                <div className="relative w-full max-w-2xl bg-white dark:bg-[#21252D] rounded-[2rem] border border-gray-100 dark:border-[#2E3440] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-gray-900 dark:text-white">
                    <div className="px-8 py-6 border-b border-gray-50 dark:border-[#2E3440] flex justify-between items-center text-gray-900 dark:text-white">
                        <div>
                            <h2 className="text-xl font-extrabold flex items-center gap-3">
                                {type === 'history' ? <BarChart2 className="text-blue-600" /> : <Lightbulb className="text-yellow-500" />}
                                {type === 'history' ? 'Historique détaillé' : 'Conseils stratégiques'}
                            </h2>
                            <p className="text-gray-500 dark:text-slate-500 text-sm mt-1">{kpi.title}</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-[#2E3440] rounded-xl transition-colors text-gray-400">✕</button>
                    </div>

                    <div className="p-8 text-gray-900 dark:text-gray-100">
                        {type === 'history' ? (
                            <div className="space-y-6">
                                <div className="h-64 sm:h-80 w-full text-gray-900 dark:text-white">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={chartData}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" className="dark:stroke-slate-800" />
                                            <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                            <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                            <Line type="monotone" dataKey="value" stroke="#167ABC" strokeWidth={4} dot={{ r: 6, fill: '#167ABC', strokeWidth: 2, stroke: '#fff' }} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                                    <p className="text-sm text-blue-700 dark:text-blue-400 font-medium">💡 Analyse : Les investissements influencent directement ce KPI.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="flex gap-4 p-6 bg-yellow-50 dark:bg-yellow-950/20 rounded-3xl border border-yellow-100 dark:border-yellow-900/40">
                                    <div className="p-3 bg-yellow-100 dark:bg-yellow-900/40 rounded-2xl h-fit"><Lightbulb className="w-6 h-6 text-yellow-600" /></div>
                                    <div className="space-y-3">
                                        <h4 className="font-bold text-gray-900 dark:text-white">Optimisation Stratégique</h4>
                                        <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                                            Pour optimiser votre score de <span className="font-bold text-gray-900 dark:text-white">"{kpi.title}"</span>,
                                            renforcez les investissements de manière ciblée.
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

    return (
        <div className="w-full relative rounded-2xl sm:rounded-[3rem] overflow-hidden p-3.5 sm:p-6 lg:p-10 bg-white dark:bg-[#1A1D23] shadow-xl border border-gray-100 dark:border-[#2E3440] mb-8 mt-2 transition-colors duration-300">
            {title && <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 text-left">{title}</h1>}

            {printingKpi && (
                <div className="hidden kpi-print-area text-gray-950 bg-white p-8">
                    <h1 className="text-2xl font-bold mb-4">Rapport - {printingKpi.title}</h1>
                    <p className="mb-6">Valeur actuelle: <span className="font-bold">{printingKpi.value}</span></p>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="py-2 text-gray-600 font-semibold">Indicateur / Composant</th>
                                <th className="py-2 text-right text-gray-600 font-semibold">Valeur</th>
                            </tr>
                        </thead>
                        <tbody>
                            {printingKpi.workshops && printingKpi.workshops.map((w, idx) => (
                                <tr key={idx} className="border-b border-gray-100">
                                    <td className="py-3 text-gray-800">{w.name}</td>
                                    <td className="py-3 text-right font-bold text-blue-600">{w.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-10 pt-6 border-t border-gray-200 text-xs text-gray-400 italic">
                        Généré par BIZ-LTE Strategic Suite le {new Date().toLocaleDateString()}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

                <div className="xl:col-span-3 space-y-6">
                    {kpiData && kpiData.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {kpiData.map((kpi, i) => (
                                <div key={i} className="bg-white dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl p-3 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                                    <div className="flex justify-between mb-2 relative">
                                        <h3 className="text-[10px] sm:text-xs lg:text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight min-h-[2rem] sm:min-h-[2.5rem] flex items-center">{kpi.title}</h3>
                                        <div className="relative">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setOpenKpiMenu(openKpiMenu === i ? null : i); }}
                                                className="text-gray-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-1"
                                            >
                                                <span className="text-xl leading-none block h-4">…</span>
                                            </button>

                                            {openKpiMenu === i && (
                                                <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-[#21252D] border border-gray-100 dark:border-[#2E3440] rounded-xl shadow-xl z-50 py-1.5 animate-in fade-in slide-in-from-top-2 duration-200">
                                                    <button
                                                        onClick={() => { setActiveModal({ type: 'history', kpi }); setOpenKpiMenu(null); }}
                                                        className="w-full px-4 py-2 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2.5 transition-colors"
                                                    >
                                                        <BarChart2 className="w-4 h-4" /> Historique détaillé
                                                    </button>
                                                    <button
                                                        onClick={() => { setActiveModal({ type: 'advice', kpi }); setOpenKpiMenu(null); }}
                                                        className="w-full px-4 py-2 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2.5 transition-colors"
                                                    >
                                                        <Lightbulb className="w-4 h-4" /> Conseils stratégiques
                                                    </button>
                                                    <div className="my-1 border-t border-gray-50 dark:border-[#2E3440]"></div>
                                                    <button
                                                        onClick={() => { setPrintingKpi(kpi); setOpenKpiMenu(null); }}
                                                        className="w-full px-4 py-2 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2.5 transition-colors"
                                                    >
                                                        <Download className="w-4 h-4" /> Exporter le KPI (PDF)
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                                        <span className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-white leading-none">{kpi.value}</span>
                                        {kpi.trend && (
                                            <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full font-semibold whitespace-nowrap leading-none">{kpi.trend}</span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2 sm:gap-3 mt-auto">
                                        <div className="relative w-12 h-12 sm:w-16 sm:h-16 flex-shrink-0">
                                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                                <circle cx="50" cy="50" r="40" fill="none" strokeWidth="10" className={`${colors[kpi.color || 'blue']?.bg || colors.blue.bg} dark:stroke-slate-800`} />
                                                <circle cx="50" cy="50" r="40" fill="none" strokeWidth="10" strokeDasharray="251.2" strokeDashoffset={totalGlo > 0 || kpi.value !== "0" ? "62.8" : "251.2"} strokeLinecap="round" className={colors[kpi.color || 'blue']?.ring || colors.blue.ring} />
                                            </svg>
                                        </div>
                                        <ul className="text-[10px] sm:text-sm space-y-1.5 sm:space-y-2 flex-1 min-w-0">
                                            {kpi.workshops && kpi.workshops.map((workshop, j) => (
                                                <li key={j} className="flex items-center justify-between gap-2 min-w-0">
                                                    <div className="flex items-center gap-2 min-w-0">
                                                        <span className={`w-2 h-2 rounded-full ${colors[kpi.color || 'blue']?.dot || colors.blue.dot} flex-shrink-0`}></span>
                                                        <span className="text-gray-600 dark:text-slate-400 truncate leading-tight">{workshop.name}</span>
                                                    </div>
                                                    <span className="font-semibold text-gray-900 dark:text-gray-200 whitespace-nowrap ml-auto">{workshop.value}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {chartData && chartData.length > 0 && (
                        <div className="bg-white dark:bg-[#21252D] rounded-xl border border-gray-200 dark:border-[#2E3440] p-6 flex flex-col shadow-sm transition-all duration-300">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-semibold text-gray-800 dark:text-gray-100 text-base">{chartTitle}</h2>

                                {filterOptions && filterOptions.length > 0 && (
                                    <div className="relative">
                                        <div
                                            onClick={() => setShowFilterMenu(!showFilterMenu)}
                                            className="h-8 px-3 bg-gray-100 dark:bg-[#272B35] rounded-lg inline-flex justify-center items-center gap-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-[#31364A] transition-colors"
                                        >
                                            <div className="text-gray-800 dark:text-gray-200 text-xs font-semibold">{activeFilter === "Tous" ? "Filtrer" : activeFilter}</div>
                                            <ChevronDown className="w-4 h-4 text-gray-500 dark:text-slate-400" />
                                        </div>

                                        {showFilterMenu && (
                                            <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-[#21252D] border border-gray-100 dark:border-[#2E3440] rounded-xl shadow-lg z-10 py-1">
                                                {filterOptions.map(opt => (
                                                    <div
                                                        key={opt}
                                                        onClick={() => { onFilterChange(opt); setShowFilterMenu(false); }}
                                                        className={`px-4 py-2 text-sm cursor-pointer hover:bg-blue-50 dark:hover:bg-[#272B35] hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${activeFilter === opt ? 'font-bold text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-[#272B35]' : 'text-gray-700 dark:text-[#8B95A5]'}`}
                                                    >
                                                        {opt}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="w-full h-80 relative mt-4">
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-50/30 dark:from-blue-900/10 to-transparent rounded-lg pointer-events-none"></div>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                                        <defs>
                                            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.1" />
                                                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-slate-800" vertical={false} />
                                        <XAxis
                                            dataKey="date"
                                            tick={{ fill: '#9CA3AF', fontSize: 10 }}
                                            axisLine={{ stroke: '#E5E7EB' }}
                                            className="dark:axis-line-slate"
                                            tickLine={false}
                                            interval={0}
                                        />
                                        <YAxis
                                            tick={{ fill: '#9CA3AF', fontSize: 10 }}
                                            axisLine={false}
                                            tickLine={false}
                                            tickFormatter={(val) => val >= 1000 ? `${val / 1000}k` : val}
                                            domain={[0, 'auto']}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: 'rgba(33,37,45,0.96)', border: '1px solid #2E3440',
                                                borderRadius: '8px', padding: '8px 12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
                                            }}
                                            labelStyle={{ color: '#E8ECF0', fontWeight: 600 }}
                                            itemStyle={{ color: '#3B82F6' }}
                                        />
                                        <Line
                                            type="linear"
                                            dataKey="value"
                                            name="Valeur"
                                            stroke="#167ABC"
                                            strokeWidth={3}
                                            dot={false}
                                            activeDot={{ r: 6, fill: '#167ABC', strokeWidth: 2, stroke: '#fff' }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                </div>

                {adviceItems && adviceItems.length > 0 && (
                    <aside className="xl:col-span-1 bg-white dark:bg-[#21252D] border border-gray-100 dark:border-[#2E3440] rounded-xl p-5 space-y-4 shadow-sm flex flex-col transition-all duration-300">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">Conseils de l'expert</h2>
                        <div className="space-y-3 overflow-y-auto pr-1 flex-1">
                            {adviceItems.map((advice, i) => {
                                const isSuccess = advice.type === "success";
                                const styles = isSuccess
                                    ? "bg-green-50 dark:bg-green-950/20 text-green-800 dark:text-green-400 border-green-100 dark:border-green-900/30"
                                    : "bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-400 border-red-100 dark:border-red-900/30";
                                return (
                                    <div key={i} className={`border rounded-xl p-4 text-xs flex items-start gap-3 transition-colors ${styles}`}>
                                        <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${isSuccess ? 'bg-green-200 dark:bg-green-900/40' : 'bg-red-200 dark:bg-red-900/40'}`}>
                                            {isSuccess ? <CheckCircle className="w-4 h-4 text-green-700 dark:text-green-400" /> : <AlertCircle className="w-4 h-4 text-red-700 dark:text-red-400" />}
                                        </div>
                                        <p className="leading-relaxed font-medium pt-0.5">{advice.text}</p>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="h-40 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-[#272B35] dark:to-[#1A1D23] border border-blue-100 dark:border-[#2E3440] rounded-xl flex items-center justify-center mt-4">
                            <img src={Group} alt="Conseils" className="h-[90%] object-contain drop-shadow-sm opacity-90 dark:opacity-70" />
                        </div>
                    </aside>
                )}

            </div>
            <KpiModal isOpen={!!activeModal} onClose={() => setActiveModal(null)} type={activeModal?.type} kpi={activeModal?.kpi} />
        </div>
    );
}

export default Dashboard;