import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { FiTrendingUp, FiShoppingBag, FiGlobe, FiCheckCircle } from 'react-icons/fi';

const Marketing = () => {
    const [prixVente, setPrixVente] = useState(0);
    const [budgetPromotion, setBudgetPromotion] = useState(0);
    const [pointVente, setPointVente] = useState('National');
    const [loading, setLoading] = useState(false);

    const handleConfirm = async () => {
        if (prixVente <= 0 || budgetPromotion <= 0) {
            toast.warning("Veuillez entrer un prix et un budget valides.");
            return;
        }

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
                    marketing: {
                        prixVente,
                        budgetPromotion,
                        pointVente
                    }
                })
            });

            const result = await response.json();

            if (result.success) {
                toast.success("Décisions Marketing synchronisées !");
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            toast.error(error.message || "Erreur de synchronisation");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f3f7fa] p-4 sm:p-8 pt-20">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="flex items-center gap-4 border-b border-blue-100 pb-6">
                    <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200">
                        <FiShoppingBag className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Département Marketing</h1>
                        <p className="text-gray-500 text-sm">Définissez votre stratégie de prix et de distribution</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Pricing Strategy Card */}
                    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-green-50 rounded-lg">
                                <FiTrendingUp className="w-5 h-5 text-green-600" />
                            </div>
                            <h2 className="text-lg font-bold text-gray-800">Stratégie de Prix</h2>
                        </div>
                        
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Prix de vente unitaire</label>
                                <div className="relative">
                                    <input 
                                        type="number"
                                        value={prixVente}
                                        onChange={(e) => setPrixVente(Number(e.target.value))}
                                        className="w-full h-14 bg-gray-50 rounded-2xl border-none px-6 text-lg font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                                        placeholder="0.00"
                                    />
                                    <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-gray-400">TND</span>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Promotionnel</label>
                                <div className="relative">
                                    <input 
                                        type="number"
                                        value={budgetPromotion}
                                        onChange={(e) => setBudgetPromotion(Number(e.target.value))}
                                        className="w-full h-14 bg-gray-50 rounded-2xl border-none px-6 text-lg font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                                        placeholder="0.00"
                                    />
                                    <span className="absolute right-6 top-1/2 -translate-y-1/2 font-bold text-gray-400">TND</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Distribution Strategy Card */}
                    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-purple-50 rounded-lg">
                                <FiGlobe className="w-5 h-5 text-purple-600" />
                            </div>
                            <h2 className="text-lg font-bold text-gray-800">Distribution</h2>
                        </div>

                        <div className="space-y-4">
                            {['National', 'International', 'E-commerce'].map((mode) => (
                                <button
                                    key={mode}
                                    onClick={() => setPointVente(mode)}
                                    className={`w-full h-14 rounded-2xl flex items-center justify-between px-6 transition-all border-2 ${
                                        pointVente === mode 
                                        ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm' 
                                        : 'bg-white border-gray-50 text-gray-500 hover:border-gray-200'
                                    }`}
                                >
                                    <span className="font-bold">{mode}</span>
                                    {pointVente === mode && <FiCheckCircle className="w-5 h-5" />}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex gap-4 pt-4">
                    <button 
                        className="flex-1 h-16 bg-white text-gray-600 font-bold rounded-2xl border-2 border-gray-100 hover:bg-gray-50 transition-all"
                        onClick={() => {
                            setPrixVente(0);
                            setBudgetPromotion(0);
                            setPointVente('National');
                        }}
                    >
                        Réinitialiser
                    </button>
                    <button 
                        disabled={loading}
                        onClick={handleConfirm}
                        className={`flex-[2] h-16 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-3 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {loading ? 'Traitement...' : 'Confirmer les Décisions'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Marketing;
