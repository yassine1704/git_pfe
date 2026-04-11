import React, { useState } from 'react';
import { FiInfo, FiMinus, FiPlus, FiRefreshCw } from 'react-icons/fi';
import qualiteCertService from '../../api/qualiteCertService';
import { toast } from 'react-toastify';

const CertifSect = () => {
    const [investment, setInvestment] = useState('');
    const [loading, setLoading] = useState(false);

    const tableData = [
        { label: 'Total Investissement Certification', value: '1,000' },
        { label: 'Avancement pour Certification', value: '10000' },
        { label: 'Niveau', value: '2' },
        { label: 'Progression niveau suivant', value: '20%' },
        { label: 'Coût du passage niveau suivant', value: '20000' },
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
                category: 'Sectoriel',
                type: 'Marquage CE',
                investment: isRenewal ? 0 : parseInt(investment),
                isRenewal: isRenewal
            });

            toast.success(isRenewal ? `Renouvellement Marquage CE enregistré !` : `Investissement Marquage CE enregistré !`);
            if (!isRenewal) setInvestment('');
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-xl p-4 sm:p-6 space-y-6 animate-fadeIn">
            {/* Marquage CE Button */}
            <button className="w-full bg-[#1e73be] text-white py-3 rounded-lg font-medium text-sm sm:text-base shadow-sm">
                Marquage CE
            </button>

            {/* LOREM Table */}
            <div className="rounded-xl overflow-hidden border border-blue-100 shadow-sm">
                <div className="bg-[#1b5e91] px-4 py-2.5">
                    <h3 className="text-white font-bold text-sm tracking-wide uppercase">LOREM</h3>
                </div>
                <div className="bg-[#e7f1f9] divide-y divide-white/40">
                    {tableData.map((row, idx) => (
                        <div key={idx} className="flex justify-between items-center px-4 py-3">
                            <span className="text-xs sm:text-sm text-gray-700 font-medium">{row.label}</span>
                            <span className="text-sm sm:text-base text-[#1b5e91] font-bold">{row.value}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Investment Section */}
            <div className="bg-[#d7e9f7] rounded-xl p-4 border border-blue-100/50">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-3">
                    Votre Investissement
                    <FiInfo className="text-[#1e73be] w-4 h-4 cursor-help" />
                </label>
                <div className="relative bg-white rounded-lg overflow-hidden border border-gray-200 focus-within:ring-2 focus-within:ring-blue-400 transition-all">
                    <input
                        type="number"
                        value={investment}
                        onChange={(e) => setInvestment(e.target.value)}
                        placeholder="Prix"
                        className="w-full pl-4 pr-20 py-2.5 text-sm focus:outline-none placeholder-gray-300"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <button
                            onClick={() => setInvestment(prev => Math.max(0, (parseInt(prev) || 0) - 100).toString())}
                            className="p-1 text-[#1e73be] hover:bg-blue-50 rounded border border-blue-100"
                        >
                            <FiMinus className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setInvestment(prev => ((parseInt(prev) || 0) + 100).toString())}
                            className="p-1 text-[#1e73be] hover:bg-blue-50 rounded border border-blue-100"
                        >
                            <FiPlus className="w-4 h-4" />
                        </button>
                    </div>
                </div>
                <p className="text-[10px] text-gray-500 mt-2 font-medium">Valeur précédente : 1000 BA</p>
            </div>

            {/* Renewal Section */}
            <div className="flex items-center justify-between bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                <div>
                    <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-1">
                        Renouvellement
                        <FiInfo className="text-[#1e73be] w-4 h-4 cursor-help" />
                    </label>
                    <p className="text-xs text-gray-500">Nom du certification</p>
                </div>
                <button
                    onClick={() => handleConfirmer(true)}
                    disabled={loading}
                    className={`p-2.5 bg-[#dbeafe] text-[#1e73be] rounded-xl hover:bg-blue-100 transition-colors ${loading ? 'opacity-50' : ''}`}
                >
                    <FiRefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
                </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                    onClick={handleAnnuler}
                    className="w-full sm:flex-1 py-3 border-2 border-[#1e73be] text-[#1e73be] rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors"
                >
                    Annuler
                </button>
                <button
                    onClick={() => handleConfirmer(false)}
                    disabled={loading}
                    className={`w-full sm:flex-1 py-3 bg-[#1e73be] text-white rounded-xl font-bold text-sm hover:bg-[#165a94] shadow-md transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default CertifSect;
