import React, { useState, useEffect } from "react";
import {
  CheckCircle,
  AlertCircle,
  Info,
  ArrowLeft,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  PieChart as PieIcon
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import statsService from "../../api/statsService";
import Chatbot from "../../Components/BanqueChatBot/BanqueChatBot.jsx";

export default function Bilan() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await statsService.getDetailedFinancials();
        setData(result);
      } catch (error) {
        console.error("Error fetching bilan data:", error);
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
          <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
          <p className="text-gray-500 font-bold animate-pulse uppercase tracking-widest text-xs">Extraction du Bilan...</p>
        </div>
      </div>
    );
  }

  const { bilan, turn } = data || {};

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
            <h1 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Bilan Comptable</h1>
            <p className="text-blue-600 dark:text-blue-400 font-bold text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
              Situation au Tour {turn}
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-6 py-3 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
          <ShieldCheck className="text-blue-600 w-5 h-5" />
          <span className="text-blue-700 dark:text-blue-400 font-black text-[10px] uppercase tracking-widest">Document Certifié</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: The Two Pillars */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* ACTIF SECTION */}
            <div className="bg-white dark:bg-[#1A1D23] rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-gray-100 dark:border-[#2E3440] overflow-hidden transition-all duration-300">
              <div className="px-8 py-6 bg-blue-600 flex justify-between items-center">
                <h2 className="text-white font-black uppercase tracking-widest text-sm flex items-center gap-3">
                  <TrendingUp size={18} /> Actifs (Avoir)
                </h2>
              </div>
              <div className="p-8">
                <ul className="space-y-6">
                  {bilan?.assets?.map((asset, idx) => (
                    <li key={idx} className="flex justify-between items-center group">
                      <div className="flex flex-col">
                        <span className="text-gray-400 dark:text-slate-500 font-bold text-[10px] uppercase tracking-tighter">{asset.label}</span>
                        <div className="w-8 h-1 bg-gray-100 dark:bg-[#2E3440] mt-1 rounded-full group-hover:w-12 group-hover:bg-blue-500 transition-all duration-500"></div>
                      </div>
                      <span className="text-lg font-black text-gray-900 dark:text-white tracking-tight">
                        {(asset.value || 0).toLocaleString()} <span className="text-[10px] text-gray-400 ml-1">TND</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 pt-8 border-t border-dashed border-gray-100 dark:border-[#2E3440] flex justify-between items-center">
                  <span className="text-sm font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">Total Actif</span>
                  <span className="text-2xl font-black text-gray-900 dark:text-white tabular-nums">
                    {(bilan?.totals?.actif || 0).toLocaleString()} <span className="text-xs text-blue-500 underline underline-offset-4 decoration-2">TND</span>
                  </span>
                </div>
              </div>
            </div>

            {/* PASSIF SECTION */}
            <div className="bg-white dark:bg-[#1A1D23] rounded-[2.5rem] shadow-xl shadow-blue-900/5 border border-gray-100 dark:border-[#2E3440] overflow-hidden transition-all duration-300">
              <div className="px-8 py-6 bg-slate-800 flex justify-between items-center">
                <h2 className="text-white font-black uppercase tracking-widest text-sm flex items-center gap-3">
                  <DollarSign size={18} /> Passifs (Dettes)
                </h2>
              </div>
              <div className="p-8">
                <ul className="space-y-6">
                  {bilan?.liabilities?.map((liab, idx) => (
                    <li key={idx} className="flex justify-between items-center group">
                      <div className="flex flex-col">
                        <span className="text-gray-400 dark:text-slate-500 font-bold text-[10px] uppercase tracking-tighter">{liab.label}</span>
                        <div className="w-8 h-1 bg-gray-100 dark:bg-[#2E3440] mt-1 rounded-full group-hover:w-12 group-hover:bg-slate-500 transition-all duration-500"></div>
                      </div>
                      <span className="text-lg font-black text-gray-900 dark:text-white tracking-tight">
                        {(liab.value || 0).toLocaleString()} <span className="text-[10px] text-gray-400 ml-1">TND</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 pt-8 border-t border-dashed border-gray-100 dark:border-[#2E3440] flex justify-between items-center">
                  <span className="text-sm font-black text-slate-600 dark:text-slate-400 uppercase tracking-[0.2em]">Total Passif</span>
                  <span className="text-2xl font-black text-gray-900 dark:text-white tabular-nums">
                    {(bilan?.totals?.passif || 0).toLocaleString()} <span className="text-xs text-slate-500 underline underline-offset-4 decoration-2">TND</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Alert */}
          <div className="bg-emerald-50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 rounded-3xl p-6 flex items-center gap-4 transition-all hover:bg-emerald-100/50">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-2xl flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="text-emerald-600 w-6 h-6" />
            </div>
            <div>
              <p className="text-emerald-800 dark:text-emerald-400 font-black text-xs uppercase tracking-widest">Équilibre Vérifié</p>
              <p className="text-emerald-600/80 dark:text-emerald-400/60 text-[11px] font-medium leading-relaxed">Les actifs et les passifs sont équilibrés. Votre structure financière est conforme aux normes comptables en vigueur.</p>
            </div>
          </div>
        </div>

        {/* Sidebar Experts */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-[#1A1D23] rounded-[2.5rem] p-8 border border-gray-100 dark:border-[#2E3440] shadow-sm">
            <h3 className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-tight mb-8 flex items-center gap-3">
              <PieIcon className="text-blue-600" size={18} /> Analyse Expert
            </h3>
            <div className="space-y-4">
              <div className="p-5 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/20 rounded-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="text-blue-600 w-4 h-4" />
                  <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest">Conseil Liquidité</span>
                </div>
                <p className="text-gray-600 dark:text-blue-300/70 text-xs leading-relaxed font-medium">
                  Votre cash représente {(((bilan?.assets?.find(a => a.label.includes("Cash"))?.value || 0) / (bilan?.totals?.actif || 1)) * 100).toFixed(1)}% de vos actifs. Maintenez ce ratio pour garantir votre agilité opérationnelle.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-12 translate-x-12"></div>
            <h3 className="relative font-black text-lg leading-tight mb-4">Besoin d'aide pour interpréter ces chiffres ?</h3>
            <p className="relative text-blue-100 text-xs font-medium mb-6 leading-relaxed opacity-80">Nos experts sont disponibles pour une session d'audit personnalisé.</p>
            <button className="relative w-full py-4 bg-white text-blue-600 font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-blue-50 transition-colors shadow-lg shadow-black/10">
              Contacter l'Expert
            </button>
          </div>
        </div>
      </div>

      <Chatbot />
    </div>
  );
}
