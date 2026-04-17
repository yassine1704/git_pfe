import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ProductionIcon,
    RHIcon,
    QualiteIcon,
    RDIcon,
    LogistiqueIcon,
    AchatIcon,
    ComptabiliteIcon,
    MarketingIcon,
    DirectionCommercialeIcon,
    BourseIcon
} from './ModuleIcons';

function DecisionPanel() {
    const [isOpen, setIsOpen] = useState(false);
    const [expandedModule, setExpandedModule] = useState(null);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        if (isOpen) {
            fetchData();
        }
    }, [isOpen]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token') || sessionStorage.getItem('token');
            const res = await fetch(`${API_URL}/api/player-decisions`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            const result = await res.json();
            if (result.success) {
                setData(result.decisions);
            }
        } catch (error) {
            console.error('Error fetching decisions:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleExpand = (name) => {
        setExpandedModule(expandedModule === name ? null : name);
    };

    const modules = [
        {
            name: 'Production',
            icon: ProductionIcon,
            path: '/ProductionDecision',
            details: [
                { label: 'Quantité à produire', value: data?.production?.quantiteProduire },
                { label: 'Choix de fournisseur d’énergie', value: data?.production?.fournisseurEnergie },
                { label: 'Choix du fournisseur de matière première', value: data?.production?.fournisseurMatierePremiere },
            ]
        },
        {
            name: 'RH',
            icon: RHIcon,
            path: '/PageRH',
            details: [
                { label: 'Salaire par ouvrier', value: data?.rh?.salaireOuvrier },
                { label: 'Nombre d’ouvriers', value: data?.rh?.nbOuvriers },
                { label: 'Budget total pour la formation', value: data?.rh?.budgetFormation },
                { label: 'Nombre de commerciaux', value: data?.rh?.nbCommerciaux },
                { label: 'Commission sur vente', value: data?.rh?.commissionVente },
                { label: 'Budget fidélisation des clients', value: data?.rh?.budgetFidelisation },
                { label: 'Salaire du comptable', value: data?.rh?.salaireComptable },
            ]
        },
        {
            name: 'Qualité',
            icon: QualiteIcon,
            path: '/qualite',
            details: [
                { label: 'Certificates Budget', value: data?.qualite?.certificatesBudget },
            ]
        },
        {
            name: 'R&D',
            icon: RDIcon,
            path: '/rnd',
            details: [
                { label: 'R&D investment', value: data?.rd?.rdInvestment },
            ]
        },
        {
            name: 'Logistique',
            icon: LogistiqueIcon,
            path: '/logistique',
            details: [
                { label: 'Espace de stockage', value: `${data?.logistique?.espaceStockage} m³` },
                { label: 'Espace d’administration', value: `${data?.logistique?.espaceAdministration} m³` },
                { label: 'Espace d\'usine', value: `${data?.logistique?.espaceUsine} m³` },
                { label: 'Espace libre', value: `${data?.logistique?.espaceLibre} m³` },
            ]
        },
        {
            name: 'Marketing',
            icon: MarketingIcon,
            path: '/marketing',
            details: [
                { label: 'Marque', value: data?.marketing?.marqueName },
                { label: 'Nombre de petits panneaux', value: data?.marketing?.nbPetitsPanneaux },
                { label: 'Nombre de grands panneaux', value: data?.marketing?.nbGrandsPanneaux },
                { label: 'Nombre de passage TV', value: data?.marketing?.nbPassageTV },
                { label: 'Budget total de marketing', value: data?.marketing?.totalMonthlyCost ? `${data?.marketing?.totalMonthlyCost} TND` : '0 TND' },
            ]
        },
        {
            name: 'Comptabilité',
            icon: ComptabiliteIcon,
            path: '/Comptabilite',
            details: [
                { label: 'Durée', value: data?.comptabilite?.duree },
                { label: 'Montant', value: data?.comptabilite?.montant },
                { label: 'Intérêts sur emprunt', value: data?.comptabilite?.interetsEmprunt },
            ]
        },
        {
            name: 'Achat',
            icon: AchatIcon,
            path: '/achat',
            details: [
                { label: 'Budget achat', value: data?.achat?.budgetAchat },
                { label: 'Nombre de fournisseurs', value: data?.achat?.nbFournisseurs },
                { label: 'Délai de livraison (jours)', value: data?.achat?.delaiLivraison },
            ]
        },
        {
            name: 'Direction commerciale',
            icon: DirectionCommercialeIcon,
            path: '/DirectionCommerciale',
            details: [
                { label: 'Effectif Recrutement', value: data?.directionCommerciale?.recrutement?.effectif },
                { label: 'Gamme (Département)', value: data?.directionCommerciale?.departementCommerciale?.gamme },
                { label: 'Objectif de vente', value: data?.directionCommerciale?.departementCommerciale?.objectifVente },
                { label: 'Prix par unité', value: data?.directionCommerciale?.departementCommerciale?.prixUnite },
                { label: 'Nombre de commerciaux', value: data?.directionCommerciale?.forceDeVente?.nombreCommerciaux },
                { label: 'Budget Fidélisation', value: data?.directionCommerciale?.forceDeVente?.budgetFidelisation }
            ]
        },
    ];

    return (
        <>
            {/* FLOATING BUTTON (BLUE SEMI-CIRCLE) */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed right-0 top-1/2 -translate-y-1/2 z-[60] bg-[#1E88E5] text-white p-3 rounded-l-full shadow-xl transition-all hover:pr-5 group"
                title="Décisions"
            >
                <span className={`block transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 19L8 12L15 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M11 19L4 12L11 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
                    </svg>
                </span>
            </button>

            {/* OVERLAY/DRAWER */}
            <div
                className={`fixed inset-y-0 right-0 z-[55] w-[350px] md:w-[400px] bg-white dark:bg-[#21252D] shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="h-full flex flex-col bg-[#F3F4F6] dark:bg-transparent">
                    {/* Header */}
                    <div className="bg-[#1E88E5] dark:bg-blue-900/60 text-white p-5 flex items-center justify-between shadow-md border-b dark:border-blue-800/30">
                        <h2 className="text-xl font-bold">Décisions</h2>
                        <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Modules List */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {loading ? (
                            <div className="flex justify-center py-10">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 dark:border-blue-400"></div>
                            </div>
                        ) : (
                            modules.map((mod) => (
                                <div key={mod.name} className="bg-white dark:bg-[#272B35] rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-[#2E3440] transition-colors duration-300">
                                    <button
                                        onClick={() => toggleExpand(mod.name)}
                                        className="w-full flex items-center justify-between p-4 hover:bg-blue-50 dark:hover:bg-[#31364A] transition group"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 bg-gray-50 dark:bg-[#1A1D23] rounded-lg group-hover:bg-blue-100 dark:group-hover:bg-[#272B35] transition">
                                                {typeof mod.icon === 'string' ? (
                                                    <img src={mod.icon} alt={mod.name} className="w-6 h-6 brightness-0 opacity-60 dark:opacity-40 group-hover:opacity-100 dark:group-hover:opacity-80 dark:invert transition-all" />
                                                ) : (
                                                    <mod.icon className="w-6 h-6 text-blue-500 dark:text-blue-400 opacity-60 dark:opacity-50 group-hover:opacity-100 transition" />
                                                )}
                                            </div>
                                            <span className="text-gray-700 dark:text-[#C4CDD8] font-bold text-base transition-colors">{mod.name}</span>
                                        </div>
                                        <svg
                                            width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                            className={`text-gray-400 dark:text-slate-500 transition-transform duration-300 ${expandedModule === mod.name ? 'rotate-180' : ''}`}
                                        >
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </button>

                                    {/* Expanded Details */}
                                    <div
                                        className={`overflow-hidden transition-all duration-300 ${expandedModule === mod.name ? 'max-h-[500px] border-t border-gray-100 dark:border-[#2E3440]' : 'max-h-0'}`}
                                    >
                                        <div className="p-4 space-y-3 bg-white dark:bg-[#272B35]">
                                            {mod.details.map((detail, dIdx) => (
                                                <div key={dIdx} className="flex justify-between items-start gap-4">
                                                    <span className="text-sm text-gray-500 dark:text-slate-400 font-medium">{detail.label} :</span>
                                                    <span className="text-sm text-[#9B924B] dark:text-yellow-500/80 font-bold text-right">{detail.value ?? '—'}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer / Status */}
                    <div className="p-4 bg-white dark:bg-[#272B35] border-t border-gray-100 dark:border-[#2E3440] transition-colors duration-300">
                        <div className="flex items-center justify-center gap-2 text-xs text-gray-400 dark:text-[#5A6478]">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span>Système de décision synchronisé</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* BACKDROP */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 dark:bg-black/50 backdrop-blur-[1px] z-[50] transition-colors"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}

export default DecisionPanel;
