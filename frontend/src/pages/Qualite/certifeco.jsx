import React, { useState } from 'react';
import { FiInfo, FiMinus, FiPlus, FiRefreshCw, FiWind, FiTruck, FiLayers, FiTarget } from 'react-icons/fi';
import qualiteCertService from '../../api/qualiteCertService';
import { toast } from 'react-toastify';

const CertifEco = () => {
    const [investment, setInvestment] = useState('');
    const [loading, setLoading] = useState(false);

    const ecoMetrics = [
        { label: 'Bilan Carbone', value: '4.2 T', unit: 'CO2e', icon: <FiWind className="text-emerald-500" />, detail: 'Émissions totales annuelles' },
        { label: 'Taux de Recyclage', value: '78', unit: '%', icon: <FiLayers className="text-emerald-500" />, detail: 'Déchets valorisés' },
        { label: 'Sourcing Durable', value: '65', unit: '%', icon: <FiTruck className="text-emerald-500" />, detail: 'Matières premières certifiées' },
        { label: 'Score Énergétique', value: 'A+', unit: '', icon: <FiTarget className="text-emerald-500" />, detail: 'Efficacité des équipements' },
    ];


    const tableData = [
        { label: 'Investissement Environnemental Total', value: '12,500' },
        { label: 'Budget Alloué aux Éco-initiatives', value: '45,000' },
        { label: 'Niveau d\'Engagement Éco', value: 'Or' },
        { label: 'Objectif de Réduction CO2', value: '15%' },
        { label: 'Coût Estimé Transition Verte', value: '35,000' },
    ];

    const handleAnnuler = () => {
        setInvestment('');
        toast.info('Saisie annulée');
    };

    const handleConfirmer = async (isRenewal = false) => {
        if (!isRenewal && (!investment || investment === '0')) {
            toast.warning('Veuillez entrer un montant d\'investissement');
            return;
        }

        try {
            setLoading(true);
            await qualiteCertService.addDecision({
                category: 'Eco-responsable',
                type: 'Eco-Label',
                investment: isRenewal ? 0 : parseInt(investment),
                isRenewal: isRenewal
            });

            toast.success(isRenewal ? `Renouvellement Éco-Label enregistré !` : `Investissement Éco-Label enregistré !`);
            if (!isRenewal) setInvestment('');
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl p-4 sm:p-6 space-y-6 animate-fadeIn">
            {/* Eco Header Status */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {ecoMetrics.map((metric, idx) => (
                    <div key={idx} className="bg-blue-50/50 border border-blue-100 rounded-xl p-3 flex flex-col items-center text-center space-y-1 shadow-sm transition-all hover:bg-blue-50">
                        <div className="p-2 bg-white rounded-lg shadow-sm mb-1">
                            {metric.icon.type === FiWind ? <FiWind className="text-blue-500" /> :
                                metric.icon.type === FiLayers ? <FiLayers className="text-blue-500" /> :
                                    metric.icon.type === FiTruck ? <FiTruck className="text-blue-500" /> :
                                        <FiTarget className="text-blue-500" />}
                        </div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">{metric.label}</span>
                        <div className="flex items-baseline gap-0.5">
                            <span className="text-sm sm:text-base font-black text-blue-700">{metric.value}</span>
                            <span className="text-[8px] font-bold text-blue-600/70">{metric.unit}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Label Indicator */}
            <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 p-4 rounded-xl shadow-lg group">
                <div className="absolute top-0 right-0 -m-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative flex justify-between items-center">
                    <div>
                        <h3 className="text-white font-black text-base sm:text-lg tracking-tight">Certification Éco-Label</h3>
                        <p className="text-blue-50 text-[10px] font-medium opacity-90">Engagement pour une industrie durable</p>
                    </div>
                    <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg border border-white/30 text-white text-xs font-black uppercase tracking-widest">
                        Actif
                    </div>
                </div>
            </div>

            {/* Metrics Table */}
            <div className="rounded-xl overflow-hidden border border-blue-100 shadow-sm">
                <div className="bg-[#1e73be] px-4 py-2.5">
                    <h3 className="text-white font-bold text-sm tracking-wide uppercase">Tableau de Bord Éco</h3>
                </div>
                <div className="bg-blue-50/20 divide-y divide-blue-100/30">
                    {tableData.map((row, idx) => (
                        <div key={idx} className="flex justify-between items-center px-4 py-3 hover:bg-blue-50/40 transition-colors">
                            <span className="text-xs sm:text-sm text-gray-700 font-medium">{row.label}</span>
                            <span className="text-sm sm:text-base text-blue-700 font-bold">{row.value}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Investment Section */}
            <div className="bg-[#d7e9f7] rounded-xl p-4 border border-blue-100/50">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-3">
                    Votre Investissement Éco
                    <FiInfo className="text-blue-500 w-4 h-4 cursor-help" />
                </label>
                <div className="relative bg-white rounded-lg overflow-hidden border border-gray-200 focus-within:ring-2 focus-within:ring-blue-400 transition-all">
                    <input
                        type="number"
                        value={investment}
                        onChange={(e) => setInvestment(e.target.value)}
                        placeholder="Montant de l'investissement"
                        className="w-full pl-4 pr-20 py-2.5 text-sm focus:outline-none placeholder-gray-300 font-bold"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <button
                            onClick={() => setInvestment(prev => Math.max(0, (parseInt(prev) || 0) - 100).toString())}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded border border-blue-100 transition-colors"
                        >
                            <FiMinus className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setInvestment(prev => ((parseInt(prev) || 0) + 100).toString())}
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded border border-blue-100 transition-colors"
                        >
                            <FiPlus className="w-4 h-4" />
                        </button>
                    </div>
                </div>
                <p className="text-[10px] text-gray-500 mt-2 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    Valeur précédente : 2500 BA
                </p>
            </div>

            {/* Renewal Section */}
            <div className="flex items-center justify-between bg-white border border-blue-50 rounded-xl p-4 shadow-sm hover:shadow-md transition-all">
                <div>
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-1">
                        Renouvellement Éco-Label
                        <FiInfo className="text-blue-500 w-4 h-4 cursor-help" />
                    </label>
                    <p className="text-xs text-gray-500 italic">Prochaine révision : 15 Juin 2026</p>
                </div>
                <button
                    onClick={() => handleConfirmer(true)}
                    disabled={loading}
                    className={`p-2.5 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-all active:scale-95 ${loading ? 'opacity-50' : ''}`}
                >
                    <FiRefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                    onClick={handleAnnuler}
                    className="w-full sm:flex-1 py-3 border-2 border-blue-600 text-blue-600 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all active:scale-[0.98]"
                >
                    Annuler
                </button>
                <button
                    onClick={() => handleConfirmer(false)}
                    disabled={loading}
                    className={`w-full sm:flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-[0.98] ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default CertifEco;
