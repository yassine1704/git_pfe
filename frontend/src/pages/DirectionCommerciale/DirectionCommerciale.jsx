import React, { useState, useEffect } from "react";
import { CheckCircle, AlertCircle, BarChart2, Lightbulb, Download, ChevronDown, X } from "lucide-react";
import { toast } from 'react-toastify';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import arrowDown from "../../assets/icons/arrow-down.png";
import tuningIcon from "../../assets/icons/solar_tuning-2-linear.png";
import Group from '../../assets/images/Group.png';
import Group2 from '../../assets/images/Group2.png';
import minIcon from '../../assets/icons/minContent.png';
import addIcon from '../../assets/icons/addContent.png';
import Bill from '../../assets/icons/Bill.png';
import Unread from '../../assets/icons/Unread.png';
import TutorielCommModal from "./TutorielCommModal";
import ModuleChatbot from "../../Components/ModuleChatbot/ModuleChatbot";
import Dashboard from "../../Components/dashboard/Dashboard";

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
                {type === 'history' ? <BarChart2 className="text-blue-600" /> : <Lightbulb className="text-yellow-500" />}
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
                      <Line type="monotone" dataKey="value" stroke="#167ABC" strokeWidth={4} dot={{ r: 6, fill: "#167ABC", strokeWidth: 2, stroke: '#fff' }} />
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
    "Formation technique", "Techniques de vente", "Techniques de négociation",
    "Techniques de communication", "Gestion de stress", "Gestion du temps",
    "Intelligence émotionnelle", "Coaching commercial", "Mentoring",
  ];

  const toggleOption = (option) => {
    setSelected((prev) => prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]);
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
        body: JSON.stringify({ directionCommerciale: sectionData })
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
      recrutement: { effectif, qualification, zoneAffectation, formation }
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
        avantages: { voiture: isVoitureChecked, typeVoiture, indemniteDeplacement },
        formations: selected
      }
    });
  };

  return (
    <div className="w-full min-h-screen flex flex-col pb-10">

      {/* Dashboard Commercial Centralisé */}
      <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8 pb-6">
        <Dashboard
          title="Direction Commerciale"
          chartTitle="Statistiques de Vente"
          kpiData={kpiData}
          chartData={chartData}
          adviceItems={adviceItems}
          activeFilter="Tous"
          filterOptions={["Tous"]}
          onFilterChange={() => { }}
          loading={false}
        />
      </div>

      <br />

      {/* RECRUITMENT FORM */}
      <div className="mx-2 sm:mx-4 md:mx-6 lg:mx-8 bg-white dark:bg-[#1A1D23] border border-gray-200 dark:border-[#2E3440] rounded-xl p-4 sm:p-6 transition-colors duration-300 shadow-sm">
        <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-6">
          Besoins en recrutement
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* LEFT – FORM */}
          <div className="w-full space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-200 mb-2">
                Effectif <span className="text-blue-500 text-lg font-bold">ⓘ</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={effectif}
                  readOnly
                  className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] bg-transparent text-gray-900 dark:text-white px-4 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 appearance-none"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-0">
                  <button type="button" onClick={decrement} className="p-1 hover:bg-blue-50 dark:hover:bg-blue-900/10 rounded-lg"><img src={minIcon} className="w-5 h-5" /></button>
                  <button type="button" onClick={increment} className="p-1 hover:bg-blue-50 dark:hover:bg-blue-900/10 rounded-lg"><img src={addIcon} className="w-5 h-5 rotate-180" /></button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-200 mb-2">
                  Qualification <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                </label>
                <div className="relative">
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-10 text-sm bg-white dark:bg-transparent text-gray-900 dark:text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" className="dark:bg-[#1A1D23]"></option>
                    <option className="dark:bg-[#1A1D23]">Junior</option>
                    <option className="dark:bg-[#1A1D23]">Confirmé</option>
                    <option className="dark:bg-[#1A1D23]">Senior</option>
                  </select>
                  <img src={arrowDown} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4" />
                </div>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-200 mb-2">
                  Zone d’affectation <span className="text-blue-500 text-lg font-bold">ⓘ</span>
                </label>
                <div className="relative">
                  <select
                    value={zoneAffectation}
                    onChange={(e) => setZoneAffectation(e.target.value)}
                    className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] px-4 pr-10 text-sm bg-white dark:bg-transparent text-gray-900 dark:text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="" className="dark:bg-[#1A1D23]">Choisir</option>
                    <option className="dark:bg-[#1A1D23]">Nord</option>
                    <option className="dark:bg-[#1A1D23]">Centre</option>
                    <option className="dark:bg-[#1A1D23]">Sud</option>
                  </select>
                  <img src={arrowDown} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4" />
                </div>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-200 mb-2">
                Formation <span className="text-blue-500 text-lg font-bold">ⓘ</span>
              </label>
              <input
                type="text"
                placeholder="Formation requise"
                value={formation}
                onChange={(e) => setFormation(e.target.value)}
                className="w-full h-12 rounded-2xl border border-gray-300 dark:border-[#2E3440] bg-transparent text-gray-900 dark:text-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button type="button" className="flex-1 h-12 rounded-2xl border border-blue-600 text-blue-600 font-semibold text-sm hover:bg-blue-50 transition">
                Annuler
              </button>
              <button type="button" onClick={handleConfirmerBesoins} className="flex-1 h-12 rounded-2xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition">
                Confirmer
              </button>
            </div>
          </div>
          {/* RIGHT – IMAGE */}
          <div className="hidden lg:flex justify-center items-center">
            <img src={Group2} alt="Recrutement" className="w-full max-w-sm object-contain" />
          </div>
        </div>
      </div>

      {/* VOS DECISIONS GRID */}
      <div className="mx-2 sm:mx-4 md:mx-6 lg:mx-8 mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

        {/* Département Commerciale */}
        <div className="bg-[#CDE3F2] dark:bg-[#1E2A3B]/70 transition-colors duration-300 text-white p-4 sm:p-6 rounded-xl border border-transparent dark:border-[#2E3440] flex flex-col h-full">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-6">
            Vos décisions : Département Commerciale
          </h2>

          <div className="flex-1 flex flex-col space-y-6">
            <div className="flex flex-wrap gap-2 p-2 bg-white dark:bg-[#21252D] rounded-xl shadow-sm">
              {['Bas de gamme', 'Moyenne gamme', 'Haut de gamme'].map(gamme => (
                <button
                  key={gamme}
                  onClick={() => setDepartementGamme(gamme)}
                  className={`flex-1 min-w-[100px] py-2 px-2 rounded-xl border border-blue-600 font-semibold text-xs sm:text-sm transition-all ${departementGamme === gamme ? 'bg-blue-600 text-white' : 'bg-white dark:bg-transparent text-blue-600'}`}
                >
                  {gamme}
                </button>
              ))}
            </div>

            <div className="flex flex-col xl:flex-row gap-6">
              <div className="w-full xl:w-1/3 bg-white dark:bg-[#21252D] text-black dark:text-white p-5 rounded-xl shadow-sm flex flex-col">
                <label className="text-sm font-bold mb-4 text-blue-600 uppercase tracking-wider">Zone</label>
                <div className="grid grid-cols-2 xl:grid-cols-1 gap-3 mb-6">
                  {["Nord", "Sud", "Centre", "Globale"].map(zone => (
                    <label key={zone} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" checked={departementZones.includes(zone)} onChange={() => toggleDepartementZone(zone)} className="h-5 w-5 rounded text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-blue-600 transition-colors">{zone}</span>
                    </label>
                  ))}
                </div>
                <button className="mt-auto w-full bg-blue-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors">Appliquer</button>
              </div>

              <div className="w-full xl:w-2/3 bg-white dark:bg-[#21252D] text-black dark:text-white p-5 rounded-xl shadow-sm flex flex-col gap-6">
                <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider">Stratégie Commerciale</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Objectif de vente <span className="text-blue-500">ⓘ</span></label>
                    <div className="relative">
                      <input type="number" value={objectifVente} readOnly className="w-full h-11 rounded-xl border border-gray-200 dark:border-[#2E3440] bg-transparent px-4 pr-16 text-sm font-bold" />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex">
                        <button onClick={() => setObjectifVente(p => Math.max(0, p - 1))} className="p-1"><img src={minIcon} className="w-4 h-4" /></button>
                        <button onClick={() => setObjectifVente(p => p + 1)} className="p-1"><img src={addIcon} className="w-4 h-4 rotate-180" /></button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Prix par unité <span className="text-blue-500">ⓘ</span></label>
                    <div className="relative">
                      <input type="number" value={prixUnite} readOnly className="w-full h-11 rounded-xl border border-gray-200 dark:border-[#2E3440] bg-transparent px-4 pr-16 text-sm font-bold" />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex">
                        <button onClick={() => setPrixUnite(p => Math.max(0, p - 1))} className="p-1"><img src={minIcon} className="w-4 h-4" /></button>
                        <button onClick={() => setPrixUnite(p => p + 1)} className="p-1"><img src={addIcon} className="w-4 h-4 rotate-180" /></button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Paiement échelonné</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['comptant', 'trimestre2', 'trimestre3'].map(k => (
                      <input key={k} type="number" value={paiement[k]} onChange={(e) => setPaiement({ ...paiement, [k]: Number(e.target.value) })} className="w-full h-10 rounded-lg border border-blue-600/30 bg-transparent text-center text-sm font-bold outline-none focus:border-blue-600" />
                    ))}
                  </div>
                  <div className="relative h-6 flex items-center px-4">
                    <div className="w-full h-2 bg-blue-600 rounded-full" />
                    <div className="absolute left-4 w-1.5 h-6 bg-white border-2 border-blue-600 rounded-full" />
                    <div className="absolute left-1/2 -translate-x-1/2 w-1.5 h-6 bg-white border-2 border-blue-600 rounded-full" />
                    <div className="absolute right-4 w-1.5 h-6 bg-white border-2 border-blue-600 rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#21252D] text-black dark:text-white p-5 rounded-xl shadow-sm">
              <label className="text-sm font-bold mb-4 block text-blue-600 uppercase tracking-wider">Arguments commerciaux</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "Prix compétitif", "Caractéristiques de base et essentielles", "Quantités disponibles",
                  "Remises et promotions", "Facilité à utiliser", "Garantie du produit",
                  "Design et pratique", "Tutoriel pour assistance en ligne",
                  "S’adapte à vos besoins", "Délais de livraisons rapides"
                ].map(opt => (
                  <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" checked={argumentsCommerciaux.includes(opt)} onChange={() => toggleArgumentCommercial(opt)} className="h-5 w-5 rounded text-blue-600" />
                    <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex-1 h-12 bg-white dark:bg-transparent text-blue-600 border border-blue-600 rounded-xl font-bold text-sm">Annuler</button>
              <button onClick={handleConfirmerDecision} className="flex-1 h-12 bg-[#167ABC] text-white rounded-xl font-bold text-sm hover:bg-[#145a8f] shadow-md transition-all active:scale-95">Confirmer</button>
            </div>
          </div>
        </div>

        {/* Force de vente */}
        <div className="bg-[#F3F0DF] dark:bg-[#2D2A1C]/70 transition-colors duration-300 text-white p-4 sm:p-6 rounded-xl border border-transparent dark:border-[#4E4926]/30 flex flex-col h-full">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-6">Force de vente</h2>

          <div className="flex-1 flex flex-col space-y-6">
            <div className="flex flex-wrap gap-2 p-2 bg-white dark:bg-[#21252D] rounded-xl shadow-sm">
              {['Bas de gamme', 'Moyenne gamme', 'Haut de gamme'].map(gamme => (
                <button
                  key={gamme}
                  onClick={() => setForceGamme(gamme)}
                  className={`flex-1 min-w-[100px] h-11 rounded-xl text-xs sm:text-sm font-bold transition-all ${forceGamme === gamme ? 'bg-[#C2B65E] text-[#3A371C]' : 'bg-white dark:bg-transparent text-[#C2B65E] border border-[#C2B65E]'}`}
                >
                  {gamme}
                </button>
              ))}
            </div>

            <div className="flex flex-col xl:flex-row gap-6">
              <div className="w-full xl:w-1/3 bg-white dark:bg-[#21252D] text-black dark:text-white p-5 rounded-xl shadow-sm flex flex-col">
                <label className="text-sm font-bold mb-4 text-[#746D38] uppercase tracking-wider">Zone</label>
                <div className="grid grid-cols-2 xl:grid-cols-1 gap-3 mb-6">
                  {["Nord", "Sud", "Centre", "Globale"].map(zone => (
                    <label key={zone} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={forceZones.includes(zone)} onChange={() => toggleForceZone(zone)} className="h-5 w-5 rounded text-[#C2B65E]" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{zone}</span>
                    </label>
                  ))}
                </div>
                <button className="mt-auto w-full bg-[#F3F0DF] dark:bg-[#4E4926]/30 text-[#3A371C] py-2.5 rounded-xl text-sm font-bold hover:bg-[#e6e0c0] transition-colors">Appliquer</button>
              </div>

              <div className="w-full xl:w-2/3 bg-white dark:bg-[#21252D] text-black dark:text-white p-5 rounded-xl shadow-sm flex flex-col gap-5">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Nombre de commerciaux</label>
                    <div className="relative">
                      <input type="number" value={nombreCommerciaux} readOnly className="w-full h-11 rounded-xl border border-gray-200 dark:border-[#2E3440] bg-transparent px-4 pr-16 text-sm font-bold" />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex">
                        <button onClick={() => setNombreCommerciaux(p => Math.max(0, p - 1))} className="p-1"><img src={minIcon} className="w-4 h-4 opacity-70" /></button>
                        <button onClick={() => setNombreCommerciaux(p => p + 1)} className="p-1"><img src={addIcon} className="w-4 h-4 rotate-180 opacity-70" /></button>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Objectif / commercial</label>
                    <div className="relative">
                      <input type="number" value={objectifVenteParCommercial} readOnly className="w-full h-11 rounded-xl border border-gray-200 dark:border-[#2E3440] bg-transparent px-4 pr-16 text-sm font-bold" />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex">
                        <button onClick={() => setObjectifVenteParCommercial(p => Math.max(0, p - 1))} className="p-1"><img src={minIcon} className="w-4 h-4 opacity-70" /></button>
                        <button onClick={() => setObjectifVenteParCommercial(p => p + 1)} className="p-1"><img src={addIcon} className="w-4 h-4 rotate-180 opacity-70" /></button>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Salaire</label>
                      <div className="relative">
                        <input type="number" value={salaire} readOnly className="w-full h-10 rounded-lg border border-gray-200 bg-transparent px-3 pr-10 text-sm font-bold" />
                        <div className="absolute right-1 top-1/2 -translate-y-1/2 flex flex-col">
                          <button onClick={() => setSalaire(p => p + 1)} className="p-0.5"><img src={addIcon} className="w-3 h-3 rotate-180 opacity-50" /></button>
                          <button onClick={() => setSalaire(p => Math.max(0, p - 1))} className="p-0.5"><img src={minIcon} className="w-3 h-3 opacity-50" /></button>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase">Commission</label>
                      <div className="relative">
                        <input type="number" value={commissionSurVente} readOnly className="w-full h-10 rounded-lg border border-gray-200 bg-transparent px-3 pr-10 text-sm font-bold" />
                        <div className="absolute right-1 top-1/2 -translate-y-1/2 flex flex-col">
                          <button onClick={() => setCommissionSurVente(p => p + 1)} className="p-0.5"><img src={addIcon} className="w-3 h-3 rotate-180 opacity-50" /></button>
                          <button onClick={() => setCommissionSurVente(p => Math.max(0, p - 1))} className="p-0.5"><img src={minIcon} className="w-3 h-3 opacity-50" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#21252D] rounded-xl p-5 shadow-sm">
                <h3 className="font-bold text-[#746D38] mb-4 text-xs uppercase">Avantages</h3>
                <div className="space-y-3">
                  <div className="bg-zinc-50 dark:bg-zinc-900/30 rounded-xl p-3 border border-zinc-100 dark:border-zinc-800">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" checked={isVoitureChecked} onChange={(e) => setIsVoitureChecked(e.target.checked)} className="h-5 w-5 text-[#C2B65E]" />
                        <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">Voiture</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isVoitureChecked ? 'rotate-180' : ''}`} />
                    </label>
                    {isVoitureChecked && (
                      <div className="mt-3 pt-3 border-t flex gap-4">
                        {['Hybride', 'Electric'].map(t => (
                          <label key={t} className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" checked={typeVoiture.includes(t)} onChange={() => toggleTypeVoiture(t)} className="h-4 w-4 text-[#C2B65E]" />
                            <span className="text-xs text-gray-600">{t}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                  <label className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-900/30 rounded-xl border border-zinc-100 dark:border-zinc-800 cursor-pointer">
                    <input type="checkbox" checked={indemniteDeplacement} onChange={(e) => setIndemniteDeplacement(e.target.checked)} className="h-5 w-5 text-[#C2B65E]" />
                    <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">Indemnité déplace.</span>
                  </label>
                </div>
              </div>

              <div className="bg-white dark:bg-[#21252D] rounded-xl p-5 shadow-sm">
                <h3 className="font-bold text-[#746D38] mb-4 text-xs uppercase">Formations</h3>
                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
                  {options.map((opt) => (
                    <label key={opt} className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={selected.includes(opt)} onChange={() => toggleOption(opt)} className="h-4 w-4 text-[#C2B65E]" />
                      <span className="text-[11px] font-medium text-gray-600 dark:text-gray-400">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex-1 h-12 bg-white dark:bg-transparent text-[#746D38] border border-[#746D38] rounded-xl font-bold text-sm">Annuler</button>
              <button onClick={handleConfirmerForceDeVente} className="flex-1 h-12 bg-[#C2B65E] text-[#3A371C] rounded-xl font-bold text-sm hover:bg-[#b0a550] shadow-md transition-all active:scale-95">Confirmer</button>
            </div>
          </div>
        </div>
      </div>

      <br />
      <div className="px-2 sm:px-4 md:px-6 lg:px-8 mt-6 mb-24">
        <div
          onClick={() => setIsTutorielOpen(true)}
          className="w-full max-w-[1707px] h-16 sm:h-20 relative bg-[#167ABC] rounded-2xl sm:rounded-tl-[20px] sm:rounded-tr-[20px] shadow-lg flex justify-center items-center cursor-pointer hover:opacity-90 transition-all active:scale-[0.99] mx-auto overflow-hidden group"
        >
          <div className="flex items-center gap-3.5 relative z-10 px-4">
            <img src={Bill} alt="Bill" className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
            <div className="text-white text-sm sm:text-lg md:text-xl font-bold font-['Inter'] uppercase text-center">
              Tutoriel Direction Commerciale
            </div>
            <img src={Unread} alt="Unread" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />
          </div>
        </div>
      </div>

      <br />
      <KpiModal isOpen={!!activeModal} onClose={() => setActiveModal(null)} type={activeModal?.type} kpi={activeModal?.kpi} />
      <TutorielCommModal isOpen={isTutorielOpen} onClose={() => setIsTutorielOpen(false)} />

      <ModuleChatbot
        moduleName="commercial"
        title="Expert Commercial Support"
        accentColor="#167ABC"
        greeting="Bonjour ! Je suis votre conseiller Commercial. Besoin d'aide pour vos objectifs de vente ou la gestion de votre force de vente ?"
      />
    </div>
  );
}

export default DirectionCommerciale;