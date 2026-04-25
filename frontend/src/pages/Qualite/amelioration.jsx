import React, { useState, useEffect } from 'react';
import { FiMinus, FiPlus, FiInfo } from 'react-icons/fi';
import ameliorationService from '../../api/ameliorationService';
import { toast } from 'react-toastify';
import { FiLoader } from 'react-icons/fi';
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';

const Amelioration = ({ onRefresh }) => {
    const [activeTab, setActiveTab] = useState('fonctionnement');
    const [investissement, setInvestissement] = useState('');
    const [loading, setLoading] = useState(false);
    const [statsData, setStatsData] = useState(null);
    const [fetching, setFetching] = useState(true);

    const tabs = [
        { id: 'fonctionnement', label: 'Fonctionnement' },
        { id: 'capacite', label: 'Capacité' },
        { id: 'efficacite', label: 'Efficacité' },
        { id: 'regularite', label: 'Régularité' }
    ];

    const loadStats = async () => {
        try {
            setFetching(true);
            const history = await ameliorationService.getAllAmeliorations();

            // Calculer les totaux
            const totals = { fonctionnement: 0, capacite: 0, efficacite: 0, regularite: 0 };
            const lastInvestments = { fonctionnement: 0, capacite: 0, efficacite: 0, regularite: 0 };
            history.forEach(item => {
                if (totals[item.tab] !== undefined && typeof item.investissement === 'number') {
                    totals[item.tab] += item.investissement;
                    lastInvestments[item.tab] = item.investissement; // Keep track of the latest one
                }
            });

            // Fonction de calcul de niveau (Logique de jeu)
            const calculateLevelData = (total) => {
                const thresholds = [
                    { level: 0, nextCost: 10000 },
                    { level: 1, nextCost: 25000 },
                    { level: 2, nextCost: 50000 },
                    { level: 3, nextCost: 100000 },
                    { level: 4, nextCost: null } // Max
                ];

                let currentLevel = 0;
                let nextCost = thresholds[0].nextCost;

                for (let i = 0; i < thresholds.length; i++) {
                    if (total >= thresholds[i].nextCost && thresholds[i].nextCost !== null) {
                        currentLevel = thresholds[i + 1].level;
                        nextCost = thresholds[i + 1].nextCost;
                    } else {
                        break;
                    }
                }

                let progress = 0;
                let previousThreshold = currentLevel === 0 ? 0 : thresholds[currentLevel - 1].nextCost;

                if (nextCost) {
                    const tierProgress = total - previousThreshold;
                    const tierRequirement = nextCost - previousThreshold;
                    progress = Math.min(100, Math.floor((tierProgress / tierRequirement) * 100));
                } else {
                    progress = 100;
                }

                return { currentLevel, nextCost, progress, total };
            };

            const computedStats = {};
            const titles = {
                fonctionnement: 'Fonctionnement du produit',
                capacite: 'Capacité de travail',
                efficacite: 'Efficacité du produit',
                regularite: 'Régularité du produit'
            };

            const formatValue = (val) => {
                if (typeof val === 'number') {
                    return val >= 1000 ? val.toLocaleString('en-US') : val.toString();
                }
                return val;
            };

            for (const key of Object.keys(totals)) {
                const { currentLevel, nextCost, progress, total } = calculateLevelData(totals[key]);
                computedStats[key] = {
                    title: titles[key],
                    items: [
                        { label: 'Investissement du Trimestre', value: formatValue(lastInvestments[key]) },
                        { label: 'Investissement total', value: formatValue(total) },
                        { label: 'Niveau', value: currentLevel },
                        { label: 'Progression niveau suivant', value: `${progress} %` },
                        { label: 'Coût du passage niveau suivant', value: formatValue(nextCost) || 'MAX' }
                    ]
                };
            }

            setStatsData(computedStats);
        } catch (error) {
            console.error("Erreur fetch améliorations", error);
            toast.error("Erreur de récupération des données");
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        loadStats();
    }, []);

    const currentData = statsData ? statsData[activeTab] : null;

    const handleAnnuler = () => {
        setInvestissement('');
        toast.info('Saisie annulée');
    };

    const handleConfirmer = async () => {
        if (!investissement || investissement === '0') {
            toast.warning('Veuillez entrer un montant d\'investissement');
            return;
        }

        try {
            setLoading(true);
            await ameliorationService.addAmelioration({
                tab: activeTab,
                investissement: parseInt(investissement)
            });

            toast.success(`Amélioration ${activeTab} enregistrée avec succès !`);
            setInvestissement('');
            // Rafraîchir les statistiques suite à l'investissement !
            loadStats();
            if (onRefresh) onRefresh();
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#f3f1e5] rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 w-full h-full border border-gray-200/50">
            {/* Header */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 text-gray-900">
                Améliorations des produits
            </h1>

            {/* Tabs */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-1 sm:p-1.5 mb-4 sm:mb-6 shadow-sm border border-gray-100">
                <div className="grid grid-cols-4 gap-1">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-1 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-[9px] sm:text-xs font-bold transition-all text-center flex items-center justify-center ${activeTab === tab.id
                                ? 'bg-[#c0b65a] text-[#3d3b24] shadow-md'
                                : 'bg-transparent text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Data Section */}
            <div className="bg-transparent rounded-xl sm:rounded-2xl overflow-hidden shadow-sm mb-4 sm:mb-6 min-h-[200px] border border-gray-300 font-sans">
                {fetching || !currentData ? (
                    <div className="flex flex-col items-center justify-center py-16 text-[#6d6a3d]">
                        <FiLoader className="w-8 h-8 animate-spin mb-3" />
                        <p className="text-sm font-medium">Chargement des données...</p>
                    </div>
                ) : (
                    <>
                        {/* Section Header */}
                        <div className="bg-[#6d6a3d] text-white px-4 sm:px-6 py-3 sm:py-4">
                            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wide">{currentData.title}</h2>
                        </div>

                        {/* Data Items */}
                        <div className="divide-y divide-gray-300">
                            {currentData.items.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4 hover:bg-black/5 transition-colors"
                                >
                                    <span className="text-xs sm:text-sm font-bold text-[#52524a]">
                                        {item.label}
                                    </span>
                                    <span className="text-sm sm:text-base font-bold text-[#6d6a3d]">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* Investment Input */}
            <div className="mb-4 sm:mb-6">
                <label className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-gray-800 mb-2 sm:mb-3">
                    Votre Investissement
                    <FiInfo className="text-[#6d6a3d] w-4 h-4 cursor-help" />
                </label>
                <div className="relative">
                    <input
                        type="number"
                        value={investissement}
                        onChange={(e) => setInvestissement(e.target.value)}
                        placeholder="Prix"
                        className="w-full px-4 sm:px-5 py-2.5 sm:py-3 bg-white border border-gray-200 rounded-lg sm:rounded-xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#c0b65a] focus:border-transparent placeholder-gray-200 shadow-sm font-bold text-gray-800"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-[-6px]">
                        <button
                            onClick={() => setInvestissement(prev => Math.max(0, parseInt(prev || 0) - 100).toString())}
                            className="p-1 rounded-xl hover:bg-[#c0b65a]/20 transition-all active:scale-95 flex items-center justify-center"
                            type="button"
                        >
                            <img
                                src={minIcon}
                                alt="Minus"
                                className="w-5 h-5 object-contain"
                                style={{ filter: 'brightness(0) saturate(100%) invert(39%) sepia(21%) saturate(1011%) hue-rotate(27deg) brightness(94%) contrast(91%)' }}
                            />
                        </button>
                        <button
                            onClick={() => setInvestissement(prev => (parseInt(prev || 0) + 100).toString())}
                            className="p-1 rounded-xl hover:bg-[#c0b65a]/20 transition-all active:scale-95 flex items-center justify-center"
                            type="button"
                        >
                            <img
                                src={addIcon}
                                alt="Plus"
                                className="w-5 h-5 rotate-180 object-contain"
                                style={{ filter: 'brightness(0) saturate(100%) invert(39%) sepia(21%) saturate(1011%) hue-rotate(27deg) brightness(94%) contrast(91%)' }}
                            />
                        </button>
                    </div>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 font-medium">Valeur précédente : 1000 BA</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">
                <button
                    onClick={handleAnnuler}
                    className="w-full sm:w-auto sm:flex-1 px-6 sm:px-8 py-2.5 sm:py-3.5 bg-white border border-gray-300 text-[#6d6a3d] rounded-xl hover:bg-gray-50 transition-all font-bold text-sm sm:text-base shadow-sm"
                    type="button"
                >
                    Annuler
                </button>
                <button
                    onClick={handleConfirmer}
                    disabled={loading}
                    className={`w-full sm:flex-1 px-6 sm:px-8 py-2.5 sm:py-3.5 bg-[#c0b65a] text-[#3d3b24] rounded-xl hover:bg-[#b0a752] transition-all font-bold text-sm sm:text-base shadow-md ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    type="button"
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default Amelioration;
