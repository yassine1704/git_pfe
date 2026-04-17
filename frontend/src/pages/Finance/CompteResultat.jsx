import React, { useState, useEffect } from "react";
import {
    CheckCircle,
    AlertCircle,
    ArrowLeft,
    BarChart3,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    ArrowDownRight,
    PieChart as PieIcon
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import statsService from "../../api/statsService";
import Chatbot from "../../Components/BanqueChatBot/BanqueChatBot.jsx";

export default function CompteResultat() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await statsService.getDetailedFinancials();
                setData(result);
            } catch (error) {
                console.error("Error fetching CR data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-[#1A1D23]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
                    <p className="text-gray-500 font-bold animate-pulse uppercase tracking-widest text-xs">Calcul du Résultat...</p>
                </div>
            </div>
        );
    }

    const { cr, turn } = data || {};

    return (
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#13151A] p-4 sm:p-8 font-sans transition-colors duration-300">
            {/* Header / Navigation */}
            <div className="max-w-7xl mx-auto flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-3 bg-white dark:bg-[#1A1D23] rounded-2xl shadow-sm border border-gray-100 dark:border-[#2E3440] hover:bg-gray-50 dark:hover:bg-[#21252D] transition-all text-gray-500"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Compte de Résultat</h1>
                        <p className="text-emerald-600 dark:text-emerald-400 font-bold text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
                            Synthèse de l'Exercice — Tour {turn}
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: Products & Charges */}
                <div className="lg:col-span-2 space-y-8">

                    {/* SUMMARY ROW */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white dark:bg-[#1A1D23] p-6 rounded-3xl border border-gray-100 dark:border-[#2E3440] shadow-sm">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Total Produits</span>
                            <div className="flex items-center justify-between">
                                <span className="text-xl font-black text-gray-900 dark:text-white tabular-nums">{(cr?.result?.totalProduits || 0).toLocaleString()}</span>
                                <div className="bg-emerald-100 dark:bg-emerald-900/20 p-2 rounded-xl text-emerald-600"><ArrowUpRight size={16} /></div>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1A1D23] p-6 rounded-3xl border border-gray-100 dark:border-[#2E3440] shadow-sm">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Total Charges</span>
                            <div className="flex items-center justify-between">
                                <span className="text-xl font-black text-gray-900 dark:text-white tabular-nums">{(cr?.result?.totalCharges || 0).toLocaleString()}</span>
                                <div className="bg-rose-100 dark:bg-rose-900/20 p-2 rounded-xl text-rose-600"><ArrowDownRight size={16} /></div>
                            </div>
                        </div>
                        <div className="bg-emerald-600 p-6 rounded-3xl shadow-lg shadow-emerald-900/20 border border-emerald-500">
                            <span className="text-[10px] font-black text-white/70 uppercase tracking-widest block mb-2">Résultat Net</span>
                            <span className="text-2xl font-black text-white tabular-nums">{(cr?.result?.resultatNet || 0).toLocaleString()} <span className="text-xs ml-1">TND</span></span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* PRODUITS (REVENUES) */}
                        <div className="bg-white dark:bg-[#1A1D23] rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-gray-100 dark:border-[#2E3440] overflow-hidden transition-all duration-300">
                            <div className="px-8 py-6 bg-emerald-600 flex justify-between items-center">
                                <h2 className="text-white font-black uppercase tracking-widest text-sm flex items-center gap-3">
                                    <TrendingUp size={18} /> Produits
                                </h2>
                            </div>
                            <div className="p-8">
                                <ul className="space-y-6">
                                    {cr?.products?.map((prod, idx) => (
                                        <li key={idx} className="flex justify-between items-center group">
                                            <span className="text-gray-400 dark:text-slate-500 font-bold text-[10px] uppercase tracking-tighter">{prod.label}</span>
                                            <span className="text-lg font-black text-gray-900 dark:text-white tracking-tight">
                                                {(prod.value || 0).toLocaleString()} <span className="text-[10px] text-gray-400 ml-1">TND</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* CHARGES (EXPENSES) */}
                        <div className="bg-white dark:bg-[#1A1D23] rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-gray-100 dark:border-[#2E3440] overflow-hidden transition-all duration-300">
                            <div className="px-8 py-6 bg-rose-600 flex justify-between items-center">
                                <h2 className="text-white font-black uppercase tracking-widest text-sm flex items-center gap-3">
                                    <TrendingDown size={18} /> Charges
                                </h2>
                            </div>
                            <div className="p-8">
                                <ul className="space-y-6">
                                    {cr?.expenses?.map((exp, idx) => (
                                        <li key={idx} className="flex justify-between items-center group">
                                            <span className="text-gray-400 dark:text-slate-500 font-bold text-[10px] uppercase tracking-tighter">{exp.label}</span>
                                            <span className="text-lg font-black text-gray-900 dark:text-white tracking-tight">
                                                {(exp.value || 0).toLocaleString()} <span className="text-[10px] text-gray-400 ml-1">TND</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Experts */}
                <div className="space-y-8">
                    <div className="bg-white dark:bg-[#1A1D23] rounded-[2.5rem] p-8 border border-gray-100 dark:border-[#2E3440] shadow-sm">
                        <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight mb-8 flex items-center gap-3">
                            <BarChart3 className="text-emerald-600" size={18} /> Performance
                        </h3>
                        <div className="space-y-4">
                            <div className="p-5 bg-emerald-50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl">
                                <div className="flex items-center gap-2 mb-2">
                                    <CheckCircle className="text-emerald-600 w-4 h-4" />
                                    <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest">Rentabilité</span>
                                </div>
                                <p className="text-gray-600 dark:text-emerald-300/70 text-xs leading-relaxed font-medium">
                                    Votre marge brute est stable. Vos produits couvrent {(((cr?.result?.totalProduits || 0) / (cr?.result?.totalCharges || 1)) * 100).toFixed(0)}% de vos charges opérationnelles.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#1A1D23] p-8 rounded-[2.5rem] border border-[#2E3440] relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <PieIcon size={120} />
                        </div>
                        <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4">Structure des Charges</h4>
                        <p className="text-gray-500 text-xs leading-relaxed">Les charges de personnel (RH) représentent la part la plus importante de vos coûts fixes ce trimestre.</p>
                        <button className="mt-8 px-6 py-3 bg-white text-[#1A1D23] rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-200 transition-all">Analyser SIG</button>
                    </div>
                </div>
            </div>

            <Chatbot />
        </div>
    );
}
