import React, { useState, useEffect, useMemo } from "react";
import factoryIcon from "../../assets/images/pro.png";
import ProductionNeeds from "./ProductionNeeds";
import MachineManagement from "./MachineManagement";
import { Info, Plus, Minus } from "lucide-react";
import api from "../../api/axios";
import Dashboard from "../../Components/dashboard/Dashboard";
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';
import TutorielProdModal from "./TutorielProdModal";
import ModuleChatbot from '../../Components/ModuleChatbot/ModuleChatbot';
import productionService from "../../api/productionService";

const options = ["NRK", "PYK", "MAK"];

const ProductionDecision = () => {
    const [activeWorkshop, setActiveWorkshop] = useState(1);
    const [quantity, setQuantity] = useState(0);
    const [component1, setComponent1] = useState("");
    const [component2, setComponent2] = useState("");
    const [packaging, setPackaging] = useState("");
    const [message, setMessage] = useState({ show: false, text: "", error: false });
    const [allDecisions, setAllDecisions] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [isTutorielOpen, setIsTutorielOpen] = useState(false);

    // --- Dashboard logic starts here ---
    const [stats, setStats] = useState(null);
    const [history, setHistory] = useState([]);
    const [activeFilter, setActiveFilter] = useState("Tous");
    const [dashboardLoading, setDashboardLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                setDashboardLoading(true);
                const [statsData, historyData] = await Promise.all([
                    productionService.getStats(),
                    productionService.getHistory()
                ]);
                setStats(statsData);
                setHistory(historyData || []);
            } catch (error) {
                console.error("Erreur chargement Dashboard Production:", error);
            } finally {
                setDashboardLoading(false);
            }
        };
        load();
    }, [refreshTrigger]);

    const dashboardData = useMemo(() => {
        const fixedLabels = ["1 FEB", "14 FEB", "28 FEB", "1 MAR", "7 MAR", "14 MAR", "30 MAR"];
        const rawData = history.length > 0 ? history : fixedLabels.map(label => ({
            date: label,
            value: 150 + Math.random() * 100
        }));

        const cData = rawData.map(item => {
            let val = item.value || 0;
            let dateStr = item.date;
            if (typeof dateStr === 'string' && !isNaN(Date.parse(dateStr))) {
                dateStr = new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).toUpperCase();
            } else if (dateStr instanceof Date) {
                dateStr = dateStr.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).toUpperCase();
            }
            if (activeFilter === "Atelier 1") val = val * 0.45;
            else if (activeFilter === "Atelier 2") val = val * 0.25;
            else if (activeFilter === "Atelier 3") val = val * 0.30;
            return { date: dateStr, value: Math.round(val) };
        });

        const kpis = [
            {
                title: "Quantités produites",
                value: stats ? stats.quantite.total.toLocaleString() : "0",
                trend: "▲ 5.2%",
                color: "blue",
                workshops: stats ? stats.quantite.ateliers : [
                    { name: "Atelier 1", value: "0" },
                    { name: "Atelier 2", value: "0" },
                    { name: "Atelier 3", value: "0" },
                ],
                progress: stats ? stats.usage.total : 0
            },
            {
                title: "Taux d'utilisation des capacités",
                value: stats ? `${stats.usage.total}%` : "0%",
                trend: "▲ 2.1%",
                color: "yellow",
                workshops: stats ? stats.usage.ateliers : [
                    { name: "Atelier 1", value: "0%" },
                    { name: "Atelier 2", value: "0%" },
                    { name: "Atelier 3", value: "0%" },
                ],
                progress: stats ? stats.usage.total : 0
            },
            {
                title: "Coût de production par unité",
                value: stats ? `$${stats.cost.total}` : "$0.00",
                trend: "▼ 1.5%",
                color: "indigo",
                workshops: stats ? stats.cost.ateliers : [
                    { name: "Atelier 1", value: "$0.00" },
                    { name: "Atelier 2", value: "$0.00" },
                    { name: "Atelier 3", value: "$0.00" },
                ],
                progress: stats ? stats.machineHealth : 100
            },
        ];

        const adviceItems = [];
        if (stats) {
            if (stats.usage.total < 30) adviceItems.push({ type: "danger", text: "Attention ! Votre capacité de production est largement sous-utilisée." });
            else if (stats.usage.total > 90) adviceItems.push({ type: "success", text: "Performance optimale ! Vous utilisez presque toute votre capacité." });
            else adviceItems.push({ type: "success", text: "Votre niveau de production est équilibré par rapport à vos capacités." });
            if (stats.machineHealth < 60) adviceItems.push({ type: "danger", text: "Alerte maintenance : L'état moyen de vos machines se dégrade." });
            else adviceItems.push({ type: "success", text: "Félicitations ! Vos machines sont en excellent état." });
        } else {
            adviceItems.push({ type: "danger", text: "En attente des premières décisions de production." });
        }

        return {
            title: "Production",
            chartTitle: "Production Historique",
            kpiData: kpis,
            chartData: cData,
            adviceItems,
            activeFilter,
            filterOptions: ["Tous", "Atelier 1", "Atelier 2", "Atelier 3"],
            onFilterChange: setActiveFilter,
            loading: dashboardLoading
        };
    }, [stats, history, activeFilter, dashboardLoading]);

    const API_URL = import.meta.env.VITE_API_URL;
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');

    const showMessage = (text, error = false) => {
        setMessage({ show: true, text, error });
    };

    useEffect(() => {
        fetchDecisions();
    }, []);

    const fetchDecisions = async () => {
        try {
            const response = await api.get('/player-decisions');
            const result = response.data;
            if (result.success) {
                setAllDecisions(result.decisions);
                setQuantity(result.decisions.production?.quantiteProduire || 0);
                setComponent1(result.decisions.production?.composant1 || "");
                setComponent2(result.decisions.production?.composant2 || "");
                setPackaging(result.decisions.production?.emballage || "");
            }
        } catch (error) {
            console.error("Error fetching decisions:", error);
        }
    };

    useEffect(() => {
        if (message.show) {
            const t = setTimeout(() => setMessage({ ...message, show: false }), 4000);
            return () => clearTimeout(t);
        }
    }, [message]);

    const handleUpdate = async (updateData) => {
        try {
            const response = await api.put('/player-decisions', updateData);
            const result = response.data;
            if (result.success) {
                showMessage("Décision synchronisée !");
                setAllDecisions(result.decisions);
                setRefreshTrigger(prev => prev + 1);
                return true;

            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            showMessage(error.response?.data?.message || error.message || "Erreur de synchronisation", true);
            return false;
        }
    };

    const handleConfirm = async () => {
        if (quantity <= 0)
            return showMessage("La quantité doit être supérieure à zéro.", true);
        if (!component1 || !component2 || !packaging)
            return showMessage("Veuillez sélectionner tous les champs.", true);

        await handleUpdate({
            production: {
                quantiteProduire: quantity,
                composant1: component1,
                composant2: component2,
                emballage: packaging
            }
        });
    };

    const handleCancel = () => {
        setQuantity(0);
        setComponent1("");
        setComponent2("");
        setPackaging("");
    };

    return (
        <div className="w-full max-w-[1700px] mx-auto p-2 sm:p-6 bg-transparent space-y-6 flex flex-col min-h-full">
            <div className="flex-grow space-y-6">
                {/* PART 0: DASHBOARD */}
                {dashboardData.loading ? (
                    <div className="p-10 text-center text-gray-500">Chargement du Dashboard Production...</div>
                ) : (
                    <Dashboard {...dashboardData} />
                )}

                <div className="flex flex-col xl:flex-row gap-4 sm:gap-8 items-stretch">


                    {/* LEFT SIDE: Information Cards (Stacked) */}
                    <div className="flex flex-col gap-6 w-full xl:w-[45%]">
                        <ProductionNeeds data={allDecisions} onUpdate={handleUpdate} />
                    </div>

                    {/* RIGHT SIDE_SIDE: Production Decision Blue Card */}
                    <div className="bg-[#d5eaf4] dark:bg-[#1E2A3B]/70 transition-colors duration-300 rounded-[1.5rem] sm:rounded-[2.5rem] p-5 sm:p-10 shadow-sm border border-transparent dark:border-[#2E3440] flex flex-col w-full xl:w-[55%] relative">
                        <h2 className="text-3xl font-bold font-['Inter'] leading-8 text-black dark:text-white mb-6 mt-2 whitespace-nowrap">
                            Vos décisions : Département production
                        </h2>

                        {/* Workshop tabs */}
                        <div className="bg-white dark:bg-[#1A1D23] rounded-full flex flex-wrap sm:flex-nowrap w-full sm:w-fit mb-8 p-1 sm:p-1.5 shadow-sm border border-transparent dark:border-[#2E3440]">
                            {[1, 2, 3].map((num) => (
                                <button
                                    key={num}
                                    onClick={() => setActiveWorkshop(num)}
                                    className={`flex-1 sm:flex-none px-4 sm:px-10 py-2 sm:py-2.5 text-[13px] sm:text-[15px] font-bold rounded-full transition-all duration-300 whitespace-nowrap
                                        ${activeWorkshop === num ? "bg-[#167ABC] text-white shadow-md shadow-blue-300/50 dark:shadow-none" : "text-gray-400 dark:text-[#5A6478] hover:text-gray-600 dark:hover:text-[#C4CDD8]"}`}
                                >
                                    Atelier {num}
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-col-reverse lg:flex-row gap-8 items-center flex-1 w-full">
                            {/* Form Inputs */}
                            <div className="flex flex-col gap-6 w-full lg:w-[55%]">
                                {/* Quantity */}
                                <div className="w-full max-w-full">
                                    <label className="block text-[14px] sm:text-[15px] font-bold text-gray-800 dark:text-slate-300 mb-2 flex items-center flex-wrap sm:flex-nowrap">
                                        Quantité à produire <Info className="w-4 h-4 text-[#167ABC] ml-1.5 cursor-help" strokeWidth={3} />
                                    </label>

                                    <div className="flex items-center bg-white dark:bg-[#272B35] rounded-2xl px-4 sm:px-6 py-3 shadow-sm border border-transparent dark:border-[#2E3440] focus-within:ring-2 focus-within:ring-blue-100 dark:focus-within:ring-blue-800/50 transition-all">
                                        <input
                                            type="number"
                                            placeholder="Quantité à produire"
                                            value={quantity || ""}
                                            onChange={(e) => setQuantity(Math.max(0, parseInt(e.target.value || 0)))}
                                            className="flex-1 w-1/2 bg-transparent outline-none text-[14px] sm:text-[15px] font-bold text-gray-900 dark:text-white placeholder:text-gray-200 dark:placeholder:text-slate-700 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                        />
                                        <div className="flex gap-[-26px] ml-4">
                                            <button
                                                onClick={() => setQuantity((q) => Math.max(0, q - 1))}
                                                className="w-8 h-8 flex items-center justify-center rounded-2xl hover:bg-blue-50 transition-all active:scale-95 bg-transparent"
                                            >
                                                <img src={minIcon} alt="Minus" className="w-5 h-5 object-contain" />
                                            </button>
                                            <button
                                                onClick={() => setQuantity((q) => q + 1)}
                                                className="w-8 h-8 flex items-center justify-center rounded-2xl hover:bg-blue-50 transition-all active:scale-95 bg-transparent"
                                            >
                                                <img src={addIcon} alt="Plus" className="w-5 h-5 rotate-180 object-contain" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Select Dropdowns */}
                                {[
                                    ["Choix de la matière première: Composant 1", component1, setComponent1],
                                    ["Choix de la matière première: Composant 2", component2, setComponent2],
                                    ["Choix de l’emballage", packaging, setPackaging],
                                ].map(([label, value, setter]) => (
                                    <div key={label} className="w-full max-w-full">
                                        <label className="block text-[14px] sm:text-[15px] font-bold text-gray-800 dark:text-slate-300 mb-2 flex items-center flex-wrap sm:flex-nowrap">
                                            {label} <Info className="w-4 h-4 text-[#167ABC] ml-1.5 cursor-help" strokeWidth={3} />
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={value}
                                                onChange={(e) => setter(e.target.value)}
                                                className="w-full bg-white dark:bg-[#272B35] rounded-2xl px-4 sm:px-6 py-3.5 text-[14px] sm:text-[15px] font-bold text-gray-900 dark:text-[#E8ECF0] outline-none appearance-none shadow-sm border border-transparent dark:border-[#2E3440] focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-800/50 transition-all cursor-pointer truncate pr-10"
                                            >
                                                <option value="" className="text-gray-400 dark:text-slate-600">Sélectionner...</option>
                                                {options.map((opt) => (
                                                    <option key={opt} value={opt} className="text-gray-800">{opt}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#5eaadb]">
                                                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* Bottom buttons */}
                                <div className="flex gap-4 mt-6">
                                    <button
                                        onClick={handleCancel}
                                        className="flex-1 py-3.5 rounded-2xl bg-white dark:bg-transparent text-[#167ABC] text-[15px] font-bold shadow-sm hover:bg-gray-50 dark:hover:bg-slate-800/30 border border-[#167ABC] transition-all active:scale-95"
                                    >
                                        Annuler
                                    </button>
                                    <button
                                        onClick={handleConfirm}
                                        className="flex-1 py-3.5 rounded-2xl bg-[#167ABC] text-white text-[15px] font-bold shadow-md shadow-blue-900/10 hover:bg-blue-700 transition-all active:scale-95"
                                    >
                                        Confirmer
                                    </button>
                                </div>
                            </div>

                            {/* Isometric Factory Illustration */}
                            <div className="w-full lg:w-[45%] flex justify-center lg:justify-end items-center mt-2 lg:mt-0">
                                <img
                                    src={factoryIcon}
                                    alt="Isometric Factory"
                                    className="w-[70%] sm:w-[80%] lg:w-[110%] max-w-[500px] h-auto object-contain drop-shadow-2xl lg:translate-x-4 dark:opacity-80 transition-opacity duration-300"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* PART 2: MACHINE MANAGEMENT */}
                <MachineManagement data={allDecisions} onUpdate={handleUpdate} onOpenTutoriel={() => setIsTutorielOpen(true)} />
            </div>

            <TutorielProdModal
                isOpen={isTutorielOpen}
                onClose={() => setIsTutorielOpen(false)}
            />

            {/* Notification */}
            {message.show && (
                <div className={`fixed bottom-10 right-10 px-8 py-4 rounded-2xl shadow-2xl z-[100] transition-all animate-slide-up font-bold
                    ${message.error ? "bg-red-500 text-white" : "bg-green-500 text-white"}`}>
                    {message.text}
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes slide-up {
                    from { transform: translateY(100px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .animate-slide-up { animation: slide-up 0.5s ease-out; }
                
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                    100% { transform: translateY(0px); }
                }
                .animate-float { animation: float 6s ease-in-out infinite; }
            `}} />

            <ModuleChatbot
                moduleName="production"
                title="Expert Production Support"
                accentColor="#10b981"
                greeting="Bonjour ! Je vous aide à optimiser vos ateliers et vos capacités machines."
            />
        </div>
    );
};

export default ProductionDecision;
