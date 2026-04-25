import React, { useState } from 'react';
import { FiMinus, FiPlus, FiInfo } from 'react-icons/fi';
import besoinImage from '../../assets/images/besoin.png';
import recrutementService from '../../api/recrutementService';
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';
import { toast } from 'react-toastify';

const Besoin = () => {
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
                departement: 'Qualite'
            });

            toast.success('Besoins Qualité enregistrés avec succès !');

            // Reinitialiser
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
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 sm:p-6 lg:p-8 w-full">
            {/* Header */}
            <h1 className="text-lg sm:text-xl font-semibold mb-6 sm:mb-8 text-gray-900">Besoins en recrutement</h1>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                {/* Left Section - Form */}
                <div className="w-full lg:max-w-md">
                    {/* Effectif Field */}
                    <div className="mb-6">
                        <label className="flex items-center gap-1.5 text-sm font-normal text-gray-700 mb-2">
                            Effectif
                            <FiInfo className="text-blue-400 w-3.5 h-3.5" />
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                value={effectif}
                                onChange={(e) => setEffectif(e.target.value)}
                                placeholder="Effectif"
                                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-400 placeholder-gray-300"
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-[-6px]">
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

                    {/* Qualification and Formation Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 sm:mb-8">
                        {/* Qualification */}
                        <div>
                            <label className="flex items-center gap-1.5 text-sm font-normal text-gray-700 mb-2">
                                Qualification
                                <FiInfo className="text-blue-400 w-3.5 h-3.5" />
                            </label>
                            <select
                                value={qualification}
                                onChange={(e) => setQualification(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 appearance-none bg-white text-gray-400"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%233b82f6' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                                    backgroundPosition: 'right 0.5rem center',
                                    backgroundRepeat: 'no-repeat',
                                    backgroundSize: '1.5em 1.5em',
                                    paddingRight: '2.5rem'
                                }}
                            >
                                <option value="">Qualification</option>
                                <option value="bac">Bac</option>
                                <option value="licence">Licence</option>
                                <option value="master">Master</option>
                                <option value="ingenieur">Ingénieur</option>
                            </select>
                        </div>

                        {/* Formation */}
                        <div>
                            <label className="flex items-center gap-1.5 text-sm font-normal text-gray-700 mb-2">
                                Formation
                                <FiInfo className="text-blue-400 w-3.5 h-3.5" />
                            </label>
                            <input
                                type="text"
                                value={formation}
                                onChange={(e) => setFormation(e.target.value)}
                                placeholder="Formation"
                                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 text-gray-400 placeholder-gray-300"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={handleAnnuler}
                            className="w-full sm:w-auto px-6 py-2 border border-blue-600 text-blue-600 rounded-xl text-sm hover:bg-blue-50 transition-colors font-normal"
                            type="button"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={handleConfirmer}
                            disabled={loading}
                            className={`w-full sm:flex-1 px-6 py-2 bg-blue-600 text-white rounded-xl text-sm hover:bg-blue-700 transition-colors font-normal ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            type="button"
                        >
                            {loading ? 'Traitement...' : 'Confirmer'}
                        </button>
                    </div>
                </div>

                {/* Right Section - Image (Centered in remaining space) */}
                <div className="flex-1 hidden lg:flex items-center justify-center self-center h-full">
                    <img
                        src={besoinImage}
                        alt="ISO Certification"
                        className="w-56 lg:w-72 h-auto object-contain"
                    />
                </div>

                {/* Mobile version image */}
                <div className="lg:hidden flex justify-center w-full mt-6">
                    <img
                        src={besoinImage}
                        alt="ISO Certification"
                        className="w-48 h-auto object-contain"
                    />
                </div>
            </div>
        </div>
    );
};

export default Besoin;
