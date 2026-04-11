import React, { useState } from 'react';
import { FiMinus, FiPlus, FiInfo } from 'react-icons/fi';
import logistiqueImage from '../../assets/images/logistique.png';
import recrutementService from '../../api/recrutementService';
import { toast } from 'react-toastify';

const BesoinLog = () => {
    const [effectif, setEffectif] = useState('');
    const [qualification, setQualification] = useState('');
    const [formation, setFormation] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAnnuler = () => {
        setEffectif('');
        setQualification('');
        setFormation('');
        toast.info('Saisie annulée');
    };

    const handleConfirmer = async () => {
        if (!effectif || !qualification || !formation) {
            toast.warning('Veuillez remplir tous les champs');
            return;
        }

        try {
            setLoading(true);
            await recrutementService.addBesoin({
                effectif: parseInt(effectif),
                qualification,
                formation,
                departement: 'Logistique'
            });

            toast.success('Besoins Logistique enregistrés avec succès !');
            setEffectif('');
            setQualification('');
            setFormation('');
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 p-5 sm:p-8 lg:p-10 w-full animate-fadeIn transition-all hover:shadow-md">
            {/* Header */}
            <h1 className="text-lg sm:text-2xl font-black mb-6 sm:mb-10 text-gray-900 tracking-tight">
                Besoins en recrutement
            </h1>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
                {/* Left Section - Form */}
                <div className="w-full lg:max-w-md space-y-8">
                    {/* Effectif Field */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-2 text-sm font-black text-gray-700 uppercase tracking-wider">
                            Effectif
                            <FiInfo className="text-blue-400 w-4 h-4 cursor-help" />
                        </label>
                        <div className="relative group">
                            <input
                                type="number"
                                value={effectif}
                                onChange={(e) => setEffectif(e.target.value)}
                                placeholder="Effectif"
                                className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all placeholder-gray-300"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                <button
                                    onClick={() => setEffectif(prev => Math.max(0, parseInt(prev || 0) - 1).toString())}
                                    className="w-8 h-8 rounded-full border-2 border-blue-500 text-blue-600 flex items-center justify-center hover:bg-blue-50 transition-all active:scale-90"
                                    type="button"
                                >
                                    <FiMinus className="w-4 h-4 stroke-[3]" />
                                </button>
                                <button
                                    onClick={() => setEffectif(prev => (parseInt(prev || 0) + 1).toString())}
                                    className="w-8 h-8 rounded-full border-2 border-blue-500 text-blue-600 flex items-center justify-center hover:bg-blue-50 transition-all active:scale-90"
                                    type="button"
                                >
                                    <FiPlus className="w-4 h-4 stroke-[3]" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Qualification and Formation Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
                        {/* Qualification */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-sm font-black text-gray-700 uppercase tracking-wider">
                                Qualification
                                <FiInfo className="text-blue-400 w-4 h-4 cursor-help" />
                            </label>
                            <div className="relative">
                                <select
                                    value={qualification}
                                    onChange={(e) => setQualification(e.target.value)}
                                    className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl text-sm font-bold text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 appearance-none transition-all cursor-pointer"
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%232563eb' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                                        backgroundPosition: 'right 1.25rem center',
                                        backgroundRepeat: 'no-repeat',
                                        backgroundSize: '1.25em 1.25em',
                                        paddingRight: '3.5rem'
                                    }}
                                >
                                    <option value="">Qualification</option>
                                    <option value="experimente">Expérimenté</option>
                                    <option value="non-experimente">Non Expérimenté</option>
                                </select>
                            </div>
                        </div>

                        {/* Formation */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-sm font-black text-gray-700 uppercase tracking-wider">
                                Formation
                                <FiInfo className="text-blue-400 w-4 h-4 cursor-help" />
                            </label>
                            <input
                                type="text"
                                value={formation}
                                onChange={(e) => setFormation(e.target.value)}
                                placeholder="Formation"
                                className="w-full px-5 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all placeholder-gray-300"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button
                            onClick={handleAnnuler}
                            disabled={loading}
                            className="w-full sm:w-auto px-10 py-4 border-2 border-[#1e73be] text-[#1e73be] rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-50 transition-all active:scale-[0.98] disabled:opacity-50"
                            type="button"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={handleConfirmer}
                            disabled={loading}
                            className="w-full sm:flex-1 px-10 py-4 bg-[#1e73be] text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-[0.98] disabled:opacity-50"
                            type="button"
                        >
                            {loading ? 'Traitement...' : 'Confirmer'}
                        </button>
                    </div>
                </div>

                {/* Right Section - Image */}
                <div className="flex-1 w-full lg:w-auto flex items-center justify-center lg:self-stretch pt-8 lg:pt-0">
                    <div className="relative w-full max-w-[320px] lg:max-w-[450px]">
                        <div className="absolute inset-0 bg-blue-50/30 rounded-full blur-3xl scale-110 -z-10" />
                        <img
                            src={logistiqueImage}
                            alt="Logistique Illustration"
                            className="w-full h-auto object-contain drop-shadow-2xl animate-float"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BesoinLog;
