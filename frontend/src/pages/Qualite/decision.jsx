import React, { useState } from 'react';
import { FiChevronRight, FiChevronDown } from 'react-icons/fi';
import CertifIntern from './certifintern';
import CertifSect from './certifsect';
import CertifEco from './certifeco';
import qualiteDecisionService from '../../api/qualiteDecisionService';
import { toast } from 'react-toastify';

const Decision = ({ onRefresh }) => {
    const [selectedCertifications, setSelectedCertifications] = useState([]);
    const [expandedId, setExpandedId] = useState(null);
    const [loading, setLoading] = useState(false);

    const certifications = [
        { id: 1, name: 'Certifications internationales' },
        { id: 2, name: 'Certifications sectorielles' },
        { id: 3, name: 'Certification Eco-responsable' }
    ];

    const handleCertificationClick = (certId) => {
        setExpandedId(expandedId === certId ? null : certId);

        setSelectedCertifications(prev => {
            if (prev.includes(certId)) {
                return prev.filter(id => id !== certId);
            } else {
                return [...prev, certId];
            }
        });
    };

    const handleAnnuler = () => {
        setSelectedCertifications([]);
        setExpandedId(null);
        toast.info('Sélections Qualité annulées');
    };

    const handleConfirmer = async () => {
        if (selectedCertifications.length === 0) {
            toast.warning('Veuillez sélectionner au moins une catégorie de certification');
            return;
        }

        try {
            setLoading(true);
            const token = localStorage.getItem('token') || sessionStorage.getItem('token');
            
            // Unified API Call
            const API_URL = import.meta.env.VITE_API_URL;
            const response = await fetch(`${API_URL}/api/player-decisions`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    qualite: {
                        certificatesBudget: selectedCertifications.length * 1000 // Simple logic for demo
                    }
                })
            });

            const result = await response.json();

            if (result.success) {
                toast.success('Décisions Qualité synchronisées !');
                if (onRefresh) onRefresh();
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            toast.error(error.message || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-lg p-6 sm:p-8 lg:p-10 w-full h-full">
            {/* Header */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 sm:mb-8 text-gray-900">
                Vos décisions : Département Qualité
            </h1>

            {/* Section Title */}
            <h2 className="text-base sm:text-lg font-semibold mb-4 sm:mb-5 text-gray-900">
                Choix des certifications
            </h2>

            {/* Certification Options */}
            <div className="space-y-2 mb-6 sm:mb-8">
                {certifications.map((cert) => (
                    <div 
                        key={cert.id} 
                        className={`bg-white rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 border-2 ${
                            expandedId === cert.id ? 'border-transparent shadow-lg' : 'border-transparent shadow-sm'
                        }`}
                    >
                        <button
                            onClick={() => handleCertificationClick(cert.id)}
                            className="w-full px-4 sm:px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                        >
                            <span className="text-sm sm:text-base font-bold text-gray-900">
                                {cert.name}
                            </span>
                            {expandedId === cert.id ? (
                                <FiChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0" />
                            ) : (
                                <FiChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0" />
                            )}
                        </button>

                        {/* Expanded Content Inside the same card */}
                        {expandedId === cert.id && (
                            <div className="animate-fadeIn">
                                {cert.id === 1 && <CertifIntern />}
                                {cert.id === 2 && <CertifSect />}
                                {cert.id === 3 && <CertifEco />}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                    onClick={handleAnnuler}
                    className="w-full sm:w-auto sm:flex-1 px-6 sm:px-8 py-2.5 sm:py-3 bg-white border border-blue-600 text-blue-600 rounded-lg sm:rounded-xl hover:bg-blue-50 transition-colors font-medium text-sm sm:text-base"
                    type="button"
                >
                    Annuler
                </button>
                <button
                    onClick={handleConfirmer}
                    disabled={loading}
                    className={`w-full sm:flex-1 px-6 sm:px-8 py-2.5 sm:py-3 bg-blue-600 text-white rounded-lg sm:rounded-xl hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base shadow-md ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    type="button"
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default Decision;
