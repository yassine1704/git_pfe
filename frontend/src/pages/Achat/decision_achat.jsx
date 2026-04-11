import React, { useState } from 'react';
import { FiChevronRight, FiChevronDown, FiInfo } from 'react-icons/fi';
import FournisseurInter from './fournisseur_inter';
import FournisseurNatio from './fourn_natio';
import FournisseurLoc from './fourni_loc';
import achatService from '../../api/achatService';
import { toast } from 'react-toastify';

const DecisionAchat = () => {
    const [activeRange, setActiveRange] = useState('bas'); // bas, moyen, haut
    const [activeComponent, setActiveComponent] = useState('composant1'); // composant1, composant2, emballage
    const [expandedSupplier, setExpandedSupplier] = useState(null);
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [quantities, setQuantities] = useState({});
    const [loading, setLoading] = useState(false);

    const handleQuantityChange = (id, delta) => {
        setQuantities(prev => ({
            ...prev,
            [id]: Math.max(0, (prev[id] || 0) + delta)
        }));
    };

    const ranges = [
        { id: 'bas', label: 'Fournnisseurs bas gamme' },
        { id: 'moyen', label: 'Fournnisseurs moyen gamme' },
        { id: 'haut', label: 'Fournnisseurs haut gamme' }
    ];

    const components = [
        { id: 'composant1', label: 'Composant 1' },
        { id: 'composant2', label: 'Composant 2' },
        { id: 'emballage', label: 'Emballage' }
    ];

    const suppliers = [
        { id: 'international', name: 'Fournisseurs internationaux' },
        { id: 'national', name: 'Fournisseurs nationaux' },
        { id: 'local', name: 'Fournisseurs locaux' }
    ];

    const handleAnnuler = () => {
        setExpandedSupplier(null);
        toast.info('Saisie annulée');
    };

    const handleConfirmer = async () => {
        if (!selectedSupplier) {
            toast.warning('Veuillez sélectionner un fournisseur');
            return;
        }

        const quantity = quantities[selectedSupplier.id] || 0;
        if (quantity <= 0) {
            toast.warning('Veuillez spécifier une quantité');
            return;
        }

        try {
            setLoading(true);
            // price can be a number (from DB) or a string like "30000 $" (legacy)
            const rawPrice = selectedSupplier.price;
            const priceNum = typeof rawPrice === 'number'
                ? rawPrice
                : parseInt(String(rawPrice).replace(/[^0-9]/g, '')) || 0;
            
            const orderData = {
                orderId: `CMD-${Date.now().toString().slice(-6)}`,
                fournisseur: `${selectedSupplier.name} (${activeRange.toUpperCase()})`,
                articles: [{ 
                    nom: activeComponent, 
                    quantite: quantity, 
                    prixUnitaire: priceNum 
                }],
                total: priceNum * quantity
            };

            await achatService.createOrder(orderData);
            toast.success('Décision achat enregistrée !');
            setSelectedSupplier(null);
            setExpandedSupplier(null);
            setQuantities({});
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-[#d2e7f6] rounded-2xl shadow-lg p-6 sm:p-8 lg:p-10 w-full h-full min-h-[600px]">
            {/* Header */}
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-8 text-gray-900">
                Vos décisions : Département Achats
            </h1>

            {/* Range Tabs */}
            <div className="bg-white rounded-2xl p-1 mb-8 shadow-sm overflow-x-auto hide-scrollbar">
                <div className="flex flex-nowrap gap-1 min-w-max">
                    {ranges.map((range) => (
                        <button
                            key={range.id}
                            onClick={() => setActiveRange(range.id)}
                            className={`whitespace-nowrap px-4 sm:px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${activeRange === range.id
                                ? 'bg-[#1e73be] text-white shadow-md'
                                : 'text-gray-400 hover:text-gray-600'
                                }`}
                        >
                            {range.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Component Tabs */}
            <div className="flex gap-8 sm:gap-12 mb-8 border-b border-blue-200/50 justify-center sm:justify-start px-2">
                {components.map((comp) => (
                    <button
                        key={comp.id}
                        onClick={() => setActiveComponent(comp.id)}
                        className={`pb-3 text-sm sm:text-base font-bold transition-all relative ${activeComponent === comp.id
                            ? 'text-[#1e73be]'
                            : 'text-gray-400 hover:text-gray-600'
                            }`}
                    >
                        {comp.label}
                        {activeComponent === comp.id && (
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-[#1e73be] rounded-t-full"></div>
                        )}
                    </button>
                ))}
            </div>

            {/* Selection Label */}
            <div className="flex items-center gap-2 mb-6">
                <span className="text-sm sm:text-base font-semibold text-gray-900">Choix des fournisseurs</span>
                <FiInfo className="text-blue-500 w-4 h-4 cursor-help" />
            </div>

            {/* Supplier Accordions */}
            <div className="space-y-4">
                {suppliers.map((supplier) => (
                    <div key={supplier.id} className="space-y-2">
                        <button
                            onClick={() => setExpandedSupplier(expandedSupplier === supplier.id ? null : supplier.id)}
                            className="w-full bg-white rounded-xl px-6 py-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all group"
                        >
                            <span className="text-sm sm:text-base font-bold text-gray-900">
                                {supplier.name}
                            </span>
                            {expandedSupplier === supplier.id ? (
                                <FiChevronDown className="w-5 h-5 text-blue-500" />
                            ) : (
                                <FiChevronRight className="w-5 h-5 text-blue-500 group-hover:translate-x-1 transition-transform" />
                            )}
                        </button>

                        {expandedSupplier === supplier.id && (
                            <div className="animate-fadeIn p-1 sm:p-2 bg-white/50 rounded-xl border border-white/50 space-y-2">
                                {supplier.id === 'international' ? (
                                    <FournisseurInter 
                                        selectedSupplierId={selectedSupplier?.id}
                                        onSelect={setSelectedSupplier}
                                        quantities={quantities}
                                        onQuantityChange={handleQuantityChange}
                                    />
                                ) : supplier.id === 'national' ? (
                                    <FournisseurNatio 
                                        selectedSupplierId={selectedSupplier?.id}
                                        onSelect={setSelectedSupplier}
                                        quantities={quantities}
                                        onQuantityChange={handleQuantityChange}
                                    />
                                ) : (
                                    <FournisseurLoc 
                                        selectedSupplierId={selectedSupplier?.id}
                                        onSelect={setSelectedSupplier}
                                        quantities={quantities}
                                        onQuantityChange={handleQuantityChange}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10 pt-6 border-t border-blue-200/30">
                <button
                    onClick={handleAnnuler}
                    className="flex-1 py-4 px-8 border-2 border-[#1e73be] text-[#1e73be] rounded-2xl font-black text-lg hover:bg-blue-50 transition-all active:scale-[0.98]"
                >
                    Annuler
                </button>
                <button
                    onClick={handleConfirmer}
                    disabled={loading}
                    className={`flex-1 py-4 px-8 bg-[#1e73be] text-white rounded-2xl font-black text-lg shadow-lg shadow-blue-200 hover:bg-[#1a65a9] transition-all active:scale-[0.98] ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

export default DecisionAchat;
