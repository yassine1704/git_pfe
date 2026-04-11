import React, { useState, useEffect } from 'react';
import { FiTruck, FiPlusCircle, FiMapPin, FiMinus, FiPlus, FiInfo, FiChevronDown, FiChevronLeft, FiChevronRight, FiCheck } from 'react-icons/fi';
import camionImage from '../../assets/images/camion.png';
import livraisonIllustration from '../../assets/images/livr.png';
import logistiqueAchatService from '../../api/logistiqueAchatService';
import logistiqueLivraisonService from '../../api/logistiqueLivraisonService';
import logistiqueCamionService from '../../api/logistiqueCamionService';
import { toast } from 'react-toastify';

const normalizeEnergyType = (value) => {
    const normalizedValue = (value || '')
        .toString()
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

    if (['electrique', 'electricite', 'electric', 'elec'].includes(normalizedValue)) {
        return 'electrique';
    }

    if (['hybride', 'hybrid', 'hyb'].includes(normalizedValue)) {
        return 'hybride';
    }

    if (['carburant', 'fuel', 'essence', 'diesel', 'thermique'].includes(normalizedValue)) {
        return 'carburant';
    }

    return '';
};

const getEnergyLabel = (value) => {
    const normalizedValue = normalizeEnergyType(value);

    if (normalizedValue === 'electrique') return 'Electrique';
    if (normalizedValue === 'hybride') return 'Hybride';
    if (normalizedValue === 'carburant') return 'Carburant';

    return value || 'Non renseignee';
};

// Custom Truck Icons matching the mockup
const TruckIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 14h22v16H6V14z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M28 20h6l4 4v6h-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="34" r="3" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="33" cy="34" r="3" stroke="currentColor" strokeWidth="2.5" />
        <path d="M14 34h16M28 30v-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
);

const TruckPlusIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 14h22v16H6V14z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M28 20h6l4 4v6h-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="34" r="3" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="33" cy="34" r="3" stroke="currentColor" strokeWidth="2.5" />
        <path d="M14 34h16M28 30v-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="10" r="6" fill="currentColor" />
        <path d="M40 7v6M37 10h6" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const TruckLocationIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 14h22v16H6V14z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M28 20h6l4 4v6h-4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="34" r="3" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="33" cy="34" r="3" stroke="currentColor" strokeWidth="2.5" />
        <path d="M14 34h16M28 30v-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M40 6c-2.2 0-4 1.8-4 4 0 3 4 7 4 7s4-4 4-7c0-2.2-1.8-4-4-4z" fill="currentColor" />
        <circle cx="40" cy="10" r="1.5" fill="white" />
    </svg>
);

const TruckCard = ({ mode, truck, onRefresh }) => {
    const [isBuying, setIsBuying] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);

    if (!truck) return null;

    const handleConfirmer = async () => {
        try {
            setLoading(true);
            await logistiqueAchatService.addAchat({
                truckName: truck.name,
                price: truck.price,
                transporteur: truck.transporteur,
                energie: truck.energie,
                maintenance: truck.maintenance,
                capacite: truck.capacite,
                quantity: quantity
            });

            toast.success(`Achat de ${quantity} ${truck.name} réussi !`);
            setIsBuying(false);
            if (onRefresh) onRefresh();
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'achat');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white border-2 border-dashed border-blue-200 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row gap-4 relative overflow-hidden transition-all hover:border-blue-400 group h-full">
            {/* Truck Image */}
            <div className="w-full sm:w-1/3 aspect-[2/1] sm:aspect-auto rounded-xl overflow-hidden bg-white border border-gray-100 p-2 flex items-center justify-center">
                <img
                    src={camionImage}
                    alt="Truck"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            {/* Truck Details */}
            <div className="flex-grow flex flex-col justify-between space-y-4 sm:space-y-3">
                <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                        <h3 className="font-black text-gray-900 text-sm tracking-tight">{truck.name}</h3>
                        <span className="bg-[#1e73be] text-white text-[10px] font-black px-3 py-1 rounded-full shadow-sm flex-shrink-0">
                            {truck.price} $
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-1 px-0.5">
                        <p className="text-[11px] font-bold text-gray-600">
                            <span className="font-black text-gray-400">Transporteur :</span> {truck.transporteur}
                        </p>
                        <p className="text-[11px] font-bold text-gray-600">
                            <span className="font-black text-gray-400">Energie :</span> {getEnergyLabel(truck.energie)}
                        </p>
                        <p className="text-[11px] font-bold text-gray-600">
                            <span className="font-black text-gray-400">frais de maintenance :</span> {truck.maintenance}
                        </p>
                    </div>

                    {/* Quantity Badge (Only for Owned Trucks) */}
                    {mode === 'dispo' && truck.quantity && (
                        <div className="bg-[#F3F0DF] text-[#746D38] text-[10px] font-bold px-2.5 py-1.5 rounded-lg inline-flex items-center gap-2 border border-[#746D38]/20">
                            <FiTruck className="w-3.5 h-3.5" />
                            <span>Quantité possédée : {truck.quantity}</span>
                        </div>
                    )}

                    {/* Capacity Progress Bar */}
                    <div className="space-y-1.5 pt-1">
                        <div className="flex justify-between text-[9px] font-black uppercase text-gray-400 tracking-wider">
                            <span>Capacité</span>
                            <span>{truck.capacite}</span>
                        </div>
                        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-[#1e73be] rounded-full w-1/2 shadow-inner"></div>
                        </div>
                    </div>
                </div>

                {/* Purchase Controls (Only in Achat Mode) */}
                {mode === 'achat' && (
                    <div className="space-y-3 pt-2">
                        <div className="space-y-1">
                            <label className="text-[9px] font-black text-[#1e73be] uppercase tracking-wider block">
                                Quantités à acheter
                            </label>
                            <div className="relative">
                                <input
                                    type="number"
                                    value={quantity}
                                    readOnly
                                    className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-bold text-gray-700 focus:outline-none"
                                />
                                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
                                    <button
                                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                                        className="w-7 h-7 flex items-center justify-center border-2 border-blue-500 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                                    >
                                        <FiMinus className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        onClick={() => setQuantity(prev => prev + 1)}
                                        className="w-7 h-7 flex items-center justify-center border-2 border-blue-500 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                                    >
                                        <FiPlus className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-2">
                            {isBuying ? (
                                <>
                                    <button
                                        onClick={() => setIsBuying(false)}
                                        disabled={loading}
                                        className="flex-1 bg-white border border-gray-200 text-gray-600 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-all disabled:opacity-50"
                                    >
                                        Annuler
                                    </button>
                                    <button
                                        onClick={handleConfirmer}
                                        disabled={loading}
                                        className="flex-1 bg-[#1e73be] text-white py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-800 shadow-sm transition-all disabled:opacity-50"
                                    >
                                        {loading ? '...' : 'Confirmer'}
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setIsBuying(true)}
                                    className="w-full bg-[#1e73be] text-white py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-blue-800 shadow-md transition-all"
                                >
                                    Acheter
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const LivraisonView = ({ camions = [], onRefresh }) => {
    const [deliveryMode, setDeliveryMode] = useState('own');
    const [energyType, setEnergyType] = useState('electrique');
    const [selectedTrucks, setSelectedTrucks] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [zone, setZone] = useState('Zone Nord');
    const [nbCamion, setNbCamion] = useState(10);
    const [capaciteAllouee, setCapaciteAllouee] = useState(2);
    const [logiciel, setLogiciel] = useState('Logiciels de planification des itinéraires');
    const [loading, setLoading] = useState(false);

    const normalizedCamions = React.useMemo(() => {
        try {
            return (camions || [])
                .filter(Boolean)
                .map((truck, index) => ({
                    ...truck,
                    _safeId: truck?._safeId || truck?._id || `${truck?.name || 'camion'}-${index}`,
                    name: truck?.name || `Camion ${index + 1}`,
                    transporteur: truck?.transporteur || 'Non renseigne',
                    maintenance: truck?.maintenance ?? 'Non renseigne',
                    capacite: truck?.capacite || '0%',
                    energie: normalizeEnergyType(truck?.energie || truck?.energy)
                }));
        } catch (e) {
            console.error("Truck normalization error:", e);
            return [];
        }
    }, [camions]);

    const filteredCamions = React.useMemo(() => {
        try {
            return normalizedCamions.filter((truck) => truck.energie === energyType);
        } catch (e) {
            console.error("Filter error:", e);
            return [];
        }
    }, [normalizedCamions, energyType]);

    useEffect(() => {
        setCurrentPage(0);
        setSelectedTrucks([]);
    }, [energyType]);

    const itemsPerPage = 6; // Increased to show more
    const totalItems = filteredCamions.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

    const toggleTruck = (indexInFiltered) => {
        try {
            const truck = filteredCamions[indexInFiltered];
            if (!truck) return;
            const truckId = truck._safeId;
            
            setSelectedTrucks(prev => {
                const isSelected = prev.some(t => t.id === truckId);
                if (isSelected) {
                    return prev.filter(t => t.id !== truckId);
                } else {
                    return [...prev, { id: truckId, quantity: 1 }];
                }
            });
        } catch (e) {
            console.error("Selection error:", e);
        }
    };

    const updateTruckQuantity = (truckId, delta, maxQty) => {
        setSelectedTrucks(prev => prev.map(t => {
            if (t.id === truckId) {
                const newQty = Math.max(1, Math.min(maxQty, t.quantity + delta));
                return { ...t, quantity: newQty };
            }
            return t;
        }));
    };

    const handleAnnuler = () => {
        setDeliveryMode('own');
        setEnergyType('electrique'); 
        setSelectedTrucks([]);
        setZone('Zone Nord');
        setNbCamion(10);
        setCapaciteAllouee(2);
        setLogiciel('Logiciels de planification des itinéraires');
        toast.info('Saisie livraison annulée');
    };

    const handleConfirmer = async () => {
        try {
            setLoading(true);
            await logistiqueLivraisonService.addLivraison({
                deliveryMode,
                zone,
                selectedTrucks,
                nbCamion,
                capaciteAllouee,
                logiciel,
                energyType
            });

            toast.success('Configuration de livraison enregistrée avec succès !');
            if (onRefresh) onRefresh();
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    try {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_0.5fr] gap-8 items-start animate-fadeIn text-[#2d3436]">
                {/* Left Side: Configuration */}
                <div className="space-y-6">
                    <div className="space-y-4">
                        <h3 className="font-extrabold text-[#2d3436] text-2xl tracking-tight">Modes de livraisons</h3>
                        <div className="flex flex-wrap gap-2">
                            {[
                                { id: 'own', label: "Camions propres à l'entreprise" },
                                { id: 'contract', label: "Contrat avec les transporteurs" },
                                { id: 'part', label: "Partenariat avec un concurrent" }
                            ].map(mode => (
                                <button
                                    key={mode.id}
                                    onClick={() => setDeliveryMode(mode.id)}
                                    className={`px-4 py-2 rounded-xl text-[10px] sm:text-xs font-bold leading-tight transition-all border ${deliveryMode === mode.id
                                        ? 'bg-[#1e73be] text-white border-transparent shadow-sm'
                                        : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    {mode.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#2d3436] tracking-tight">
                            Zone ciblée <FiInfo className="text-gray-400 w-3.5 h-3.5" />
                        </label>
                        <div className="relative">
                            <select
                                value={zone}
                                onChange={(e) => setZone(e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-600 outline-none appearance-none focus:border-[#1e73be] transition-colors"
                            >
                                <option>Zone Nord</option>
                                <option>Zone Sud</option>
                                <option>Zone Centre</option>
                            </select>
                            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-5 h-5" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="flex items-center gap-1.5 text-[18px] font-extrabold text-[#2d3436] tracking-tight">
                            Liste des camions disponibles ({totalItems}) <FiInfo className="text-[#1e73be] w-4 h-4" />
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {filteredCamions.length === 0 ? (
                                <p className="col-span-full py-10 text-center text-gray-400 font-bold italic border-2 border-dashed border-gray-100 rounded-2xl bg-gray-50/30">
                                    Aucun camion {(energyType === 'electrique' ? 'Électrique' : (energyType === 'hybride' ? 'Hybride' : 'Carburant'))} disponible. 🚚
                                </p>
                            ) : (
                                filteredCamions.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage).map((truck, localIndex) => {
                                    if (!truck) return null;
                                    const selectedObject = selectedTrucks.find(t => t.id === truck._safeId);
                                    const isSelectedObject = !!selectedObject;
                                    const absoluteIndex = currentPage * itemsPerPage + localIndex;
                                    
                                    return (
                                        <div 
                                            key={truck._safeId} 
                                            onClick={() => toggleTruck(absoluteIndex)}
                                            className={`bg-[#F9F9F9] rounded-[18px] flex overflow-hidden border transition-all cursor-pointer relative group ${isSelectedObject ? 'border-[#746D38] shadow-md ring-1 ring-[#746D38]/20' : 'border-gray-100 hover:border-gray-200'}`}
                                        >
                                            <div className="w-[100px] shrink-0 bg-[#E5E7EB] relative flex items-center justify-center p-1">
                                                <img 
                                                    src={camionImage} 
                                                    alt="Truck" 
                                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                                                />
                                            </div>
                                            <div className="flex-grow p-3 space-y-2 bg-white min-w-0">
                                                <div className="flex justify-between items-start gap-2">
                                                    <h4 className="text-[14px] font-bold text-[#333333] tracking-tight truncate">{truck.name}</h4>
                                                    <div className={`w-5 h-5 rounded-[6px] border-2 transition-all shrink-0 flex items-center justify-center ${isSelectedObject ? 'bg-[#746D38] border-[#746D38]' : 'border-gray-300'}`}>
                                                        {isSelectedObject && <FiCheck className="text-white w-3.5 h-3.5" />}
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-[115px_1fr] gap-x-1 gap-y-1 items-center">
                                                    <div className="text-[10px] xl:text-[11px] font-bold text-[#444444] whitespace-nowrap">Transporteur :</div>
                                                    <div className="text-[10px] xl:text-[11px] text-gray-600 whitespace-nowrap">{truck.transporteur}</div>
                                                    
                                                    <div className="text-[10px] xl:text-[11px] font-bold text-[#444444] whitespace-nowrap">Energie :</div>
                                                    <div className="text-[10px] xl:text-[11px] text-gray-600 whitespace-nowrap">{getEnergyLabel(truck.energie)}</div>
                                                    
                                                    <div className="text-[10px] xl:text-[11px] font-bold text-[#444444] whitespace-nowrap">frais maintenance :</div>
                                                    <div className="text-[10px] xl:text-[11px] text-gray-600 whitespace-nowrap">{truck.maintenance}</div>
                                                    
                                                    <div className="text-[10px] xl:text-[11px] font-bold text-[#746D38] whitespace-nowrap">Quantité :</div>
                                                    <div className="flex items-center gap-1.5 min-w-0">
                                                        {isSelectedObject && truck.quantity > 1 ? (
                                                            <div className="flex items-center gap-1 bg-[#F3F0DF] border border-[#746D38]/20 rounded-lg px-1 py-0.5 shrink-0">
                                                                <button 
                                                                    onClick={(e) => { e.stopPropagation(); updateTruckQuantity(truck._safeId, -1, truck.quantity); }}
                                                                    className="w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center bg-white rounded-md text-[#746D38] hover:bg-[#746D38] hover:text-white transition-all shadow-sm"
                                                                >
                                                                    <FiMinus className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                                                </button>
                                                                <span className="text-[10px] xl:text-[11px] font-black text-[#746D38] min-w-[12px] text-center">
                                                                    {selectedObject.quantity}
                                                                </span>
                                                                <button 
                                                                    onClick={(e) => { e.stopPropagation(); updateTruckQuantity(truck._safeId, 1, truck.quantity); }}
                                                                    className="w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center bg-white rounded-md text-[#746D38] hover:bg-[#746D38] hover:text-white transition-all shadow-sm"
                                                                >
                                                                    <FiPlus className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                                                </button>
                                                                <span className="ml-1 text-[9px] text-[#746D38]/60 font-medium">/ {truck.quantity}</span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-[10px] xl:text-[11px] text-[#746D38] font-bold whitespace-nowrap">
                                                                {truck.quantity || 1} {truck.quantity > 1 ? 'possédés' : 'possédé'}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="space-y-1 pt-0.5">
                                                    <div className="flex justify-between text-[8px] font-bold">
                                                        <span className="text-gray-400 uppercase tracking-wider">Capacité</span>
                                                        <span className="text-[#746D38]">{truck.capacite}</span>
                                                    </div>
                                                    <div className="h-[5px] w-full bg-[#E5E7EB] rounded-full overflow-hidden">
                                                        <div 
                                                            className="h-full bg-[#746D38] rounded-full transition-all duration-700 ease-out" 
                                                            style={{ width: truck.capacite || '50%' }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                }))}
                        </div>
                        <div className="flex gap-2 justify-end pt-4">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                                disabled={currentPage === 0}
                                className={`w-10 h-10 flex items-center justify-center rounded-[8px] transition-all ${currentPage === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#D1D18C] text-[#746D38] hover:opacity-80'}`}
                            >
                                <FiChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                                disabled={currentPage === totalPages - 1}
                                className={`w-10 h-10 flex items-center justify-center rounded-[8px] transition-all ${currentPage === totalPages - 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#D1D18C] text-[#746D38] hover:opacity-80'}`}
                            >
                                <FiChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-2">
                            <label className="text-[13px] font-bold text-[#2d3436] tracking-tight block">Nombre de camion</label>
                            <input
                                type="number"
                                value={nbCamion}
                                onChange={(e) => setNbCamion(parseInt(e.target.value) || 0)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-[#1e73be] transition-colors"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#2d3436] tracking-tight">
                                Capacité allouée <FiInfo className="text-gray-400 w-3.5 h-3.5" />
                            </label>
                            <input
                                type="number"
                                value={capaciteAllouee}
                                onChange={(e) => setCapaciteAllouee(parseInt(e.target.value) || 0)}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-[#1e73be] transition-colors"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#2d3436] tracking-tight">
                            Les logiciels utilisés <FiInfo className="text-gray-400 w-3.5 h-3.5" />
                        </label>
                        <div className="relative">
                            <select
                                value={logiciel}
                                onChange={(e) => setLogiciel(e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-600 outline-none appearance-none focus:border-[#1e73be] transition-colors"
                            >
                                <option>Logiciels de planification des itinéraires</option>
                                <option>Logiciel d'optimisation de chargement des camions</option>
                                <option>Logiciel de gestion des entrepôts</option>
                                <option>Logiciel de gestion des stocks</option>
                            </select>
                            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-5 h-5" />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="flex items-center gap-1.5 text-[13px] font-bold text-[#2d3436] tracking-tight">
                            Énergie <FiInfo className="text-gray-400 w-3.5 h-3.5" />
                        </label>
                        <div className="flex gap-6">
                            {[
                                { id: 'electrique', label: 'électricité' },
                                { id: 'hybride', label: 'Hybride' },
                                { id: 'carburant', label: 'Carburant' }
                            ].map(type => (
                                <label key={type.id} className="flex items-center gap-2.5 cursor-pointer group">
                                    <input
                                        type="radio"
                                        className="sr-only"
                                        name="energy"
                                        checked={energyType === type.id}
                                        onChange={() => {
                                            setEnergyType(type.id);
                                            setCurrentPage(0);
                                        }}
                                    />
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${energyType === type.id ? 'border-[#1e73be]' : 'border-gray-300 group-hover:border-gray-400'
                                        }`}>
                                        {energyType === type.id && <div className="w-2.5 h-2.5 rounded-full bg-[#1e73be]"></div>}
                                    </div>
                                    <span className="text-[12px] font-bold text-gray-700">{type.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 pt-6">
                        <button
                            onClick={handleAnnuler}
                            disabled={loading}
                            className="flex-1 bg-white border border-gray-200 text-gray-500 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-extrabold uppercase tracking-widest hover:border-gray-400 transition-all order-2 sm:order-1 disabled:opacity-50"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={handleConfirmer}
                            disabled={loading}
                            className="flex-1 bg-[#1e73be] text-white py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-[11px] sm:text-xs font-extrabold uppercase tracking-widest shadow-md hover:bg-blue-800 transition-all order-1 sm:order-2 disabled:opacity-50"
                        >
                            {loading ? 'Traitement...' : 'Confirmer'}
                        </button>
                    </div>
                </div>

                {/* Right Side: Status Summary */}
                <div className="bg-white rounded-[1.5rem] sm:rounded-[2.5rem] p-6 sm:p-10 shadow-lg border border-gray-100 flex flex-col items-center h-fit">
                    <div className="w-full space-y-8 flex flex-col items-center">
                        <h2 className="font-extrabold text-gray-900 text-center text-sm sm:text-[25px] leading-tight tracking-tight mt-2 sm:mt-4">
                            La quantité des produits disponibles pour la livraison
                        </h2>

                        <div className="w-full space-y-3 sm:space-y-5">
                            <div className="bg-[#1e73be] rounded-xl flex items-center h-12 sm:h-16 px-4 sm:px-10 shadow-sm">
                                <span className="flex-1 text-white text-[13px] sm:text-[17px] font-bold text-center tracking-wide">Zone</span>
                                <span className="flex-1 text-white text-[13px] sm:text-[17px] font-bold text-center tracking-wide whitespace-nowrap">Quantité à livrer</span>
                            </div>

                            <div className="space-y-8 py-6 sm:py-12">
                                {[
                                    { zone: 'Nord', qty: '225' },
                                    { zone: 'Sud', qty: '225' },
                                    { zone: 'Centre', qty: '225' }
                                ].map((row, i) => (
                                    <div key={i} className="flex items-center px-4 sm:px-10">
                                        <span className="flex-1 text-base sm:text-xl font-medium text-gray-900 text-center">{row.zone}</span>
                                        <span className="flex-1 text-base sm:text-xl font-medium text-gray-900 text-center">{row.qty}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Illustration */}
                    <div className="w-full mt-4 flex justify-center overflow-hidden">
                        <img
                            src={livraisonIllustration}
                            alt="Logistique"
                            className="w-full max-h-[350px] object-contain"
                        />
                    </div>
                </div>
            </div>
        );
    } catch (e) {
        console.error("LivraisonView Render Error:", e);
        return <div className="p-10 text-center text-red-500 font-bold border-2 border-dashed border-red-200 rounded-2xl bg-red-50">Une erreur est survenue lors de l'affichage de la vue livraison.</div>;
    }
};

const ListeCam = ({ onRefresh }) => {
    const [activeTab, setActiveTab] = useState('dispo');
    const [camions, setCamions] = useState([]);
    const [achats, setAchats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [camionsData, achatsData] = await Promise.all([
                    logistiqueCamionService.getAllCamions(),
                    logistiqueAchatService.getAllAchats()
                ]);

                setCamions(
                    (camionsData || []).map((truck, index) => ({
                        ...truck,
                        _safeId: truck?._id || `${truck?.name || 'camion'}-${index}`,
                        energie: normalizeEnergyType(truck?.energie || truck?.energy)
                    }))
                );

                setAchats(
                    (achatsData || []).map((purchase, pIndex) => ({
                        ...purchase,
                        _safeId: purchase._id || `achat-${pIndex}`,
                        name: purchase.truckName || purchase.name,
                        energie: normalizeEnergyType(purchase?.energie || purchase?.energy)
                    }))
                );
            } catch (error) {
                console.error("Erreur fetch données:", error);
                toast.error('Erreur lors du chargement des données');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const tabs = [
        { id: 'dispo', label: 'Camions à disposition', icon: <TruckIcon className="w-16 h-16" /> },
        { id: 'achat', label: 'Achat des camions', icon: <TruckPlusIcon className="w-16 h-16" /> },
        { id: 'livraison', label: 'Livraison des produits', icon: <TruckLocationIcon className="w-16 h-16" /> },
    ];

    return (
        <div className="w-full space-y-0 animate-fadeIn">
            {/* Tab Navigation */}
            <div className="flex flex-nowrap items-end gap-1 overflow-x-auto no-scrollbar pb-1">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-3 px-5 py-4 rounded-t-2xl transition-all duration-300 font-bold text-sm tracking-tight border-b-0 whitespace-nowrap min-w-fit ${activeTab === tab.id
                            ? 'bg-white text-[#1e73be] translate-y-0 relative z-10 border-t-2 border-x-2 border-blue-100'
                            : 'bg-gray-100 text-[#a4b0be] hover:bg-gray-200 translate-y-1'
                            }`}
                    >
                        <span className={`${activeTab === tab.id ? 'text-[#1e73be]' : 'text-[#a4b0be]'} flex-shrink-0 scale-75`}>
                            {tab.icon}
                        </span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="bg-white border-2 border-[#1e73be] rounded-2xl rounded-tl-none p-4 sm:p-8 shadow-sm">
                {activeTab !== 'livraison' ? (
                    <>
                        <div className="border-2 border-dotted border-blue-200 rounded-2xl p-4 sm:p-6 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50/50">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-8 bg-[#1e73be] rounded-full" />
                                <h2 className="text-sm sm:text-xl font-extrabold text-[#2d3436] uppercase tracking-tight">
                                    {activeTab === 'dispo' ? 'Nombre de camions à disposition' : 'Liste des camions disponibles'}
                                </h2>
                            </div>
                            {activeTab === 'dispo' && (
                                <div className="bg-[#1e73be] text-white px-8 py-3 rounded-2xl font-black text-xl shadow-lg">
                                    {achats.length}
                                </div>
                            )}
                        </div>

                        {/* Truck Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {loading ? (
                                <p className="text-center col-span-full py-10 font-bold text-gray-500 italic">Chargement des camions...</p>
                            ) : (
                                (activeTab === 'dispo' ? achats : camions).map((truck, i) => {
                                    if (!truck) return null;
                                    return <TruckCard key={truck._safeId || truck._id || i} mode={activeTab} truck={truck} onRefresh={onRefresh} />;
                                })
                            )}
                        </div>
                    </>
                ) : (
                    <LivraisonView camions={achats} onRefresh={onRefresh} />
                )}
            </div>
        </div>
    );
};

export default ListeCam;
