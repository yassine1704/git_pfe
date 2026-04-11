import React, { useState, useEffect } from "react";
import { CheckCircle, AlertCircle, BarChart2, Lightbulb, Download } from "lucide-react";
import { toast } from 'react-toastify';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import arrowDown from "../../assets/icons/arrow-down.png";
import tuningIcon from "../../assets/icons/solar_tuning-2-linear.png";
import Group from '../../assets/images/Group.png';
import Group2 from '../../assets/images/Group2.png';
import min from '../../assets/icons/minContent.png';
import add from '../../assets/icons/addContent.png';
import Bill from '../../assets/icons/Bill.png';
import Unread from '../../assets/icons/Unread.png';
import TutorielCommModal from "./TutorielCommModal";

function DirectionCommerciale() {
  const [isTutorielOpen, setIsTutorielOpen] = useState(false);
  const [openKpiMenu, setOpenKpiMenu] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [printingKpi, setPrintingKpi] = useState(null);

  useEffect(() => {
    if (printingKpi) {
      window.print();
      setPrintingKpi(null);
    }
  }, [printingKpi]);
  // 1. Besoins en recrutement
  const [effectif, setEffectif] = useState(0);
  const increment = () => setEffectif(prev => prev + 1);
  const decrement = () => setEffectif(prev => Math.max(0, prev - 1));
  const [qualification, setQualification] = useState('');
  const [zoneAffectation, setZoneAffectation] = useState('');
  const [formation, setFormation] = useState('');

  // 2. Département Commerciale
  const [departementGamme, setDepartementGamme] = useState('Moyenne gamme');
  const [departementZones, setDepartementZones] = useState([]);
  const [objectifVente, setObjectifVente] = useState(0);
  const [prixUnite, setPrixUnite] = useState(0);
  const [paiement, setPaiement] = useState({ comptant: 0, trimestre2: 0, trimestre3: 0 });
  const [lots, setLots] = useState(0);
  const [argumentsCommerciaux, setArgumentsCommerciaux] = useState([]);

  const toggleDepartementZone = (zone) => {
    setDepartementZones((prev) => prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]);
  };

  const toggleArgumentCommercial = (arg) => {
    setArgumentsCommerciaux((prev) => prev.includes(arg) ? prev.filter((a) => a !== arg) : [...prev, arg]);
  };

  // 3. Force de Vente
  const [forceGamme, setForceGamme] = useState('Moyenne gamme');
  const [forceZones, setForceZones] = useState([]);
  const [nombreCommerciaux, setNombreCommerciaux] = useState(0);
  const [objectifVenteParCommercial, setObjectifVenteParCommercial] = useState(0);
  const [salaire, setSalaire] = useState(0);
  const [commissionSurVente, setCommissionSurVente] = useState(0);
  const [budgetFidelisation, setBudgetFidelisation] = useState(0);
  const [isVoitureChecked, setIsVoitureChecked] = useState(false);
  const [typeVoiture, setTypeVoiture] = useState([]);
  const [indemniteDeplacement, setIndemniteDeplacement] = useState(false);

  const toggleForceZone = (zone) => {
    setForceZones((prev) => prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]);
  };

  const toggleTypeVoiture = (type) => {
    setTypeVoiture((prev) => prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]);
  };

  const [isOpen, setIsOpen] = useState(false);

  const chartData = [
    { date: "1 FEB", value: 200 }, { date: "7 FEB", value: 210 }, { date: "14 FEB", value: 160 },
    { date: "21 FEB", value: 220 }, { date: "28 FEB", value: 200 }, { date: "7 MAR", value: 180 },
    { date: "14 MAR", value: 250 }, { date: "21 MAR", value: 230 }, { date: "28 MAR", value: 210 },
    { date: "4 APR", value: 240 }, { date: "11 APR", value: 220 }, { date: "18 APR", value: 200 },
    { date: "25 APR", value: 190 }, { date: "2 MAY", value: 170 }, { date: "9 MAY", value: 120 },
    { date: "16 MAY", value: 150 }, { date: "23 MAY", value: 180 }, { date: "30 MAY", value: 160 },
    { date: "6 JUN", value: 140 }, { date: "13 JUN", value: 130 }, { date: "20 JUN", value: 150 },
    { date: "27 JUN", value: 120 }, { date: "4 JUL", value: 110 }, { date: "11 JUL", value: 100 },
    { date: "18 JUL", value: 90 }
  ];

  const kpiData = [
    {
      title: "Chiffre d'Affaires Global",
      value: "$145,420",
      color: "blue",
      workshops: [
        { name: "Bas de gamme", value: "$45,660" },
        { name: "Moyenne gamme", value: "$62,820" },
        { name: "Haut de gamme", value: "$36,940" }
      ]
    },
    {
      title: "Ventes par Unités",
      value: "8,420 u.",
      color: "yellow",
      workshops: [
        { name: "Bas de gamme", value: "3,660" },
        { name: "Moyenne gamme", value: "2,820" },
        { name: "Haut de gamme", value: "1,940" }
      ]
    },
    {
      title: "Performance Force de Vente",
      value: "92%",
      color: "indigo",
      workshops: [
        { name: "Objectif atteint", value: "145/160" },
        { name: "Nouveaux clients", value: "12" },
        { name: "Fidélisation", value: "85%" }
      ]
    }
  ];

  const adviceItems = [
    { type: "success", text: "Excellente stratégie de prix ! Votre placement en gamme vous permet de générer des marges confortables cette semaine." },
    { type: "success", text: "La rémunération par commission motive efficacement votre force de vente." },
    { type: "danger", text: "Attention ! Vos objectifs de vente par commercial sont peut-être trop ambitieux et risquent de démotiver l'équipe." },
    { type: "danger", text: "Pensez à augmenter le budget de fidélisation pour maintenir votre part de marché existante face à la concurrence." }
  ];

  const colors = {
    blue: { ring: "stroke-[#3B82F6]", bg: "stroke-blue-200", dot: "bg-[#3B82F6]" },
    yellow: { ring: "stroke-yellow-600", bg: "stroke-yellow-200", dot: "bg-yellow-600" },
    indigo: { ring: "stroke-[#3B82F6]", bg: "stroke-blue-100", dot: "bg-[#3B82F6]" }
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
                {type === 'history' ? 'Analyse Commerciale' : 'Expertise de Vente'}
              </h2>
              <p className="text-gray-500 dark:text-slate-500 text-sm mt-1">{kpi.title}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-[#2E3440] rounded-xl transition-colors text-gray-400">✕</button>
          </div>

          <div className="p-8">
            {type === 'history' ? (
              <div className="space-y-6 text-gray-900 dark:text-white font-bold">
                <div className="h-64 sm:h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" className="dark:stroke-slate-800" />
                      <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={4} dot={{ r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20">
                  <p className="text-sm text-blue-700 dark:text-blue-400 font-medium">💡 Analyse : Vos ventes progressent bien sur le segment premium. Continuez à cibler cette clientèle.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex gap-4 p-6 bg-yellow-50 dark:bg-yellow-950/20 rounded-3xl border border-yellow-100 dark:border-yellow-900/40">
                  <div className="p-3 bg-yellow-100 dark:bg-yellow-900/40 rounded-2xl h-fit"><Lightbulb className="w-6 h-6 text-yellow-600" /></div>
                  <div className="space-y-3">
                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">Optimisation Commerciale</h4>
                    <p className="text-gray-600 dark:text-slate-400 leading-relaxed text-sm">
                      Pour doper votre <span className="font-bold text-gray-900 dark:text-white">"{kpi.title}"</span>,
                      envisagez d'ajuster vos commissions pour favoriser les produits à forte marge
                      ou de lancer une campagne de fidélisation agressive.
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

  const [selected, setSelected] = useState([]);

  const options = [
    "Formation technique",
    "Techniques de vente",
    "Techniques de négociation",
    "Techniques de communication",
    "Gestion de stress",
    "Gestion du temps",
    "Intelligence émotionnelle",
    "Coaching commercial",
    "Mentoring",
  ];

  const toggleOption = (option) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const [loading, setLoading] = useState(false);

  const updateSection = async (sectionData) => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL;

      const response = await fetch(`${API_URL}/api/player-decisions`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          directionCommerciale: sectionData
        })
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Décisions synchronisées avec succès !");
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      toast.error(error.message || "Erreur de synchronisation");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmerBesoins = (e) => {
    e.preventDefault();
    updateSection({
      recrutement: {
        effectif,
        qualification,
        zoneAffectation,
        formation
      }
    });
  };

  const handleConfirmerDecision = (e) => {
    e.preventDefault();
    updateSection({
      departementCommerciale: {
        gamme: departementGamme,
        zones: departementZones,
        objectifVente,
        prixUnite,
        paiement,
        lots,
        argumentsCommerciaux
      }
    });
  };

  const handleConfirmerForceDeVente = (e) => {
    e.preventDefault();
    updateSection({
      forceDeVente: {
        gamme: forceGamme,
        zones: forceZones,
        nombreCommerciaux,
        objectifVenteParCommercial,
        salaire,
        commissionSurVente,
        budgetFidelisation,
        avantages: {
          voiture: isVoitureChecked,
          typeVoiture,
          indemniteDeplacement
        },
        formations: selected
      }
    });
  };

  return (
    <div className="w-full h-full flex flex-col pb-10">

      {/* Header */}
      <div className="px-4 md:px-6 lg:px-8 pt-4 md:pt-6 pb-5">
        <h1 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
          Direction Commerciale
        </h1>
      </div>

      <div className="px-4 md:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 sm:gap-6">

          {/* LEFT CONTENT */}
          <div className="xl:col-span-3 space-y-4 sm:space-y-6">
            {/* KPI CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {kpiData.map((kpi, i) => (
                <div key={i} className="bg-white dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl p-4 sm:p-5 hover:shadow-md transition-all duration-300">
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
                          <div className="my-1 border-t border-gray-200 dark:border-[#2E3440]"></div>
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
                    <span className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">{kpi.value}</span>
                    <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full font-semibold whitespace-nowrap">▲ 3.3%</span>
                  </div>
                  <div className="flex flex-row items-start gap-3 sm:gap-4">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" fill="none" strokeWidth="10" className={`${colors[kpi.color].bg} dark:stroke-slate-800`} />
                        <circle cx="50" cy="50" r="40" fill="none" strokeWidth="10" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round" className={colors[kpi.color].ring} />
                      </svg>
                    </div>
                    <ul className="text-[10px] sm:text-xs space-y-2 flex-grow min-w-0">
                      {kpi.workshops.map((workshop, j) => (
                        <li key={j} className="flex items-center justify-between gap-1 border-b border-gray-50 dark:border-[#2E3440]/10 pb-1 last:border-0 last:pb-0 min-w-0">
                          <div className="flex items-center gap-1.5 min-w-0 flex-1">
                            <span className={`w-1.5 h-1.5 rounded-full ${colors[kpi.color].dot} flex-shrink-0`}></span>
                            <span className="text-gray-500 dark:text-slate-400 truncate leading-tight">{workshop.name}</span>
                          </div>
                          <span className="font-bold text-gray-900 dark:text-gray-200 whitespace-nowrap ml-1 flex-shrink-0">{workshop.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* CHART */}
            <div className="bg-white dark:bg-[#21252D] rounded-xl border border-gray-200 dark:border-[#2E3440] p-4 sm:p-6 transition-all duration-300">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-semibold text-gray-800 dark:text-gray-100 text-sm sm:text-base">Statistiques de Vente</h2>

                {/* New Filter Button */}
                <div className="h-9 px-3.5 bg-gray-100 dark:bg-[#272B35] rounded-lg inline-flex justify-center items-center gap-3.5 cursor-pointer hover:bg-gray-200 dark:hover:bg-[#31364A] transition-colors">
                  <img
                    src={tuningIcon}
                    alt="filter"
                    className="w-5 h-5 object-contain opacity-70"
                  />
                  <div className="text-gray-800 dark:text-gray-200 text-sm font-semibold leading-5">
                    Filtrer
                  </div>
                  <img
                    src={arrowDown}
                    alt="arrow down"
                    className="w-5 h-5 object-contain opacity-70"
                  />
                </div>
              </div>

              {/* Chart with shadow */}
              <div className="w-full h-64 sm:h-72 md:h-80 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-blue-50/30 dark:from-blue-900/10 to-transparent rounded-lg pointer-events-none"></div>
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
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-slate-800" vertical={false} />
                    <XAxis dataKey="date" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#E5E7EB' }} className="dark:axis-line-slate" tickLine={false} interval="preserveStartEnd" />
                    <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 300]} ticks={[0, 100, 150, 200, 250, 300]} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(33,37,45,0.96)',
                        border: '1px solid #2E3440',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
                      }}
                      labelStyle={{ color: '#E8ECF0', fontWeight: 600 }}
                    />
                    {/* Changed type to 'linear' to make the line sharp */}
                    <Line
                      type="linear"  // This makes the line sharp, not smooth
                      dataKey="value"
                      stroke="#3B82F6"
                      strokeWidth={2.5}
                      strokeLinecap="butt"  // Sharp line ends
                      strokeLinejoin="miter"  // Sharp corners
                      dot={false}  // No dots, just a sharp line
                      activeDot={{ r: 5, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                      fill="url(#blueGradient)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="bg-white dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl p-5 space-y-6 h-fit transition-all duration-300">
            <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Conseils de l'expert</h2>
            {adviceItems.map((advice, i) => {
              const isSuccess = advice.type === "success";
              const styles = isSuccess
                ? "bg-green-50 dark:bg-green-950/20 text-green-800 dark:text-green-400 border-green-100 dark:border-green-900/30"
                : "bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-400 border-red-100 dark:border-red-900/30";
              return (
                <div key={i} className={`border rounded-lg p-3 sm:p-4 text-xs sm:text-sm flex items-start gap-2 sm:gap-3 transition-colors ${styles}`}>
                  <div className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center ${isSuccess ? 'bg-green-200 dark:bg-green-900/40' : 'bg-red-200 dark:bg-red-900/40'}`}>
                    {isSuccess ? <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-700 dark:text-green-400" /> : <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-700 dark:text-red-400" />}
                  </div>
                  <p className="leading-relaxed flex-1 font-medium mt-0.5">{advice.text}</p>
                </div>
              );
            })}
            <div className="h-40 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center ">
              <img
                src={Group}
                alt="Group"
              />
            </div>
          </aside>
        </div>

        <br />

        {/* RECRUITMENT FORM */}
        <div className="bg-white dark:bg-[#1A1D23] border border-gray-200 dark:border-[#2E3440] rounded-xl p-5 sm:p-6 transition-colors duration-300">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-6">
            Besoins en recrutement
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">

            {/* LEFT – FORM */}
            <div className="w-full max-w-3xl mx-auto space-y-1 h-full flex flex-col justify-between">

              {/* Effectif */}
              <div>
                <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-200 mb-2">
                  Effectif
                  <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                </label>

                <div className="relative">
                  <input
                    type="number"
                    value={effectif}
                    readOnly
                    className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] bg-transparent text-gray-900 dark:text-white px-4 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                  />

                  {/* +/- buttons */}
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                    <button
                      type="button"
                      onClick={decrement}
                      className="rounded-2xl flex items-center justify-center hover:bg-blue-50"
                    >
                      <img src={min} alt="Minus" className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={increment}
                      className="rounded-2xl flex items-center justify-center hover:bg-blue-50"
                    >
                      <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Qualification + Zone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Qualification */}
                <div>
                  <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2">
                    Qualification
                    <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                  </label>

                  <div className="relative">
                    <select
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      className="w-full h-12 rounded-2xl border border-gray-300 px-4 pr-10 text-sm bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value=""></option>
                      <option>Junior</option>
                      <option>Confirmé</option>
                      <option>Senior</option>
                    </select>

                    <img
                      src={arrowDown}
                      alt="Arrow"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4"
                    />
                  </div>
                </div>

                {/* Zone d'affectation */}
                <div>
                  <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2">
                    Zone d’affectation
                    <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                  </label>

                  <div className="relative">
                    <select
                      value={zoneAffectation}
                      onChange={(e) => setZoneAffectation(e.target.value)}
                      className="w-full h-12 rounded-2xl border border-gray-300 px-4 pr-10 text-sm bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Choisir</option>
                      <option>Nord</option>
                      <option>Centre</option>
                      <option>Sud</option>
                    </select>

                    <img
                      src={arrowDown}
                      alt="Arrow"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4"
                    />
                  </div>
                </div>
              </div>

              {/* Formation */}
              <div>
                <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2">
                  Formation
                  <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                </label>

                <input
                  type="text"
                  placeholder="Formation requise"
                  value={formation}
                  onChange={(e) => setFormation(e.target.value)}
                  className="w-full h-12 rounded-2xl border border-gray-300 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-6">
                <button
                  type="button"
                  className="flex-1 h-12 rounded-2xl border border-blue-600 text-blue-600 font-semibold text-sm hover:bg-blue-50 transition"
                >
                  Annuler
                </button>

                <button
                  type="button"
                  onClick={handleConfirmerBesoins}
                  className="flex-1 h-12 rounded-2xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition"
                >
                  Confirmer
                </button>
              </div>
            </div>


            {/* RIGHT – IMAGE */}
            <div className="hidden lg:flex justify-center items-center h-full">
              <img
                src={Group2}
                alt="Recrutement"
                className="w-full max-w-sm object-contain h-full"
              />
            </div>

          </div>
        </div>
        <br />


        {/* Vos décisions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          {/* Vos décisions : Département Commerciale */}

          <div className="bg-[#CDE3F2] dark:bg-[#1E2A3B]/70 transition-colors duration-300 text-white p-5 rounded-xl border border-transparent dark:border-[#2E3440]">
            <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-6">
              Vos décisions : Département Commerciale
            </h2>
            {/* Forms stacked vertically */}
            <div className="space-y-8">

              {/* top Form - with white background */}
              <div className="flex flex-col text-black dark:text-white p-3 rounded-xl bg-zinc-50 dark:bg-[#1A1D23] border border-transparent dark:border-[#2E3440]">
                <div className="flex flex-wrap gap-4 p-1 bg-white dark:bg-[#21252D] rounded-xl border border-transparent dark:border-[#2E3440]">
                  {/* Bas de gamme button */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button
                      onClick={() => setDepartementGamme('Bas de gamme')}
                      className={`w-full py-2 rounded-xl border border-blue-600 ${departementGamme === 'Bas de gamme' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'}`}>
                      Bas de gamme
                    </button>
                  </div>

                  {/* Moyenne gamme button */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button
                      onClick={() => setDepartementGamme('Moyenne gamme')}
                      className={`w-full py-2 rounded-xl border border-blue-600 ${departementGamme === 'Moyenne gamme' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'}`}>
                      Moyenne gamme
                    </button>
                  </div>

                  {/* Haut de gamme button */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button
                      onClick={() => setDepartementGamme('Haut de gamme')}
                      className={`w-full py-2 rounded-xl border border-blue-600 ${departementGamme === 'Haut de gamme' ? 'bg-blue-600 text-white' : 'bg-white text-blue-600'}`}>
                      Haut de gamme
                    </button>
                  </div>
                </div>
                <div className="flex">
                  {/* Left Section (1/3 width) */}
                  <div className="w-1/3 bg-white dark:bg-[#21252D] text-black dark:text-white p-5 rounded-xl border border-transparent dark:border-[#2E3440]">

                    {/* Zone */}
                    <div className="flex flex-col h-full">
                      <label className="text-sm font-semibold mb-2">Zone</label>
                      <div className="flex flex-col space-y-2 flex-grow">
                        {["Nord", "Sud", "Centre", "Globale"].map(zone => (
                          <label key={zone} className="flex items-center gap-2">
                            <input type="checkbox" checked={departementZones.includes(zone)} onChange={() => toggleDepartementZone(zone)} className="h-5 w-5 text-blue-500" />
                            {zone}
                          </label>
                        ))}
                      </div>
                      <button className="mt-auto w-full bg-[rgba(0,111,238,0.2)] text-[#167ABC] py-2 rounded-xl">
                        Appliquer
                      </button>

                    </div>

                  </div>

                  {/* Right Section (2/3 width) */}
                  <div className="w-2/3 bg-white dark:bg-[#21252D] text-black dark:text-white p-5 rounded-xl border border-transparent dark:border-[#2E3440]">
                    <h1 className="text-sm font-semibold mb-2 text-[#126296] dark:text-[#3B82F6]">Stratégie Commerciale</h1>
                    {/* Stratégie Commerciale */}
                    <div className="flex gap-4">
                      {/* First input */}
                      <div className="flex-1 flex flex-col">
                        <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2 h-6">
                          Objectif de vente
                          <span className="text-[#746D38] text-lg font-bold">ⓘ</span>
                        </label>

                        <div className="relative">
                          <input
                            type="number"
                            value={objectifVente}
                            readOnly
                            className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-[#746D38] appearance-none"
                          />

                          {/* +/- buttons */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                            <button
                              type="button"
                              onClick={() => setObjectifVente(p => Math.max(0, p - 1))}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={min} alt="Minus" className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setObjectifVente(p => p + 1)}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Second input */}
                      <div className="flex-1 flex flex-col">
                        <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2 h-6">
                          Prix par unité
                          <span className="text-[#746D38] text-lg font-bold">ⓘ</span>
                        </label>

                        <div className="relative">
                          <input
                            type="number"
                            value={prixUnite}
                            readOnly
                            className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-[#746D38] appearance-none"
                          />

                          {/* +/- buttons */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                            <button
                              type="button"
                              onClick={() => setPrixUnite(p => Math.max(0, p - 1))}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={min} alt="Minus" className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setPrixUnite(p => p + 1)}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Paiement échelonné */}
                    <div className="w-full max-w-xl flex flex-col gap-3">

                      {/* Title */}
                      <div className="flex items-center gap-1">
                        <span className="text-base font-semibold">Paiement échelonné</span>
                        <span className="text-sky-600 cursor-pointer">ⓘ</span>
                      </div>

                      {/* 3 Unité inputs */}
                      <div className="flex justify-between">
                        <input
                          type="number"
                          placeholder="Unité"
                          value={paiement.comptant}
                          onChange={(e) => setPaiement({ ...paiement, comptant: Number(e.target.value) })}
                          className="w-24 px-3 py-1 rounded-lg border border-[#167ABC] text-center placeholder-stone-300 focus:border-[#167ABC] focus:ring-2 focus:ring-[#167ABC] focus:outline-none"
                        />

                        <input
                          type="number"
                          placeholder="Unité"
                          value={paiement.trimestre2}
                          onChange={(e) => setPaiement({ ...paiement, trimestre2: Number(e.target.value) })}
                          className="w-24 px-3 py-1 rounded-lg border border-[#167ABC] text-center placeholder-stone-300 focus:border-[#167ABC] focus:ring-2 focus:ring-[#167ABC] focus:outline-none"
                        />
                        <input
                          type="number"
                          placeholder="Unité"
                          value={paiement.trimestre3}
                          onChange={(e) => setPaiement({ ...paiement, trimestre3: Number(e.target.value) })}
                          className="w-24 px-3 py-1 rounded-lg border border-[#167ABC] text-center placeholder-stone-300 focus:border-[#167ABC] focus:ring-2 focus:ring-[#167ABC] focus:outline-none"
                        />
                      </div>

                      {/* Slider */}
                      <div className="relative h-12 flex items-center">

                        {/* Blue line */}
                        <div className="w-full h-3 bg-sky-600 rounded-xl"></div>

                        {/* Left knob */}
                        <div className="absolute left-5 top-1/2 -translate-y-1/2">
                          <div className="w-2 h-9 bg-white border-2 border-sky-600 rounded-full"></div>
                        </div>

                        {/* Middle knob */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                          <div className="w-2 h-9 bg-white border-2 border-sky-600 rounded-full"></div>
                        </div>

                        {/* Right knob */}
                        <div className="absolute right-5 top-1/2 -translate-y-1/2">
                          <div className="w-2 h-9 bg-white border-2 border-sky-600 rounded-full"></div>
                        </div>
                      </div>

                      {/* Labels */}
                      <div className="flex justify-between text-sm">
                        <span>Comptant</span>
                        <span>2 Trimestres</span>
                        <span>3 Trimestres</span>
                      </div>
                    </div>

                    {/* Lots */}
                    <div className="flex gap-4">
                      {/* First input */}
                      <div className="flex-1 flex flex-col">
                        <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2 h-6">
                          Lots
                          <span className="text-[#746D38] text-lg font-bold">ⓘ</span>
                        </label>

                        <div className="relative">
                          <input
                            type="number"
                            value={lots}
                            readOnly
                            className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-[#746D38] appearance-none"
                          />

                          {/* +/- buttons */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                            <button
                              type="button"
                              onClick={() => setLots(p => Math.max(0, p - 1))}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={min} alt="Minus" className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setLots(p => p + 1)}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Second input */}
                      <div className="flex-1 flex flex-col">
                        <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2 h-6">
                          {/* Empty label to match height */}
                          <span className="text-[#746D38] text-lg font-bold">&nbsp;</span>
                        </label>

                        <div className="relative">
                          <input
                            type="number"
                            value={effectif}
                            readOnly
                            className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-[#746D38] appearance-none"
                          />

                          {/* +/- buttons */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                            <button
                              type="button"
                              onClick={decrement}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={min} alt="Minus" className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={increment}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>


                  </div>
                </div>

              </div>

              {/* bottom Form - with white background */}
              <div className="flex flex-col space-y-3 bg-white text-black p-5 rounded-xl">
                <div className="flex flex-wrap gap-4 p-1 bg-white rounded-xl">
                  {/* Bas de gamme button */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button className="w-full bg-blue-600 text-white py-2 rounded-xl">
                      Bas de gamme
                    </button>
                  </div>

                  {/* Moyenne gamme button */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button className="w-full bg-blue-600 text-white py-2 rounded-xl">
                      Moyenne gamme
                    </button>
                  </div>

                  {/* Haut de gamme button */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button className="w-full bg-blue-600 text-white py-2 rounded-xl">
                      Haut de gamme
                    </button>
                  </div>
                </div>
                {/* Choix des arguments commerciaux */}
                <div>
                  <label className="text-sm font-semibold mb-2 text-[#126296]">Choix des arguments commerciaux</label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      "Prix compétitif", "Caractéristiques de base et essentielles", "Quantités disponibles",
                      "Remises et promotions", "Facilité à utiliser", "Garantie du produit",
                      "Design et pratique", "Tutoriel pour assistance en ligne",
                      "S’adapte à vos besoins", "Délais de livraisons rapides"
                    ].map(option => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={argumentsCommerciaux.includes(option)}
                          onChange={() => toggleArgumentCommercial(option)}
                          className="h-5 w-5 text-blue-500"
                        />
                        {option}
                      </label>
                    ))}
                  </div>

                </div>


              </div>
              {/* Footer buttons */}
              <div className="flex gap-4">
                {/* Annuler button */}
                <button
                  className="flex-1 h-12 px-6 bg-white text-[#126296] font-semibold text-sm rounded-[14px] border border-[#126296] flex items-center justify-center hover:bg-[#f0f7fc]"
                >
                  Annuler
                </button>

                {/* Confirmer button */}
                <button
                  onClick={handleConfirmerDecision}
                  className="flex-1 h-12 px-6 bg-[#167ABC] text-white font-semibold text-sm rounded-[12px] flex items-center justify-center hover:bg-[#145a8f]"
                >
                  Confirmer
                </button>
              </div>

            </div>
          </div>


          {/* RIGHT FORM */}
          <div className="bg-[#F3F0DF] dark:bg-[#2D2A1C]/70 transition-colors duration-300 text-white p-5 rounded-xl border border-transparent dark:border-[#4E4926]/30">
            <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-6">
              Force de vente
            </h2>
            {/* Forms stacked vertically */}
            <div className="space-y-8">

              {/* top Form - with white background */}
              <div className="flex flex-col text-black dark:text-white p-3 rounded-xl bg-zinc-50 dark:bg-[#1A1D23] border border-transparent dark:border-[#2E3440]">

                <div className="flex flex-wrap gap-4 p-1 bg-white dark:bg-[#21252D] rounded-xl border border-transparent dark:border-[#2E3440]">
                  {/* Bas de gamme */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button
                      type="button"
                      onClick={() => setForceGamme('Bas de gamme')}
                      className={`w-full h-12 px-6 rounded-xl text-base font-semibold ${forceGamme === 'Bas de gamme' ? 'bg-[#C2B65E] text-[#3A371C]' : 'bg-white text-[#C2B65E] outline outline-1 outline-[#C2B65E]'}`}
                    >
                      Bas de gamme
                    </button>
                  </div>

                  {/* Moyenne gamme */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button
                      type="button"
                      onClick={() => setForceGamme('Moyenne gamme')}
                      className={`w-full h-12 px-6 rounded-xl text-base font-semibold ${forceGamme === 'Moyenne gamme' ? 'bg-[#C2B65E] text-[#3A371C]' : 'bg-white text-[#C2B65E] outline outline-1 outline-[#C2B65E]'}`}
                    >
                      Moyenne gamme
                    </button>
                  </div>

                  {/* Haut de gamme */}
                  <div className="flex-1 min-w-[120px] sm:w-1/3 md:w-1/4">
                    <button
                      type="button"
                      onClick={() => setForceGamme('Haut de gamme')}
                      className={`w-full h-12 px-6 rounded-xl text-base font-semibold ${forceGamme === 'Haut de gamme' ? 'bg-[#C2B65E] text-[#3A371C]' : 'bg-white text-[#C2B65E] outline outline-1 outline-[#C2B65E]'}`}
                    >
                      Haut de gamme
                    </button>
                  </div>
                </div>

                <div className="flex">

                  {/* Left Section (1/3 width) */}
                  <div className="w-1/3 bg-white dark:bg-[#21252D] text-black dark:text-white p-5 rounded-xl border border-transparent dark:border-[#2E3440]">
                    {/* Zone */}
                    <div className="flex flex-col h-full">
                      <label className="text-sm font-semibold mb-2">Zone</label>
                      <div className="flex flex-col space-y-2 flex-grow">
                        {["Nord", "Sud", "Centre", "Globale"].map(zone => (
                          <label key={zone} className="flex items-center gap-2">
                            <input type="checkbox" checked={forceZones.includes(zone)} onChange={() => toggleForceZone(zone)} className="h-5 w-5 text-blue-500" />
                            {zone}
                          </label>
                        ))}
                      </div>
                      <button className="mt-auto w-full bg-[#F3F0DF] dark:bg-[#4E4926]/30 text-black dark:text-white py-2 rounded-xl transition-colors">
                        Appliquer
                      </button>
                    </div>
                  </div>

                  {/* Right Section (2/3 width) */}
                  <div className="w-2/3 bg-zinc-50 dark:bg-[#1A1D23] text-black dark:text-white p-5 rounded-xl border border-transparent dark:border-[#2E3440]">

                    <div>
                      <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2">
                        Nombre de commerciaux
                        <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                      </label>

                      <div className="relative">
                        <input
                          type="number"
                          value={nombreCommerciaux}
                          readOnly
                          className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                        />

                        {/* +/- buttons */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                          <button
                            type="button"
                            onClick={() => setNombreCommerciaux(p => Math.max(0, p - 1))}
                            className="rounded-2xl flex items-center justify-center hover:bg-blue-50"
                          >
                            <img src={min} alt="Minus" className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setNombreCommerciaux(p => p + 1)}
                            className="rounded-2xl flex items-center justify-center hover:bg-blue-50"
                          >
                            <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2">
                        Objectif de vente par commercial
                        <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                      </label>

                      <div className="relative">
                        <input
                          type="number"
                          value={objectifVenteParCommercial}
                          readOnly
                          className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                        />

                        {/* +/- buttons */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                          <button
                            type="button"
                            onClick={() => setObjectifVenteParCommercial(p => Math.max(0, p - 1))}
                            className="rounded-2xl flex items-center justify-center hover:bg-blue-50"
                          >
                            <img src={min} alt="Minus" className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setObjectifVenteParCommercial(p => p + 1)}
                            className="rounded-2xl flex items-center justify-center hover:bg-blue-50"
                          >
                            <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      {/* First input */}
                      <div className="flex-1">
                        <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2">
                          Salaire
                          <span className="text-[#746D38] text-lg font-bold">ⓘ</span>
                        </label>

                        <div className="relative">
                          <input
                            type="number"
                            value={salaire}
                            readOnly
                            className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-[#746D38] appearance-none"
                          />

                          {/* +/- buttons */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                            <button
                              type="button"
                              onClick={() => setSalaire(p => Math.max(0, p - 1))}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={min} alt="Minus" className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setSalaire(p => p + 1)}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Second input */}
                      <div className="flex-1">
                        <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2">
                          Commission sur vente
                          <span className="text-[#746D38] text-lg font-bold">ⓘ</span>
                        </label>

                        <div className="relative">
                          <input
                            type="number"
                            value={commissionSurVente}
                            readOnly
                            className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-[#746D38] appearance-none"
                          />

                          {/* +/- buttons */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                            <button
                              type="button"
                              onClick={() => setCommissionSurVente(p => Math.max(0, p - 1))}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={min} alt="Minus" className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setCommissionSurVente(p => p + 1)}
                              className="rounded-2xl flex items-center justify-center hover:bg-[#746D38]/10"
                            >
                              <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 mb-2">
                        Budget fidélisation des clients.
                        <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                      </label>

                      <div className="relative">
                        <input
                          type="number"
                          value={budgetFidelisation}
                          readOnly
                          className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-16 text-sm text-zinc-900 dark:text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                        />

                        {/* +/- buttons */}
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0.5">
                          <button
                            type="button"
                            onClick={() => setBudgetFidelisation(p => Math.max(0, p - 1))}
                            className="rounded-2xl flex items-center justify-center hover:bg-blue-50"
                          >
                            <img src={min} alt="Minus" className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setBudgetFidelisation(p => p + 1)}
                            className="rounded-2xl flex items-center justify-center hover:bg-blue-50"
                          >
                            <img src={add} alt="Plus" className="w-5 h-5 rotate-180" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* bottom Form - with white background */}
              <div className="flex flex-col bg-[#F3F0DF] text-black rounded-xl">

                {/* Choix des arguments commerciaux */}
                <div className="flex space-x-8 ">

                  {/* Left Part */}
                  <div className="bg-zinc-50 rounded-xl p-4" >
                    <h3 className="font-semibold mb-4 text-zinc-800">Avantages</h3>

                    {/* Voiture Card */}
                    <div className="bg-white rounded-xl shadow-[0_0_4px_rgba(0,0,0,0.25)] p-4">
                      {/* Header */}
                      <label className="flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-3">
                          {/* REAL CHECKBOX */}
                          <input
                            type="checkbox"
                            checked={isVoitureChecked}
                            onChange={(e) => setIsVoitureChecked(e.target.checked)}
                            className="w-5 h-5 accent-[#C2B65E]"
                          />
                          <span className="text-zinc-800 text-base">Voiture</span>
                        </div>

                        {/* Chevron */}
                        <svg
                          className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${isVoitureChecked ? "rotate-180" : ""
                            }`}
                          viewBox="0 0 16 8"
                          fill="none"
                        >
                          <path
                            d="M1 1L8 7L15 1"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </label>

                      {/* Collapsible Content */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ${isVoitureChecked ? "max-h-40 mt-4" : "max-h-0"
                          }`}
                      >
                        <div className="bg-zinc-50 rounded-lg p-3 space-y-3">
                          <label className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={typeVoiture.includes('Hybride')}
                              onChange={() => toggleTypeVoiture('Hybride')}
                              className="w-5 h-5 accent-[#C2B65E]"
                            />
                            <span className="text-zinc-800 text-base">Hybride</span>
                          </label>

                          <label className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={typeVoiture.includes('Electric')}
                              onChange={() => toggleTypeVoiture('Electric')}
                              className="w-5 h-5 accent-[#C2B65E]"
                            />
                            <span className="text-zinc-800 text-base">Electric</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Indemnité */}
                    <div className="mt-4 bg-white rounded-xl shadow-[0_0_4px_rgba(0,0,0,0.25)] p-4">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={indemniteDeplacement}
                          onChange={(e) => setIndemniteDeplacement(e.target.checked)}
                          className="w-5 h-5 accent-[#C2B65E]"
                        />
                        <span className="text-zinc-800 text-base">
                          Indemnité de déplacement/km
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Right Part */}
                  <div className="w-full md:w-1/2 ">
                    <div className="bg-zinc-50 rounded-xl p-4">
                      {/* Title */}
                      <h3 className="text-[17px] font-semibold text-[#4E4926] mb-4">
                        Formations
                      </h3>

                      {/* Checkbox List */}
                      <div className="space-y-3">
                        {options.map((option) => (
                          <label
                            key={option}
                            className="flex items-center gap-3 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={selected.includes(option)}
                              onChange={() => toggleOption(option)}
                              className="w-5 h-5 accent-[#C2B65E]"
                            />
                            <span className="text-zinc-800 text-base">
                              {option}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Footer buttons */}
              <div className="flex gap-4">
                {/* Annuler */}
                <button
                  type="button"
                  className="w-full h-12 px-6 bg-white rounded-[14px]
               outline outline-1 outline-[#746D38] outline-offset-[-1px]
               text-[#746D38] text-sm font-semibold"
                >
                  Annuler
                </button>

                {/* Confirmer */}
                <button
                  type="button"
                  onClick={handleConfirmerForceDeVente}
                  className="w-full h-12 px-6 bg-[#C2B65E] rounded-xl
               text-[#3A371C] text-base font-semibold"
                >
                  Confirmer
                </button>
              </div>

            </div>
          </div>
        </div>

        <br />
        <div 
          onClick={() => setIsTutorielOpen(true)}
          className="w-full max-w-[1707px] h-20 relative bg-[#167ABC] rounded-tl-[20px] rounded-tr-[20px] shadow-[0_-4px_10px_rgba(22,122,188,0.25)] flex justify-center items-center cursor-pointer hover:opacity-90 transition-all active:scale-[0.995] mx-auto"
        >
          <div className="flex items-center gap-3.5">
            <img src={Bill} alt="Bill icon" className="w-6 h-6 object-contain" />
            <div className="text-white text-xl font-bold font-['Inter'] leading-6">
              Tutoriel Direction Commerciale
            </div>
            <img src={Unread} alt="Unread icon" className="w-7 h-7 object-contain" />
          </div>
        </div>

        <br />
      </div>
      <KpiModal isOpen={!!activeModal} onClose={() => setActiveModal(null)} type={activeModal?.type} kpi={activeModal?.kpi} />
      <TutorielCommModal isOpen={isTutorielOpen} onClose={() => setIsTutorielOpen(false)} />
    </div>
  );
}

export default DirectionCommerciale;