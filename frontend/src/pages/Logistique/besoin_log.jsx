import React, { useState } from 'react';
import { FiMinus, FiPlus, FiInfo } from 'react-icons/fi';
import logistiqueImage from '../../assets/images/logistique.png';
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';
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
        <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 p-6 sm:p-10 w-full animate-fadeIn transition-all hover:shadow-md">
            {/* Header */}
            <h1 className="text-2xl sm:text-3xl font-bold mb-10 text-gray-900">
                Besoins en recrutement
            </h1>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start justify-between">
                {/* Left Section - Form */}
                <div className="w-full lg:w-[55%]">
                    {/* Effectif Field - Full Width */}
                    <div className="mb-8">
                        <label className="flex items-center gap-1.5 text-[15px] font-bold text-gray-700 mb-3">
                            Effectif
                            <FiInfo className="text-blue-600 w-4 h-4 cursor-help" />
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                value={effectif}
                                onChange={(e) => setEffectif(e.target.value)}
                                placeholder="Effectif"
                                className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-2xl text-[15px] font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all placeholder-gray-300"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-[-6px]">
                                <button
                                    onClick={() => setEffectif(prev => Math.max(0, parseInt(prev || 0) - 1).toString())}
                                    className="p-1 rounded-2xl hover:bg-blue-50 transition-all active:scale-95 flex items-center justify-center"
                                    type="button"
                                >
                                    <img src={minIcon} alt="Minus" className="w-5 h-5 object-contain" />
                                </button>
                                <button
                                    onClick={() => setEffectif(prev => (parseInt(prev || 0) + 1).toString())}
                                    className="p-1 rounded-2xl hover:bg-blue-50 transition-all active:scale-95 flex items-center justify-center"
                                    type="button"
                                >
                                    <img src={addIcon} alt="Plus" className="w-5 h-5 rotate-180 object-contain" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Qualification and Formation Fields - Side by Side */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                        {/* Qualification */}
                        <div>
                            <label className="flex items-center gap-1.5 text-[15px] font-bold text-gray-700 mb-3">
                                Qualification
                                <FiInfo className="text-blue-600 w-4 h-4 cursor-help" />
                            </label>
                            <div className="relative">
                                <select
                                    value={qualification}
                                    onChange={(e) => setQualification(e.target.value)}
                                    className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-2xl text-[15px] font-medium text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 appearance-none transition-all cursor-pointer"
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23167ABC' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                                        backgroundPosition: 'right 1.25rem center',
                                        backgroundRepeat: 'no-repeat',
                                        backgroundSize: '1.25em 1.25em',
                                        paddingRight: '3.5rem'
                                    }}
                                >
                                    <option value="">Qualification</option>
                                    <option value="bac">Bac</option>
                                    <option value="licence">Licence</option>
                                    <option value="master">Master</option>
                                    <option value="ingenieur">Ingénieur</option>
                                </select>
                            </div>
                        </div>

                        {/* Formation */}
                        <div>
                            <label className="flex items-center gap-1.5 text-[15px] font-bold text-gray-700 mb-3">
                                Formation
                                <FiInfo className="text-blue-600 w-4 h-4 cursor-help" />
                            </label>
                            <input
                                type="text"
                                value={formation}
                                onChange={(e) => setFormation(e.target.value)}
                                placeholder="Formation"
                                className="w-full px-5 py-3.5 bg-white border border-gray-200 rounded-2xl text-[15px] font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:border-blue-600 transition-all placeholder-gray-300"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={handleAnnuler}
                            disabled={loading}
                            className="w-full sm:w-auto px-12 py-3.5 border border-blue-600 text-blue-600 rounded-xl font-bold text-[15px] hover:bg-blue-50 transition-all active:scale-95 disabled:opacity-50"
                            type="button"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={handleConfirmer}
                            disabled={loading}
                            className="w-full sm:flex-1 px-12 py-3.5 bg-blue-600 text-white rounded-xl font-bold text-[15px] shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50"
                            type="button"
                        >
                            {loading ? 'Traitement...' : 'Confirmer'}
                        </button>
                    </div>
                </div>

                {/* Right Section - Image */}
                <div className="flex-1 w-full lg:w-auto flex items-center justify-center lg:self-center">
                    <div className="relative w-full max-w-[550px] lg:max-w-[650px]">
                        <img
                            src={logistiqueImage}
                            alt="Logistique Illustration"
                            className="w-full h-auto object-contain drop-shadow-xl"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BesoinLog;
