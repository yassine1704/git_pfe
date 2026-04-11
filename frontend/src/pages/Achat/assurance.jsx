import React, { useState, useEffect } from 'react';
import {
    FiDroplet,
    FiSettings,
    FiInfo,
    FiUsers,
    FiShield,
    FiUser,
    FiBriefcase,
    FiActivity,
    FiShoppingCart,
    FiLoader
} from 'react-icons/fi';
import { FaWallet, FaFire } from 'react-icons/fa';
import assuranceService from '../../api/assuranceService';

const iconMap = {
    FaFire: FaFire,
    FiDroplet: FiDroplet,
    FiSettings: FiSettings,
    FiBriefcase: FiBriefcase,
    FiActivity: FiActivity,
    FiUsers: FiUsers,
    FiShield: FiShield,
    FiUser: FiUser,
    FiShoppingCart: FiShoppingCart,
    FaWallet: FaWallet
};

import { toast } from 'react-toastify';

const Assurance = () => {
    const [activeTab, setActiveTab] = useState('assurance'); // assurance, logiciels
    const [selectedAssurances, setSelectedAssurances] = useState([]);
    const [totalCost, setTotalCost] = useState(0);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const [assurancesData, setAssurancesData] = useState([]);
    const [logicielsData, setLogicielsData] = useState([]);

    useEffect(() => {
        const loadCatalogues = async () => {
            try {
                setFetching(true);
                const [assResp, logResp] = await Promise.all([
                    assuranceService.getCatalogueAssurances(),
                    assuranceService.getCatalogueLogiciels()
                ]);
                setAssurancesData(assResp);
                setLogicielsData(logResp);
            } catch (error) {
                console.error("Erreur de chargement", error);
                toast.error('Erreur lors du chargement des catalogues');
            } finally {
                setFetching(false);
            }
        };
        loadCatalogues();
    }, []);

    const allItems = [...assurancesData, ...logicielsData];

    // Group assurances by section
    const groupedAssurances = assurancesData.reduce((acc, current) => {
        let group = acc.find(g => g.title === current.section);
        if (!group) {
            group = { title: current.section, items: [] };
            acc.push(group);
        }
        group.items.push(current);
        return acc;
    }, []);

    useEffect(() => {
        const cost = selectedAssurances.reduce((acc, id) => {
            const item = allItems.find(i => i.id === id);
            return acc + (item ? item.cost : 0);
        }, 0);
        setTotalCost(cost);
    }, [selectedAssurances, allItems]);

    const toggleAssurance = (id) => {
        setSelectedAssurances(prev =>
            prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
        );
    };

    const handleAnnuler = () => {
        setSelectedAssurances([]);
        toast.info('Saisie annulée');
    };

    const handleConfirmer = async () => {
        if (selectedAssurances.length === 0) {
            toast.warning('Veuillez sélectionner au moins une option');
            return;
        }

        try {
            setLoading(true);
            const itemsToSave = selectedAssurances.map(id => {
                const item = allItems.find(i => i.id === id);
                return {
                    id: item.id,
                    name: item.name,
                    cost: item.cost,
                    category: item.id
                };
            });

            await assuranceService.addChoice({
                type: 'both',
                items: itemsToSave,
                totalCost
            });

            toast.success('Vos choix sont enregistrés !');
            setSelectedAssurances([]);
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#f5f3e7] rounded-3xl shadow-lg p-6 sm:p-8 lg:p-10 w-full h-full border border-gray-200/50">
            <h1 className="text-2xl sm:text-3xl font-black mb-6 text-gray-900 tracking-tight">
                Vos décisions : Assurance et logiciels
            </h1>

            <div className="bg-white rounded-2xl p-1 mb-8 shadow-sm flex gap-1">
                <button
                    onClick={() => setActiveTab('assurance')}
                    className={`flex-1 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${activeTab === 'assurance'
                        ? 'bg-[#c2bc6b] text-[#5c5623] shadow-md'
                        : 'text-gray-400 hover:text-gray-500'
                        }`}
                >
                    Assurance
                </button>
                <button
                    onClick={() => setActiveTab('logiciels')}
                    className={`flex-1 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${activeTab === 'logiciels'
                        ? 'bg-[#c2bc6b] text-[#5c5623] shadow-md'
                        : 'text-gray-400 hover:text-gray-500'
                        }`}
                >
                    Logiciels
                </button>
            </div>

            <div className="space-y-8 mb-10 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar relative">
                {fetching ? (
                    <div className="flex flex-col items-center justify-center py-20 text-[#c2bc6b]">
                        <FiLoader className="w-8 h-8 animate-spin mb-4" />
                        <p className="text-sm font-bold text-gray-500">Chargement du catalogue...</p>
                    </div>
                ) : activeTab === 'assurance' ? (
                    groupedAssurances.map((section, sIdx) => (
                        <div key={sIdx} className="space-y-4">
                            <h2 className="text-base sm:text-lg font-bold text-gray-800 flex items-center gap-2">
                                {section.title} <FiInfo className="text-blue-400 w-3.5 h-3.5" />
                            </h2>
                            <div className="space-y-3">
                                {section.items.map((item) => {
                                    const IconComponent = iconMap[item.iconName] || FiSettings;
                                    return (
                                        <div
                                            key={item.id}
                                            onClick={() => toggleAssurance(item.id)}
                                            className="flex items-center justify-between group cursor-pointer"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#e0dbb8] rounded-full flex items-center justify-center text-lg sm:text-xl shadow-sm transition-transform group-hover:scale-105">
                                                    <IconComponent className={item.iconColor} />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm sm:text-base font-bold text-gray-800 group-hover:text-black transition-colors">{item.name}</span>
                                                    <span className="text-[10px] sm:text-xs text-gray-400 font-medium">Coût: {item.cost} BA</span>
                                                </div>
                                            </div>
                                            <div className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center ${selectedAssurances.includes(item.id) ? 'border-[#c2bc6b] bg-[#c2bc6b]' : 'border-gray-300'}`}>
                                                {selectedAssurances.includes(item.id) && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="space-y-6">
                        <h2 className="text-base sm:text-lg font-bold text-gray-800 flex items-center gap-2">
                            Logiciels par métier <FiInfo className="text-blue-400 w-3.5 h-3.5" />
                        </h2>
                        <div className="space-y-3">
                            {logicielsData.map((item) => {
                                const IconComponent = iconMap[item.iconName] || FiSettings;
                                return (
                                    <div
                                        key={item.id}
                                        onClick={() => toggleAssurance(item.id)}
                                        className="flex items-center justify-between group cursor-pointer"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#e0dbb8] rounded-full flex items-center justify-center text-lg sm:text-xl shadow-sm transition-transform group-hover:scale-105">
                                                <IconComponent className={item.iconColor} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm sm:text-base font-bold text-gray-800 group-hover:text-black transition-colors">{item.name}</span>
                                                <span className="text-[10px] sm:text-xs text-gray-400 font-medium">Coût: {item.cost} BA</span>
                                            </div>
                                        </div>
                                        <div className={`w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center ${selectedAssurances.includes(item.id) ? 'border-[#c2bc6b] bg-[#c2bc6b]' : 'border-gray-300'}`}>
                                            {selectedAssurances.includes(item.id) && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>


            <div className="space-y-3 mb-10">
                <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-bold text-gray-900">Coût Total</span>
                </div>
                <div className="w-full px-6 py-4 bg-[#f1f0e4] border-2 border-[#d9d5bd] rounded-2xl flex items-center justify-between shadow-inner">
                    <span className="text-lg sm:text-xl font-bold text-gray-800">{totalCost} BA</span>
                    <FaWallet className="text-[#8c864a] text-xl" />
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    onClick={handleAnnuler}
                    className="w-full sm:flex-1 py-4 bg-white border-2 border-gray-300 text-gray-600 rounded-2xl font-bold text-sm hover:bg-gray-50 transition-all active:scale-[0.98]"
                >
                    Annuler
                </button>
                <button
                    onClick={handleConfirmer}
                    disabled={loading}
                    className={`w-full sm:flex-1 py-4 bg-[#c2bc6b] text-[#5c5623] rounded-2xl font-bold text-sm hover:bg-[#b0a95a] transition-all active:scale-[0.98] ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default Assurance;
