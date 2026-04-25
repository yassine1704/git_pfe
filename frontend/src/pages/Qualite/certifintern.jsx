import React, { useState } from 'react';
import { FiInfo, FiMinus, FiPlus, FiRefreshCw } from 'react-icons/fi';
import qualiteCertService from '../../api/qualiteCertService';
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';
import { toast } from 'react-toastify';

const CertifIntern = () => {
    const [activeIso, setActiveIso] = useState('ISO 9001');
    const [investment, setInvestment] = useState('');
    const [loading, setLoading] = useState(false);

    const isoTabs = ['ISO 9001', 'ISO 14001', 'ISO 45001', 'ISO 5001'];

    const isoData = {
        'ISO 9001': {
            description: "Management de l'environnement",
            totalInvestment: '1,000',
            avancement: '10,000',
            niveau: '2',
            progression: '20%',
            coutSuivant: '20,000',
            valeurPrecedente: '1000'
        },
        'ISO 14001': {
            description: 'Management de la qualité',
            totalInvestment: '1,500',
            avancement: '8,000',
            niveau: '3',
            progression: '45%',
            coutSuivant: '15,000',
            valeurPrecedente: '1200'
        },
        'ISO 45001': {
            description: 'Santé et sécurité au travail',
            totalInvestment: '2,000',
            avancement: '5,000',
            niveau: '1',
            progression: '60%',
            coutSuivant: '25,000',
            valeurPrecedente: '1800'
        },
        'ISO 5001': {
            description: "Management de l'énergie",
            totalInvestment: '3,500',
            avancement: '2,000',
            niveau: '0',
            progression: '0%',
            coutSuivant: '30,000',
            valeurPrecedente: '0'
        }
    };

    const currentData = isoData[activeIso];

    const tableData = [
        { label: 'Total Investissement Certification', value: currentData.totalInvestment },
        { label: 'Avancement pour Certification', value: currentData.avancement },
        { label: 'Niveau', value: currentData.niveau },
        { label: 'Progression niveau suivant', value: currentData.progression },
        { label: 'Coût du passage niveau suivant', value: currentData.coutSuivant },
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
                category: 'International',
                type: activeIso,
                investment: isRenewal ? 0 : parseInt(investment),
                isRenewal: isRenewal
            });

            toast.success(isRenewal ? `Renouvellement ${activeIso} enregistré !` : `Investissement ${activeIso} enregistré !`);
            if (!isRenewal) setInvestment('');
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl p-4 sm:p-6 space-y-6 animate-fadeIn">
            {/* ISO Tabs Pills Single Row */}
            <div className="bg-[#f3f4f6] rounded-xl p-1.5 flex flex-nowrap gap-1 mb-6 shadow-sm overflow-x-auto hide-scrollbar">
                {isoTabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveIso(tab)}
                        className={`flex-1 min-w-[80px] px-2 sm:px-4 py-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all uppercase tracking-wider whitespace-nowrap ${activeIso === tab
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-gray-400 hover:text-gray-600'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <p className="text-sm text-gray-700 font-medium">{currentData.description}</p>

            {/* LOREM Table */}
            <div className="rounded-xl overflow-hidden border border-blue-100 shadow-sm">
                <div className="bg-blue-600 px-4 py-3">
                    <h3 className="text-white font-bold text-sm tracking-wide uppercase">LOREM</h3>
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
                    Votre Investissement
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
                <p className="text-xs text-[#64748b] mt-3 font-medium">Valeur précédente : {currentData.valeurPrecedente} BA</p>
            </div>

            {/* Renewal Section */}
            <div className="flex items-center justify-between bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-1">
                        Renouvellement
                        <FiInfo className="text-blue-400 w-4 h-4" />
                    </label>
                    <p className="text-xs text-gray-500">{currentData.description}</p>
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
                    className={`w-full sm:flex-1 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 shadow-md transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default CertifIntern;
