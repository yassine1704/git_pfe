import React, { useState, useEffect, useMemo } from 'react';
import {
  Calculator,
  FileText,
  ArrowRight,
  PieChart,
  Wallet,
  TrendingUp,
  ChevronRight,
  Receipt
} from "lucide-react";
import { Link } from "react-router-dom";
import statsService from "../api/statsService";
import Chatbot from "../Components/BanqueChatBot/BanqueChatBot.jsx";
import Dashboard from "../Components/dashboard/Dashboard";
import TutorielComptabiliteModal from './TutorielComptabiliteModal';
import Bill from '../assets/icons/Bill.png';
import Unread from '../assets/icons/Unread.png';

export default function Comptabilite() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [isTutorielOpen, setIsTutorielOpen] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await statsService.getFinancialStats();
      setStats(data);
    } catch (err) {
      console.error("Erreur fetch stats financieres:", err);
    } finally {
      setLoading(false);
    }
  };

  const dashboardData = useMemo(() => {
    if (!stats) return null;
    return {
      title: "Comptabilité & Finance",
      chartTitle: "Performance Historique",
      kpiData: stats.kpiData || [],
      chartData: (stats.chartData || []).map(d => ({ date: d.date, value: d[activeFilter] || d.value || 0 })),
      adviceItems: stats.adviceItems || [],
      activeFilter,
      filterOptions: ["Tous", "Recettes", "Dépenses", "Charges"],
      onFilterChange: setActiveFilter,
      loading
    };
  }, [stats, activeFilter, loading]);

  const modules = [
    {
      title: "Bilan Financier",
      desc: "État du patrimoine",
      path: "/BilanFinancier",
      icon: <PieChart size={24} />,
      color: "emerald"
    },
    {
      title: "Compte de Résultat",
      desc: "Performance annuelle",
      path: "/CompteResultat",
      icon: <FileText size={24} />,
      color: "blue"
    },
    {
      title: "Recettes & Dépenses",
      desc: "Suivi des flux réels",
      path: "/RecettesDepenses",
      icon: <Receipt size={24} />,
      color: "teal"
    },
    {
      title: "SIG",
      desc: "Soldes Intermédiaires",
      path: "/SIG",
      icon: <TrendingUp size={24} />,
      color: "cyan"
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen font-['Inter']">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-emerald-100 dark:border-emerald-900/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
        <div className="min-h-full bg-gray-50 dark:bg-[#0F1115] flex flex-col overflow-x-hidden p-2 sm:p-4 lg:p-6 font-['Inter']">
            <div className="max-w-[1500px] mx-auto space-y-10 w-full mb-10 animate-in fade-in slide-in-from-bottom-5 duration-700 flex-grow">

                {/* Main Dashboard Section */}
                {dashboardData && <Dashboard {...dashboardData} />}

                {/* Sub-Modules Quick Access */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {modules.map((m, idx) => (
                        <Link
                            to={m.path}
                            key={idx}
                            className="group relative bg-white dark:bg-[#1A1D23] p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] border border-gray-100 dark:border-[#2E3440] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
                        >
                            <div className={`absolute top-0 left-0 w-2 h-full bg-${m.color}-500 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                            <div className="flex flex-col gap-4 sm:gap-6 relative z-10">
                                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-${m.color}-50 dark:bg-${m.color}-950/20 flex items-center justify-center text-${m.color}-600 dark:text-${m.color}-400 group-hover:scale-110 transition-transform duration-500 shadow-inner`}>
                                    {m.icon}
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-base sm:text-lg font-black text-gray-900 dark:text-white uppercase tracking-tight">{m.title}</h3>
                                    <p className="text-gray-400 dark:text-slate-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">{m.desc}</p>
                                </div>
                                <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black text-emerald-500 uppercase tracking-widest group-hover:gap-4 transition-all">
                                    Consulter <ArrowRight size={14} />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Simplified Journal / Ledger Section */}
                <div className="bg-white dark:bg-[#1A1D23] rounded-[2rem] sm:rounded-[3rem] border border-gray-100 dark:border-[#2E3440] p-6 sm:p-10 shadow-sm transition-all overflow-hidden relative">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl"><Calculator className="text-blue-500" /></div>
                            <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Journal des Opérations</h2>
                        </div>
                        <button className="w-full sm:w-auto text-[10px] font-black uppercase tracking-widest px-6 py-3 border border-gray-100 dark:border-slate-800 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">Voir le grand livre</button>
                    </div>

                    <div className="overflow-x-auto -mx-6 sm:mx-0">
                        <div className="min-w-[600px] px-6 sm:px-0">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-gray-50 dark:border-slate-800/50">
                                        <th className="pb-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                                        <th className="pb-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Libellé</th>
                                        <th className="pb-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                                        <th className="pb-6 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">Montant</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50 dark:divide-slate-800/30">
                                    <tr className="group hover:bg-gray-50/50 dark:hover:bg-[#21252D]/50 transition-colors">
                                        <td className="py-6 text-sm font-bold text-gray-900 dark:text-slate-300">12 Avr 2026</td>
                                        <td className="py-6 text-sm font-medium text-gray-600 dark:text-slate-400">Paiement Fournisseur (Matières)</td>
                                        <td className="py-6 italic text-rose-500 text-xs font-bold uppercase tracking-widest">Charge</td>
                                        <td className="py-6 text-right font-black text-gray-900 dark:text-white">- 12,450 TND</td>
                                    </tr>
                                    <tr className="group hover:bg-gray-50/50 dark:hover:bg-[#21252D]/50 transition-colors">
                                        <td className="py-6 text-sm font-bold text-gray-900 dark:text-slate-300">10 Avr 2026</td>
                                        <td className="py-6 text-sm font-medium text-gray-600 dark:text-slate-400">Vente Produit Ligne A</td>
                                        <td className="py-6 italic text-emerald-500 text-xs font-bold uppercase tracking-widest">Recette</td>
                                        <td className="py-6 text-right font-black text-emerald-500">+ 45,200 TND</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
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
                            Tutoriel Comptabilité
                        </div>
                        <img src={Unread} alt="Unread icon" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
                    </div>
                </div>
            </div>

      <TutorielComptabiliteModal isOpen={isTutorielOpen} onClose={() => setIsTutorielOpen(false)} />

      <Chatbot />
    </div>
  );
}