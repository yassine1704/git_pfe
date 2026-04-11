import React, { useState, useEffect } from 'react';
import { FiMinus, FiPlus, FiInfo } from 'react-icons/fi';
import ameliorationService from '../../api/ameliorationService';
import { toast } from 'react-toastify';
import { FiLoader } from 'react-icons/fi';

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
            history.forEach(item => {
                if (totals[item.tab] !== undefined && typeof item.investissement === 'number') {
                    totals[item.tab] += item.investissement;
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
                capacite: 'Capacité du produit',
                efficacite: 'Efficacité du produit',
                regularite: 'Régularité du produit'
            };

            for (const key of Object.keys(totals)) {
                const { currentLevel, nextCost, progress, total } = calculateLevelData(totals[key]);
                computedStats[key] = {
                    title: titles[key],
                    items: [
                        { label: 'Investissement Total Cumulé', value: `${total} BA` },
                        { label: 'Niveau d\'Amélioration Actuel', value: `Niveau ${currentLevel}` },
                        { label: 'Progression vers le niveau suivant', value: `${progress} %` },
                        { label: 'Prochain Palier (Investissement Total)', value: nextCost ? `${nextCost} BA` : 'MAX (Niveau Final)' }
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
        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 w-full h-full">
            {/* Header */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 text-gray-900">
                Améliorations des produits
            </h1>

            {/* Tabs */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-1 sm:p-1.5 mb-4 sm:mb-6 shadow-sm">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-2 sm:px-3 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] sm:text-xs lg:text-sm font-bold transition-all whitespace-nowrap text-left ${activeTab === tab.id
                                ? 'bg-yellow-600 text-white shadow-md'
                                : 'bg-transparent text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Data Section */}
            <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md mb-4 sm:mb-6 min-h-[200px]">
                {fetching || !currentData ? (
                    <div className="flex flex-col items-center justify-center py-16 text-yellow-600">
                        <FiLoader className="w-8 h-8 animate-spin mb-3" />
                        <p className="text-sm font-medium">Chargement des données...</p>
                    </div>
                ) : (
                    <>
                        {/* Section Header */}
                        <div className="bg-yellow-700 text-white px-4 sm:px-6 py-3 sm:py-4">
                            <h2 className="text-sm sm:text-base font-semibold">{currentData.title}</h2>
                        </div>

                        {/* Data Items */}
                        <div className="divide-y divide-gray-200">
                            {currentData.items.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4 bg-amber-50/30 hover:bg-amber-50/50 transition-colors"
                                >
                                    <span className="text-xs sm:text-sm font-medium text-gray-700">
                                        {item.label}
                                    </span>
                                    <span className="text-sm sm:text-base font-semibold text-yellow-800">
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
                <label className="flex items-center gap-1.5 text-sm sm:text-base font-medium text-gray-900 mb-2 sm:mb-3">
                    Votre investissement
                    <FiInfo className="text-gray-500 w-4 h-4" />
                </label>
                <div className="relative">
                    <input
                        type="number"
                        value={investissement}
                        onChange={(e) => setInvestissement(e.target.value)}
                        placeholder="Prix"
                        className="w-full px-4 sm:px-5 py-2.5 sm:py-3 bg-white border border-gray-300 rounded-lg sm:rounded-xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder-gray-300 shadow-sm font-bold"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
                        <button
                            onClick={() => setInvestissement(prev => Math.max(0, parseInt(prev || 0) - 100).toString())}
                            className="text-gray-500 hover:text-gray-700 p-1 border border-gray-300 rounded"
                            type="button"
                        >
                            <FiMinus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                        <button
                            onClick={() => setInvestissement(prev => (parseInt(prev || 0) + 100).toString())}
                            className="text-gray-500 hover:text-gray-700 p-1 border border-gray-300 rounded"
                            type="button"
                        >
                            <FiPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                    onClick={handleAnnuler}
                    className="w-full sm:w-auto sm:flex-1 px-6 sm:px-8 py-2.5 sm:py-3 bg-white border-2 border-yellow-700 text-yellow-800 rounded-lg sm:rounded-xl hover:bg-yellow-50 transition-colors font-medium text-sm sm:text-base"
                    type="button"
                >
                    Annuler
                </button>
                <button
                    onClick={handleConfirmer}
                    disabled={loading}
                    className={`w-full sm:flex-1 px-6 sm:px-8 py-2.5 sm:py-3 bg-yellow-600 text-white rounded-lg sm:rounded-xl hover:bg-yellow-700 transition-colors font-medium text-sm sm:text-base shadow-md ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    type="button"
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default Amelioration;
