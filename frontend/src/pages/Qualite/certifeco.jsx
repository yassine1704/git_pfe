import React, { useState } from 'react';
import { FiInfo, FiMinus, FiPlus, FiWind, FiTruck, FiLayers, FiTarget } from 'react-icons/fi';
import qualiteCertService from '../../api/qualiteCertService';
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';
import { toast } from 'react-toastify';

const CertifEco = () => {
    const [investment, setInvestment] = useState('');
    const [loading, setLoading] = useState(false);

    const ecoMetrics = [
        { label: 'Bilan Carbone', value: '4.2 T', unit: 'CO2e', icon: <FiWind className="text-blue-600" />, detail: 'Émissions totales annuelles' },
        { label: 'Taux de Recyclage', value: '78', unit: '%', icon: <FiLayers className="text-blue-600" />, detail: 'Déchets valorisés' },
        { label: 'Sourcing Durable', value: '65', unit: '%', icon: <FiTruck className="text-blue-600" />, detail: 'Matières premières certifiées' },
        { label: 'Score Énergétique', value: 'A+', unit: '', icon: <FiTarget className="text-blue-600" />, detail: 'Efficacité des équipements' },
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
        <div className="bg-white rounded-xl px-4 sm:px-6 pb-4 sm:pb-6 pt-0 space-y-4 animate-fadeIn">
            {/* Eco Header Status */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
                {ecoMetrics.map((metric, idx) => (
                    <div key={idx} className="bg-blue-50/50 border border-blue-100/50 rounded-xl p-3 flex flex-col items-center text-center space-y-1 shadow-sm transition-all hover:shadow-md">
                        <div className="p-2 bg-white rounded-lg shadow-sm mb-1">
                            {metric.icon}
                        </div>
                        <span className="text-[10px] font-black text-gray-600 uppercase tracking-wider">{metric.label}</span>
                        <div className="flex items-baseline gap-0.5">
                            <span className="text-sm sm:text-base font-black text-blue-900 uppercase">{metric.value}</span>
                            <span className="text-[8px] font-bold text-blue-600/70">{metric.unit}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Label Indicator */}
            <div className="relative overflow-hidden bg-blue-600 p-4 rounded-xl shadow-lg group">
                <div className="absolute top-0 right-0 -m-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative flex justify-between items-center">
                    <div>
                        <h3 className="text-white font-black text-sm sm:text-base tracking-tight uppercase">Certification Éco-Label</h3>
                        <p className="text-blue-50 text-[10px] font-medium opacity-90">Engagement durable</p>
                    </div>
                    <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-lg border border-white/30 text-white text-[10px] font-black uppercase tracking-widest">
                        Actif
                    </div>
                </div>
            </div>

            {/* Metrics Table */}
            <div className="rounded-xl overflow-hidden border border-blue-100 shadow-sm">
                <div className="bg-blue-600 px-4 py-3">
                    <h3 className="text-white font-bold text-sm tracking-wide uppercase">Tableau de Bord Éco</h3>
                </div>
                <div className="divide-y-2 divide-white">
                    {tableData.map((row, idx) => (
                        <div key={idx} className="flex justify-between items-center px-4 py-3.5 bg-blue-50/50">
                            <span className="text-xs sm:text-sm text-gray-600 font-bold">{row.label}</span>
                            <span className="text-sm sm:text-base text-blue-900 font-bold">{row.value}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Investment Section */}
            <div className="bg-blue-50/50 rounded-xl p-4 sm:p-5">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3">
                    Votre Investissement Éco
                    <FiInfo className="text-blue-600 w-4 h-4 cursor-help" />
                </label>
                <div className="relative">
                    <input
                        type="number"
                        value={investment}
                        onChange={(e) => setInvestment(e.target.value)}
                        placeholder="Prix"
                        className="w-full pl-4 pr-24 py-3 bg-white border-none rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm placeholder-gray-300"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-[-6px]">
                        <button
                            onClick={() => setInvestment(prev => Math.max(0, (parseInt(prev) || 0) - 100).toString())}
                            className="p-1 rounded-2xl hover:bg-blue-50 transition-all active:scale-95 flex items-center justify-center"
                        >
                            <img src={minIcon} alt="Minus" className="w-5 h-5 object-contain" />
                        </button>
                        <button
                            onClick={() => setInvestment(prev => ((parseInt(prev) || 0) + 100).toString())}
                            className="p-1 rounded-2xl hover:bg-blue-50 transition-all active:scale-95 flex items-center justify-center"
                        >
                            <img src={addIcon} alt="Plus" className="w-5 h-5 rotate-180 object-contain" />
                        </button>
                    </div>
                </div>
                <p className="text-xs text-[#64748b] mt-3 font-medium">Valeur précédente : 2500 BA</p>
            </div>

            {/* Renewal Section */}
            <div className="flex items-center justify-between bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                <div>
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-1">
                        Renouvellement Éco-Label
                        <FiInfo className="text-blue-600 w-4 h-4 cursor-help" />
                    </label>
                    <p className="text-xs text-gray-500 italic">Éco-Label</p>
                </div>
                <button
                    onClick={() => handleConfirmer(true)}
                    disabled={loading}
                    className={`transition-all active:scale-90 ${loading ? 'opacity-50' : ''}`}
                >
                    <img
                        src="/src/assets/icons/renouv.png"
                        alt="Renouvellement"
                        className={`w-10 h-10 ${loading ? 'animate-spin' : ''}`}
                    />
                </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                    onClick={handleAnnuler}
                    className="w-full sm:flex-1 py-2.5 border border-blue-600 text-blue-600 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors"
                >
                    Annuler
                </button>
                <button
                    onClick={() => handleConfirmer(false)}
                    disabled={loading}
                    className={`w-full sm:flex-1 py-2.5 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 shadow-md transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default CertifEco;
