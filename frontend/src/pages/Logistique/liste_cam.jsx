import React, { useState, useEffect } from 'react';
import { FiTruck, FiPlusCircle, FiMapPin, FiMinus, FiPlus, FiInfo, FiChevronDown, FiChevronLeft, FiChevronRight, FiCheck } from 'react-icons/fi';
import camionImage from '../../assets/images/camion.png';
import livraisonIllustration from '../../assets/images/livr.png';
import iconCam from '../../assets/icons/cam.png';
import iconAch from '../../assets/icons/ach.png';
import iconLiv from '../../assets/icons/liv.png';
import logistiqueAchatService from '../../api/logistiqueAchatService';
import logistiqueLivraisonService from '../../api/logistiqueLivraisonService';
import logistiqueCamionService from '../../api/logistiqueCamionService';
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';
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
        <div className="bg-white rounded-3xl flex flex-row relative overflow-hidden transition-all hover:shadow-xl group h-full border border-gray-100 shadow-sm min-h-[150px]">
            {/* Truck Image - Fixed squashing */}
            <div className="w-[30%] sm:w-[32%] bg-[#E5E7EB]/40 flex-shrink-0 flex items-center justify-center p-2">
                <img
                    src={camionImage}
                    alt="Truck"
                    className="w-full object-contain group-hover:scale-105 transition-transform duration-700 max-h-[120px]"
                />
            </div>

            {/* Truck Details - Right side */}
            <div className="flex-grow flex flex-col justify-between p-3 sm:p-4 min-w-0">
                <div className="space-y-2">
                    <div className="flex items-start justify-between gap-1 overflow-visible">
                        <h3 className="font-bold text-[#746D38] text-[14px] sm:text-[16px] tracking-tight leading-none">{truck.name}</h3>
                        <div className="bg-[#746D38] text-white text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-full shadow-sm whitespace-nowrap self-start mt-[-2px]">
                            {truck.price} $
                        </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                        <div className="flex items-start gap-1 text-[10px] sm:text-[11px] leading-tight flex-wrap">
                            <span className="font-bold text-[#111827]">Transporteur : </span>
                            <span className="text-gray-500 break-words">{truck.transporteur}</span>
                        </div>
                        <div className="flex items-start gap-1 text-[10px] sm:text-[11px] leading-tight flex-wrap">
                            <span className="font-bold text-[#111827]">Energie : </span>
                            <span className="text-gray-500 break-words">{getEnergyLabel(truck.energie)}</span>
                        </div>
                        <div className="flex items-start gap-1 text-[10px] sm:text-[11px] leading-tight flex-wrap">
                            <span className="font-bold text-[#111827]">frais de maintenance : </span>
                            <span className="text-gray-500 break-words">{truck.maintenance}</span>
                        </div>
                    </div>

                    {/* Quantity Badge (Only for Owned Trucks) */}
                    {mode === 'dispo' && truck.quantity && (
                        <div className="bg-[#F3F0DF] text-[#746D38] text-[9px] sm:text-[10px] font-bold px-3 py-1.5 rounded-md inline-flex items-center gap-1.5 border border-[#746D38]/20 w-fit mt-1">
                            <FiTruck className="w-3 h-3 shrink-0" />
                            <span className="truncate">Qté possédée : {truck.quantity}</span>
                        </div>
                    )}

                    {/* Capacity Progress Bar */}
                    <div className="space-y-1 pt-1.5 mt-auto">
                        <div className="flex justify-between items-end">
                            <span className="text-[10px] font-bold text-[#111827]">Capacité</span>
                            <span className="text-[11px] font-medium text-gray-500">{truck.capacite || '50%'}</span>
                        </div>
                        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#746D38] rounded-full transition-all duration-1000 ease-out"
                                style={{ width: truck.capacite || '50%' }}
                            />
                        </div>
                    </div>
                </div>

                {/* Purchase Controls (Only in Achat Mode) */}
                {mode === 'achat' && (
                    <div className="space-y-1.5 pt-2 mt-auto">
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] sm:text-[11px] font-extrabold text-[#111827]">Quantités à acheter</span>
                            <FiInfo className="text-[#746D38] w-3 h-3" />
                        </div>

                        <div className="relative">
                            <input
                                type="number"
                                value={quantity}
                                readOnly
                                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 sm:py-2.5 text-[11px] sm:text-[12px] font-medium text-gray-700 outline-none shadow-sm"
                            />
                            <div className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 flex items-center gap-[-6px]">
                                <button
                                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                                    className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-[#746D38]/10 transition-all active:scale-95"
                                >
                                    <img src={minIcon} alt="Minus" className="w-4 h-4 object-contain" />
                                </button>
                                <button
                                    onClick={() => setQuantity(prev => prev + 1)}
                                    className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-[#746D38]/10 transition-all active:scale-95"
                                >
                                    <img src={addIcon} alt="Plus" className="w-4 h-4 rotate-180 object-contain" />
                                </button>
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 sm:gap-3 pt-2">
                            {isBuying ? (
                                <>
                                    <button
                                        onClick={() => setIsBuying(false)}
                                        disabled={loading}
                                        className="px-5 py-1.5 sm:py-2 bg-white border border-[#746D38] text-[#746D38] rounded-xl text-[10px] sm:text-[11px] font-bold hover:bg-gray-50 transition-colors disabled:opacity-50 min-w-[90px]"
                                    >
                                        Annuler
                                    </button>
                                    <button
                                        onClick={handleConfirmer}
                                        disabled={loading}
                                        className="px-5 py-1.5 sm:py-2 bg-[#C2BA6B] text-black rounded-xl text-[10px] sm:text-[11px] font-bold shadow-sm hover:brightness-105 transition-all disabled:opacity-50 min-w-[90px]"
                                    >
                                        {loading ? '...' : 'Confirmer'}
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setIsBuying(true)}
                                    className="px-5 py-1.5 sm:py-2 w-full bg-[#746D38] text-white rounded-xl text-[10px] sm:text-[11px] font-bold hover:bg-[#635c2b] shadow-sm transition-all"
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

    const itemsPerPage = 4; // 2x2 grid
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
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_max-content] gap-6 lg:gap-8 items-start animate-fadeIn text-[#111827] w-full max-w-full">
                <div className="space-y-8 min-w-0">
                    <div className="space-y-4">
                        <h3 className="font-bold text-[#111827] text-2xl tracking-tight">Modes de livraisons</h3>
                        <div className="flex bg-white p-1 sm:p-1.5 rounded-xl sm:rounded-2xl w-fit shadow-sm border border-gray-100">
                            {[
                                { id: 'own', label: "Camions propres à l'entreprise" },
                                { id: 'contract', label: "Contrat avec les transporteurs" },
                                { id: 'part', label: "Partenariat avec un concurrent" }
                            ].map(mode => (
                                <button
                                    key={mode.id}
                                    onClick={() => setDeliveryMode(mode.id)}
                                    className={`px-3 py-2 sm:px-4 sm:py-2.5 lg:px-1.5 lg:py-1.5 lg:text-[8px] xl:px-3 xl:py-2 xl:text-[10px] 2xl:px-6 2xl:py-3 rounded-lg sm:rounded-xl text-[9px] sm:text-[10px] 2xl:text-[12px] font-bold transition-all whitespace-nowrap ${deliveryMode === mode.id
                                        ? 'bg-[#C2BA6B] text-[#434026]'
                                        : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    {mode.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2.5">
                        <label className="flex items-center gap-1.5 text-[14px] font-bold text-[#111827] tracking-tight">
                            Zone ciblée <FiInfo className="text-[#746D38] w-3.5 h-3.5" />
                        </label>
                        <div className="relative max-w-md">
                            <select
                                value={zone}
                                onChange={(e) => setZone(e.target.value)}
                                className="w-full bg-white/80 border border-gray-200 rounded-2xl px-5 py-3.5 text-sm font-medium text-gray-400 outline-none appearance-none focus:border-[#746D38] focus:ring-1 focus:ring-[#746D38]/20 transition-all shadow-sm"
                            >
                                <option className="text-gray-900">Zone Nord</option>
                                <option className="text-gray-900">Zone Sud</option>
                                <option className="text-gray-900">Zone Centre</option>
                            </select>
                            <FiChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-5 h-5" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="flex items-center gap-1.5 text-[15px] sm:text-[18px] font-extrabold text-[#111827] tracking-tight">
                            Liste des camions disponibles ({totalItems}) <FiInfo className="text-[#746D38] w-4 h-4" />
                        </label>

                        <div className="bg-white rounded-3xl p-2.5 sm:p-4 shadow-sm border border-gray-100 flex flex-col space-y-4 sm:space-y-6 w-full">
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-2.5 xl:gap-4 w-full">
                                {filteredCamions.length === 0 ? (
                                    <p className="col-span-full py-10 text-center text-gray-400 font-bold italic border border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
                                        Aucun camion disponible. 🚚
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
                                                className={`bg-white rounded-[18px] flex overflow-hidden border transition-all cursor-pointer relative group ${isSelectedObject ? 'border-[#746D38] shadow-sm' : 'border-gray-100 hover:border-gray-200'}`}
                                            >
                                                <div className="w-[65px] sm:w-[75px] xl:w-[90px] shrink-0 bg-gray-50 flex items-center justify-center p-1.5">
                                                    <img
                                                        src={camionImage}
                                                        alt="Truck"
                                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                                    />
                                                </div>
                                                <div className="flex-grow p-2 sm:p-2.5 xl:p-3 space-y-1.5 min-w-0">
                                                    <div className="flex justify-between items-start">
                                                        <h4 className="text-[12px] sm:text-[13px] font-bold text-[#111827] tracking-tight whitespace-nowrap">{truck.name}</h4>
                                                        <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-[6px] border-2 transition-all shrink-0 flex items-center justify-center ${isSelectedObject ? 'bg-white border-[#746D38]' : 'border-gray-300'}`}>
                                                            {isSelectedObject && <div className="w-2.5 h-2.5 bg-[#746D38] rounded-[2px]" />}
                                                        </div>
                                                    </div>

                                                    <div className="space-y-0.5">
                                                        <div className="flex gap-1 text-[8px] sm:text-[8.5px] 2xl:text-[9.5px] leading-tight items-center whitespace-nowrap">
                                                            <span className="font-bold text-gray-900">Transporteur :</span>
                                                            <span className="text-gray-500">{truck.transporteur}</span>
                                                        </div>
                                                        <div className="flex gap-1 text-[8px] sm:text-[8.5px] 2xl:text-[9.5px] leading-tight items-center whitespace-nowrap">
                                                            <span className="font-bold text-gray-900">Energie :</span>
                                                            <span className="text-gray-500">{getEnergyLabel(truck.energie)}</span>
                                                        </div>
                                                        <div className="flex gap-1 text-[8px] sm:text-[8.5px] 2xl:text-[9.5px] leading-tight items-center whitespace-nowrap">
                                                            <span className="font-bold text-gray-900">frais de maintenance :</span>
                                                            <span className="text-gray-500">{truck.maintenance}</span>
                                                        </div>
                                                        <div className="flex justify-between items-center pt-0.5">
                                                            <span className="font-bold text-[10px] text-gray-900 text-left whitespace-nowrap">Quantité :</span>
                                                            {isSelectedObject && truck.quantity > 1 ? (
                                                                <div className="flex items-center gap-[-6px] bg-[#F3F0DF]/50 rounded-xl px-1 py-0.5 shrink-0 ml-1">
                                                                    <button
                                                                        onClick={(e) => { e.stopPropagation(); updateTruckQuantity(truck._safeId, -1, truck.quantity); }}
                                                                        className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-[#746D38]/10 transition-all active:scale-95"
                                                                    >
                                                                        <img src={minIcon} alt="Minus" className="w-3.5 h-3.5 object-contain" />
                                                                    </button>
                                                                    <span className="text-[10px] font-black text-[#434026] min-w-[14px] text-center">
                                                                        {selectedObject.quantity}
                                                                    </span>
                                                                    <button
                                                                        onClick={(e) => { e.stopPropagation(); updateTruckQuantity(truck._safeId, 1, truck.quantity); }}
                                                                        className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-[#746D38]/10 transition-all active:scale-95"
                                                                    >
                                                                        <img src={addIcon} alt="Plus" className="w-3.5 h-3.5 rotate-180 object-contain" />
                                                                    </button>
                                                                    <span className="ml-1 text-[9px] text-[#746D38]/60 font-medium whitespace-nowrap">/ {truck.quantity}</span>
                                                                </div>
                                                            ) : (
                                                                <span className="text-[10px] text-[#746D38] font-bold ml-1 whitespace-nowrap">
                                                                    {truck.quantity || 1} {truck.quantity > 1 ? 'dispo' : 'dispo'}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="space-y-1 pt-1">
                                                        <div className="flex justify-between text-[9px] font-bold">
                                                            <span className="text-gray-400 whitespace-nowrap">Capacité</span>
                                                            <span className="text-[#746D38] whitespace-nowrap">{truck.capacite}</span>
                                                        </div>
                                                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                                            <div
                                                                className="h-full bg-[#746D38] rounded-full transition-all duration-1000"
                                                                style={{ width: truck.capacite || '50%' }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                            <div className="flex justify-end gap-2.5 pt-2 border-t border-gray-100/50">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                                    disabled={currentPage === 0}
                                    className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${currentPage === 0 ? 'bg-gray-200 text-gray-400' : 'bg-[#D2C879] text-[#111827] hover:bg-[#C2B768] shadow-sm'}`}
                                >
                                    <FiChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(totalPages - 1, prev + 1))}
                                    disabled={currentPage === totalPages - 1}
                                    className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all ${currentPage === totalPages - 1 || totalPages <= 1 ? 'bg-gray-200 text-gray-400' : 'bg-[#D2C879] text-[#111827] hover:bg-[#C2B768] shadow-sm'}`}
                                >
                                    <FiChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8">
                        <div className="space-y-2">
                            <label className="text-[14px] font-bold text-[#111827] tracking-tight flex items-center gap-1.5">Nombre de camion</label>
                            <input
                                type="number"
                                value={nbCamion}
                                onChange={(e) => setNbCamion(parseInt(e.target.value) || 0)}
                                className="w-full bg-[#F3F0DF]/30 border border-[#746D38]/30 rounded-xl px-5 py-3 text-sm font-bold text-gray-700 outline-none focus:border-[#746D38] transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="flex items-center gap-1.5 text-[14px] font-bold text-[#111827] tracking-tight">
                                Capacité allouée <FiInfo className="text-[#746D38] w-3.5 h-3.5" />
                            </label>
                            <input
                                type="number"
                                value={capaciteAllouee}
                                onChange={(e) => setCapaciteAllouee(parseInt(e.target.value) || 0)}
                                className="w-full bg-[#F3F0DF]/30 border border-[#746D38]/30 rounded-xl px-5 py-3 text-sm font-bold text-gray-700 outline-none focus:border-[#746D38] transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-2.5">
                        <label className="flex items-center gap-1.5 text-[14px] font-bold text-[#111827] tracking-tight">
                            Les logiciels utilisés <FiInfo className="text-[#746D38] w-3.5 h-3.5" />
                        </label>
                        <div className="relative">
                            <select
                                value={logiciel}
                                onChange={(e) => setLogiciel(e.target.value)}
                                className="w-full bg-white/80 border border-gray-200 rounded-2xl px-5 py-3.5 text-sm font-medium text-gray-400 outline-none appearance-none focus:border-[#746D38] transition-all shadow-sm"
                            >
                                <option className="text-gray-900">Logiciels de planification des itinéraires</option>
                                <option className="text-gray-900">Logiciel d'optimisation de chargement des camions</option>
                                <option className="text-gray-900">Logiciel de gestion des entrepôts</option>
                                <option className="text-gray-900">Logiciel de gestion des stocks</option>
                            </select>
                            <FiChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-5 h-5" />
                        </div>
                    </div>

                    <div className="space-y-3.5">
                        <label className="flex items-center gap-1.5 text-[14px] font-bold text-[#111827] tracking-tight">
                            Énergie <FiInfo className="text-[#746D38] w-3.5 h-3.5" />
                        </label>
                        <div className="flex gap-6">
                            {[
                                { id: 'electrique', label: 'électricité' },
                                { id: 'hybride', label: 'Hybride' },
                                { id: 'carburant', label: 'Carburant' }
                            ].map(type => (
                                <label key={type.id} className="flex items-center gap-2 cursor-pointer group">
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
                                    <div className={`w-[18px] h-[18px] rounded-[5px] border-2 flex items-center justify-center transition-all ${energyType === type.id ? 'border-[#746D38] bg-white' : 'border-[#746D38] group-hover:border-[#746D38]/80'}`}>
                                        {energyType === type.id && <div className="w-2.5 h-2.5 rounded-[2px] bg-[#746D38]"></div>}
                                    </div>
                                    <span className="text-[13px] font-medium text-[#4B5563]">{type.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4">
                        <button
                            onClick={handleAnnuler}
                            disabled={loading}
                            className="flex-1 bg-white border border-[#746D38] text-[#746D38] py-3 rounded-xl text-[13px] font-medium hover:bg-gray-50 transition-all disabled:opacity-50"
                        >
                            Annuler
                        </button>
                        <button
                            onClick={handleConfirmer}
                            disabled={loading}
                            className="flex-1 bg-[#C2BA6B] text-[#111827] py-3 rounded-xl text-[13px] font-medium shadow-sm hover:brightness-105 transition-all disabled:opacity-50"
                        >
                            {loading ? 'Traitement...' : 'Confirmer'}
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-[2rem] p-6 lg:p-10 shadow-sm border border-gray-100/50 flex flex-col items-center h-fit">
                    <div className="w-full space-y-6 flex flex-col items-center">
                        <h2 className="font-bold text-[#111827] text-center text-[14px] sm:text-[15px] lg:text-[17px] whitespace-nowrap leading-tight tracking-tight w-full">
                            La quantité des produits disponibles pour la livraison
                        </h2>

                        <div className="w-full space-y-4">
                            <div className="bg-[#9A8E4F] rounded-xl flex items-center h-12 lg:h-14 px-6 lg:px-12 shadow-sm">
                                <span className="flex-1 text-white text-[14px] lg:text-[15px] font-medium text-center">Zone</span>
                                <span className="flex-1 text-white text-[14px] lg:text-[15px] font-medium text-center whitespace-nowrap">Quantité à livrer</span>
                            </div>

                            <div className="space-y-10 py-8 lg:py-12">
                                {[
                                    { zone: 'Nord', qty: '225' },
                                    { zone: 'Sud', qty: '225' },
                                    { zone: 'Centre', qty: '225' }
                                ].map((row, i) => (
                                    <div key={i} className="flex items-center px-6 lg:px-12">
                                        <span className="flex-1 text-base lg:text-lg font-medium text-gray-800 text-center">{row.zone}</span>
                                        <span className="flex-1 text-base lg:text-lg font-medium text-gray-800 text-center">{row.qty}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="w-full mt-auto pt-8 flex justify-center">
                        <img
                            src={livraisonIllustration}
                            alt="Logistique"
                            className="w-full max-w-[400px] object-contain"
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
        { id: 'dispo', label: 'Camions à disposition', icon: iconCam },
        { id: 'achat', label: 'Achat des camions', icon: iconAch },
        { id: 'livraison', label: 'Livraison des produits', icon: iconLiv },
    ];

    return (
        <div className="w-full space-y-0 animate-fadeIn">
            {/* Tab Navigation */}
            <div className="flex flex-nowrap items-end gap-1 overflow-x-auto no-scrollbar pb-0">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-3 px-6 py-4 rounded-t-xl transition-all duration-300 font-bold text-sm tracking-tight border-b-0 whitespace-nowrap min-w-fit ${activeTab === tab.id
                            ? 'bg-[#f3f0df] text-[#746D38] translate-y-0 relative z-10'
                            : 'bg-gray-100 text-[#4b5563] hover:bg-gray-200 translate-y-1 opacity-80'
                            }`}
                    >
                        <img
                            src={tab.icon}
                            alt={tab.label}
                            className={`w-6 h-6 object-contain ${activeTab === tab.id ? '' : 'grayscale opacity-70'}`}
                        />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="bg-[#f3f0df] rounded-2xl rounded-tl-none p-4 sm:p-8 shadow-sm">
                {activeTab !== 'livraison' ? (
                    <>
                        <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-3 w-full sm:w-auto">
                                <h2 className="text-[16px] sm:text-[18px] font-bold text-[#111827] tracking-tight text-left w-full">
                                    {activeTab === 'dispo' ? 'Nombre de camions à disposition' : 'Liste des camions disponibles'}
                                </h2>
                            </div>
                            {activeTab === 'dispo' && (
                                <div className="bg-[#746D38] text-white px-6 py-2 rounded-[1.5rem] font-bold text-[18px] shadow-sm flex items-center justify-center min-w-[80px]">
                                    {achats.reduce((acc, curr) => acc + (curr.quantity || 1), 0)}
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
