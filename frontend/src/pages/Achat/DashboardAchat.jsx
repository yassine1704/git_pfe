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
import achatService from "../../api/achatService";
import Group from "../../assets/images/Group.png";

function DashboardAchat() {
    const [openKpiMenu, setOpenKpiMenu] = useState(null);
    const [orders, setOrders] = useState([]);
    const [activeFilter, setActiveFilter] = useState("Tous");
    const [showFilterMenu, setShowFilterMenu] = useState(false);
    const [activeModal, setActiveModal] = useState(null);
    const [printingKpi, setPrintingKpi] = useState(null);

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

    useEffect(() => {
        if (printingKpi) {
            window.print();
            setPrintingKpi(null);
        }
    }, [printingKpi]);

    // ---------------- LOGIQUE DYNAMIQUE DES DONNÉES ----------------
    let totalCost = 0;
    let articlesBreakdown = { composant1: 0, composant2: 0, emballage: 0 };
    let rangesBreakdown = { HAUT: 0, MOYEN: 0, BAS: 0 };
    let dateMap = {};

    orders.forEach(o => {
        const tot = o.total || 0;
        totalCost += tot;

        // Breakdown Articles
        if (o.articles && o.articles.length > 0) {
            o.articles.forEach(a => {
                const name = a.nom.toLowerCase();
                if (name.includes('composant1') || name.includes('composant 1')) articlesBreakdown.composant1 += (a.quantite * a.prixUnitaire);
                else if (name.includes('composant2') || name.includes('composant 2')) articlesBreakdown.composant2 += (a.quantite * a.prixUnitaire);
                else if (name.includes('emballage')) articlesBreakdown.emballage += (a.quantite * a.prixUnitaire);
            });
        }

        // Breakdown Range
        const frName = o.fournisseur ? o.fournisseur.toUpperCase() : '';
        if (frName.includes('HAUT')) rangesBreakdown.HAUT += tot;
        else if (frName.includes('MOYEN')) rangesBreakdown.MOYEN += tot;
        else if (frName.includes('BAS')) rangesBreakdown.BAS += tot;

        // Graph Timeline
        if (o.createdAt) {
            const d = new Date(o.createdAt);
            const day = d.getDate();
            const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
            const dateStr = `${day} ${monthNames[d.getMonth()]}`;

            if (!dateMap[dateStr]) dateMap[dateStr] = 0;
            dateMap[dateStr] += tot;
        }
    });

    // ---------------- LOGIQUE AXE X (FIXE 1 FEB - 18 JUL) ----------------
    const fixedLabels = ["1 FEB", "1 MAR", "1 APR", "1 MAY", "1 JUN", "1 JUL", "18 JUL"];
    let chartData = fixedLabels.map(label => ({ date: label, value: 0 }));

    orders.forEach(o => {
        if (o.createdAt) {
            const d = new Date(o.createdAt);
            const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
            const day = d.getDate();
            const month = monthNames[d.getMonth()];
            const dateStr = `${day} ${month}`;

            let amountToAdd = 0;
            if (activeFilter === "Tous") {
                amountToAdd = o.total || 0;
            } else {
                if (o.articles) {
                    o.articles.forEach(art => {
                        const artName = art.nom.toLowerCase();
                        if (activeFilter === "Composant 1" && (artName.includes("composant1") || artName.includes("composant 1"))) {
                            amountToAdd += (art.quantite * art.prixUnitaire);
                        } else if (activeFilter === "Composant 2" && (artName.includes("composant2") || artName.includes("composant 2"))) {
                            amountToAdd += (art.quantite * art.prixUnitaire);
                        } else if (activeFilter === "Emballage" && artName.includes("emballage")) {
                            amountToAdd += (art.quantite * art.prixUnitaire);
                        }
                    });
                }
            }

            const index = chartData.findIndex(item => item.date === dateStr);
            if (index !== -1) {
                chartData[index].value += amountToAdd;
            } else {
                if (d.getMonth() >= 1 && d.getMonth() <= 6) { // Feb (1) to July (6)
                    chartData.push({ date: dateStr, value: amountToAdd });
                }
            }
        }
    });

    chartData.sort((a, b) => {
        const months = { "FEB": 1, "MAR": 2, "APR": 3, "MAY": 4, "JUN": 5, "JUL": 6 };
        const [dayA, monthA] = a.date.split(' ');
        const [dayB, monthB] = b.date.split(' ');
        if (months[monthA] !== months[monthB]) return months[monthA] - months[monthB];
        return parseInt(dayA) - parseInt(dayB);
    });

    const formatCurrency = (val) => `$${(Number(val) || 0).toLocaleString()}`;

    const kpiData = [
        {
            title: "Coût moyen des matières premières",
            value: formatCurrency(totalCost), // this represents the total cost overall
            color: "blue",
            workshops: [
                { name: "Composant 1", value: formatCurrency(articlesBreakdown.composant1) },
                { name: "Composant 2", value: formatCurrency(articlesBreakdown.composant2) },
                { name: "Emballage", value: formatCurrency(articlesBreakdown.emballage) },
            ],
        },
        {
            title: "Taux de livraisons à temps",
            value: formatCurrency(totalCost),
            color: "yellow",
            workshops: [
                { name: "Haut de gamme", value: formatCurrency(rangesBreakdown.HAUT) },
                { name: "Moyen de gamme", value: formatCurrency(rangesBreakdown.MOYEN) },
                { name: "Bas de gamme", value: formatCurrency(rangesBreakdown.BAS) },
            ],
        },
        {
            title: "Taux de réduction des coûts d'achat",
            value: formatCurrency(orders.length > 0 ? (totalCost / orders.length) : 0),
            color: "indigo",
            workshops: [
                { name: "Dernière cmd", value: formatCurrency(orders.length > 0 ? orders[orders.length - 1].total : 0) },
                { name: "Avant-dernière", value: formatCurrency(orders.length > 1 ? orders[orders.length - 2].total : 0) },
                { name: "Moyenne / cmd", value: formatCurrency(orders.length > 0 ? Math.round(totalCost / orders.length) : 0) },
            ],
        },
    ];

    const adviceItems = [];
    if (totalCost === 0) {
        adviceItems.push({ type: "danger", text: "Attention ! Vous n'avez effectué aucun achat. Vos stocks risquent d'être vides pour la production." });
    } else {
        adviceItems.push({ type: "success", text: "Excellent ! Vous assurez un approvisionnement régulier de matières pour l'entreprise." });
        if (rangesBreakdown.HAUT > rangesBreakdown.BAS && rangesBreakdown.HAUT > rangesBreakdown.MOYEN) {
            adviceItems.push({ type: "success", text: "Votre stratégie privilégie la qualité en achetant majoritairement Haut de Gamme." });
        } else if (rangesBreakdown.BAS > rangesBreakdown.HAUT) {
            adviceItems.push({ type: "danger", text: "Prudence : Un excès d'achats Bas de Gamme pourrait impacter la satisfaction de vos clients." });
        }
    }

    const colors = {
        blue: { ring: "stroke-blue-500", bg: "stroke-blue-200", dot: "bg-blue-500" },
        yellow: { ring: "stroke-yellow-600", bg: "stroke-yellow-200", dot: "bg-yellow-600" },
        indigo: { ring: "stroke-indigo-500", bg: "stroke-indigo-200", dot: "bg-indigo-500" },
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
                            <div className="space-y-6 text-gray-900 dark:text-white">
                                <div className="h-64 sm:h-80 w-full font-semibold">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={chartData}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" className="dark:stroke-slate-800" />
                                            <XAxis dataKey="date" tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                                            <YAxis tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                                            <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
                                            <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={4} dot={{r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff'}} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                                    <p className="text-sm text-blue-700 dark:text-blue-400 font-medium">💡 Analyse : Les fluctuations d'achat reflètent votre rythme de production et votre gestion de stock.</p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="flex gap-4 p-6 bg-yellow-50 dark:bg-yellow-950/20 rounded-3xl border border-yellow-100 dark:border-yellow-900/40">
                                    <div className="p-3 bg-yellow-100 dark:bg-yellow-900/40 rounded-2xl h-fit"><Lightbulb className="w-6 h-6 text-yellow-600" /></div>
                                    <div className="space-y-3">
                                        <h4 className="font-bold text-gray-900 dark:text-white">Optimisation des Achats</h4>
                                        <p className="text-gray-600 dark:text-slate-400 leading-relaxed">
                                            Pour améliorer votre KPI <span className="font-bold text-gray-900 dark:text-white">"{kpi.title}"</span>, 
                                            envisagez de négocier des contrats à long terme avec vos fournisseurs Haut de Gamme 
                                            ou de diversifier vos sources pour réduire les risques de rupture.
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
        <div className="w-full relative rounded-2xl sm:rounded-[3rem] overflow-hidden p-4 sm:p-10 bg-white dark:bg-[#1A1D23] shadow-xl border border-gray-100 dark:border-[#2E3440] mb-8 mt-2 transition-colors duration-300">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 text-left">Achat</h1>
            {/* KPI EXPORT PRINT VIEW */}
            {printingKpi && (
                <div className="hidden kpi-print-area text-gray-950 bg-white p-8">
                    <h1 className="text-2xl font-bold mb-4">Rapport Achats - {printingKpi.title}</h1>
                    <p className="mb-6">Cût Total: <span className="font-bold">{printingKpi.value}</span> | Période: Février - Juillet</p>
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="py-2 text-gray-600 font-semibold">Poste de Dépense</th>
                                <th className="py-2 text-right text-gray-600 font-semibold">Montant / Valeur</th>
                            </tr>
                        </thead>
                        <tbody>
                            {printingKpi.workshops.map((w, idx) => (
                                <tr key={idx} className="border-b border-gray-100">
                                    <td className="py-3 text-gray-800">{w.name}</td>
                                    <td className="py-3 text-right font-bold text-blue-600">{w.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="mt-10 pt-6 border-t border-gray-200 text-xs text-gray-400 italic font-medium">
                        BIZ-LTE Strategic Dashboard - Rapport Officiel
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

                {/* LEFT CONTENT (KPIs + CHART) */}
                <div className="xl:col-span-3 space-y-6">
                    {/* KPI CARDS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {kpiData.map((kpi, i) => (
                            <div key={i} className="bg-white dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                                <div className="flex justify-between mb-2 relative">
                                    <h3 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-gray-100 leading-tight min-h-[2.5rem] flex items-center">{kpi.title}</h3>
                                    <div className="relative">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setOpenKpiMenu(openKpiMenu === i ? null : i); }}
                                            className="text-gray-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-1"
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
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-2xl font-bold text-gray-800 dark:text-white leading-none">{kpi.value}</span>
                                    <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full font-bold whitespace-nowrap leading-none">▲ 3.3%</span>
                                </div>
                                <div className="flex items-center gap-3 mt-auto">
                                    <div className="relative w-16 h-16 flex-shrink-0">
                                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                            <circle cx="50" cy="50" r="40" fill="none" strokeWidth="10" className={`${colors[kpi.color].bg} dark:stroke-slate-800`} />
                                            <circle cx="50" cy="50" r="40" fill="none" strokeWidth="10" strokeDasharray="251.2" strokeDashoffset={totalCost > 0 ? "62.8" : "251.2"} strokeLinecap="round" className={colors[kpi.color].ring} />
                                        </svg>
                                    </div>
                                    <ul className="text-sm space-y-2 flex-1 min-w-0">
                                        {kpi.workshops.map((workshop, j) => (
                                            <li key={j} className="flex items-center justify-between gap-2 min-w-0">
                                                <div className="flex items-center gap-2 min-w-0">
                                                    <span className={`w-2 h-2 rounded-full ${colors[kpi.color].dot} flex-shrink-0`}></span>
                                                    <span className="text-gray-600 dark:text-slate-400 truncate leading-tight">{workshop.name}</span>
                                                </div>
                                                <span className="font-bold text-gray-900 dark:text-gray-200 whitespace-nowrap ml-auto">{workshop.value}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* LINE CHART */}
                    <div className="bg-white dark:bg-[#21252D] rounded-xl border border-gray-200 dark:border-[#2E3440] p-6 flex flex-col shadow-sm transition-all duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-semibold text-gray-800 dark:text-gray-100 text-base">Historique des commandes</h2>

                            {/* Interactive Filter Menu */}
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
                                        {["Tous", "Composant 1", "Composant 2", "Emballage"].map(opt => (
                                            <div
                                                key={opt}
                                                onClick={() => { setActiveFilter(opt); setShowFilterMenu(false); }}
                                                className={`px-4 py-2 text-sm cursor-pointer hover:bg-blue-50 dark:hover:bg-[#272B35] hover:text-blue-600 dark:hover:text-blue-400 transition-colors ${activeFilter === opt ? 'font-bold text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-[#272B35]' : 'text-gray-700 dark:text-[#8B95A5]'}`}
                                            >
                                                {opt}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="w-full h-80 relative mt-4">
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-50/10 dark:from-blue-900/10 to-transparent rounded-lg pointer-events-none"></div>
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
                                        name="Montant ($)"
                                        stroke="#3B82F6"
                                        strokeWidth={3}
                                        dot={true}
                                        activeDot={{ r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDEBAR (CONSEILS) */}
                <aside className="xl:col-span-1 bg-white dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl p-5 space-y-4 shadow-sm flex flex-col transition-all duration-300">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">Conseil d'Expert</h2>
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
                    {/* Character Illustration */}
                    <div className="h-40 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-[#272B35] dark:to-[#1A1D23] border border-blue-100 dark:border-[#2E3440] rounded-xl flex items-center justify-center mt-4">
                        <img src={Group} alt="Conseils" className="h-[90%] object-contain drop-shadow-sm opacity-90 dark:opacity-70" />
                    </div>
                </aside>

            </div>
            <KpiModal isOpen={!!activeModal} onClose={() => setActiveModal(null)} type={activeModal?.type} kpi={activeModal?.kpi} />
        </div>
    );
}

export default DashboardAchat;
