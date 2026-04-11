import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import NumericStepper from '../dashboard/NumericStepper';
import recImg from '../../assets/images/rec.png';

const API_URL = import.meta.env.VITE_API_URL;

const RecruitmentPlanning = () => {
    const [effectif, setEffectif] = useState(0);
    const [qualification, setQualification] = useState('Expérimenté');
    const [formation, setFormation] = useState('');
    const [isQualDropdownOpen, setIsQualDropdownOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const getToken = () => localStorage.getItem('token') || sessionStorage.getItem('token');

    useEffect(() => {
        const fetchRecruitment = async () => {
            try {
                const res = await fetch(`${API_URL}/api/rd/recruitment`, {
                    headers: { Authorization: `Bearer ${getToken()}` }
                });
                const data = await res.json();
                if (data.success && data.data?.length) {
                    const rec = data.data[0];
                    setEffectif(rec.effectif || 0);
                    setQualification(rec.qualification || 'Expérimenté');
                    setFormation(rec.formation || '');
                }
            } catch (err) {
                console.error('Erreur chargement recrutement R&D:', err);
            }
        };
        fetchRecruitment();
    }, []);

    const handleConfirm = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API_URL}/api/rd/recruitment`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getToken()}`
                },
                body: JSON.stringify({ quarter: 1, effectif, qualification, formation })
            });
            const data = await res.json();
            if (data.success) {
                toast.success('Plan de recrutement R&D enregistré !');
            } else {
                throw new Error(data.message);
            }
        } catch (err) {
            toast.error(err.message || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full p-4 sm:p-7 bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-6">
            <div className="text-gray-900 text-2xl sm:text-3xl font-bold">Besoins en recrutement</div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Inputs Section */}
                <div className="flex-1 w-full space-y-6">

                    {/* Effectif */}
                    <div className="flex flex-col gap-2 w-full max-w-lg">
                        <div className="flex items-center gap-2">
                            <span className="text-gray-700 text-base font-semibold">Effectif</span>
                            <InfoIcon />
                        </div>
                        <div className="flex items-center justify-between px-4 py-1.5 bg-white border-2 border-gray-100 rounded-2xl w-full h-[50px] shadow-sm">
                            <NumericStepper
                                value={effectif}
                                onChange={setEffectif}
                                placeholder="Effectif"
                                step={1}
                                variant="blue"
                            />
                        </div>
                    </div>

                    {/* Qualification & Formation */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg">
                        {/* Qualification */}
                        <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                                <span className="text-gray-700 font-semibold text-sm">Qualification</span>
                                <InfoIcon />
                            </div>
                            <div className="relative">
                                <button
                                    className="w-full flex items-center justify-between px-4 py-3 bg-white border-2 border-gray-100 rounded-2xl text-gray-600 text-sm shadow-sm hover:border-blue-200 transition-colors"
                                    onClick={() => setIsQualDropdownOpen(!isQualDropdownOpen)}
                                >
                                    <span>{qualification || 'Qualification'}</span>
                                    <svg className={`w-4 h-4 transition-transform text-blue-400 ${isQualDropdownOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </button>
                                {isQualDropdownOpen && (
                                    <div className="absolute top-full left-0 mt-2 z-50 w-full bg-white rounded-2xl shadow-lg border border-gray-100 p-2">
                                        {['Expérimenté', 'Non Expérimenté'].map(opt => (
                                            <div
                                                key={opt}
                                                onClick={() => { setQualification(opt); setIsQualDropdownOpen(false); }}
                                                className={`flex justify-between items-center px-3 py-2 rounded-lg cursor-pointer transition-colors ${qualification === opt ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-gray-700 hover:bg-gray-50'}`}
                                            >
                                                <span className="text-sm">{opt}</span>
                                                {qualification === opt && (
                                                    <svg width="12" height="9" viewBox="0 0 13 10" fill="none">
                                                        <path d="M0.5 4.78L5.64 9.07L12.5 0.5" stroke="currentColor" strokeLinecap="round" />
                                                    </svg>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Formation */}
                        <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                                <span className="text-gray-700 font-semibold text-sm">Formation</span>
                                <InfoIcon />
                            </div>
                            <div className="px-4 py-3 bg-white border-2 border-gray-100 rounded-2xl shadow-sm hover:border-blue-200 transition-colors">
                                <input
                                    type="text"
                                    className="w-full bg-transparent outline-none text-gray-600 text-sm placeholder-gray-300"
                                    placeholder="Ex: Formation en IA..."
                                    value={formation}
                                    onChange={(e) => setFormation(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-2 max-w-lg">
                        <button
                            onClick={() => { setEffectif(0); setQualification('Expérimenté'); setFormation(''); }}
                            className="flex-1 px-6 py-3.5 bg-white border border-blue-500 text-blue-500 font-semibold rounded-2xl hover:bg-blue-50 transition-colors"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={handleConfirm}
                            disabled={loading}
                            className={`flex-1 px-6 py-3.5 bg-[#167ABC] text-white font-semibold rounded-2xl transition-colors shadow-sm ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
                        >
                            {loading ? 'Traitement...' : 'Confirmer'}
                        </button>
                    </div>
                </div>

                {/* Illustration */}
                <div className="hidden lg:flex items-center justify-center w-72 h-56">
                    <img src={recImg} alt="Besoin en recrutement" className="w-full h-full object-contain rounded-xl" />
                </div>
            </div>
        </div>
    );
};

const InfoIcon = () => (
    <svg width="16" height="16" viewBox="0 0 17 17" fill="none" className="flex-shrink-0">
        <circle cx="8.5" cy="8.5" r="7" stroke="#167ABC" strokeWidth="1.5" />
        <path d="M8.5 12V7.8" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8.5" cy="5.8" r="0.7" fill="#167ABC" />
    </svg>
);

export default RecruitmentPlanning;
