import React, { useState, useEffect } from 'react';
import { FiChevronDown, FiLayout, FiClock, FiMapPin, FiMaximize2, FiMinimize2, FiLoader } from 'react-icons/fi';
import mapImage from '../../assets/images/map.png';
import decisionLogisImage from '../../assets/images/decision_logis.png';
import logistiqueInfraService from '../../api/logistiqueInfraService';
import { toast } from 'react-toastify';

const DecisionCard = ({ title, hasSelect, icon: IconComponent, options = [] }) => {
    const [activeRange, setActiveRange] = useState('bas');
    const [superficie, setSuperficie] = useState(100);
    const [isMapView, setIsMapView] = useState(true);
    const [selection, setSelection] = useState('');
    const [loading, setLoading] = useState(false);

    const ranges = [
        { id: 'bas', label: 'Bas de gamme' },
        { id: 'moyen', label: 'Moyenne gamme' },
        { id: 'haut', label: 'Haut de gamme' }
    ];

    useEffect(() => {
        if (!selection) {
            if (hasSelect && options.length > 0) {
                setSelection(options[0].name);
            } else if (!hasSelect) {
                setSelection('Espace administratif');
            }
        }
    }, [options, hasSelect, selection]);

    const handleAnnuler = () => {
        setSuperficie(100);
        setActiveRange('bas');
        toast.info(`Saisie ${title} annulée`);
    };

    const handleConfirmer = async () => {
        try {
            setLoading(true);
            let category = '';
            if (title.toLowerCase().includes('entrepôts')) category = 'Entrepôts';
            else if (title.toLowerCase().includes('ateliers')) category = 'Ateliers';
            else category = 'Administratif';

            await logistiqueInfraService.addDecision({
                category,
                type: selection,
                range: activeRange,
                superficie
            });

            toast.success(`Décision ${category} enregistrée avec succès !`);
        } catch (error) {
            toast.error(error.error || 'Erreur lors de l\'enregistrement');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-[2rem] p-5 sm:p-10 flex flex-col h-full shadow-lg border border-gray-100 transition-all hover:shadow-xl">
            {/* Title */}
            <h2 className="text-lg sm:text-[24px] font-extrabold text-[#2d3436] mb-6 sm:mb-8 leading-tight tracking-tight">
                {title}
            </h2>

            {/* Range Tabs */}
            <div className="bg-gray-50 rounded-2xl p-1 mb-6 flex gap-1 border border-gray-100">
                {ranges.map((range) => (
                    <button
                        key={range.id}
                        onClick={() => setActiveRange(range.id)}
                        className={`flex-1 py-2.5 sm:py-3.5 rounded-xl text-[10px] sm:text-[12px] font-black uppercase tracking-wider transition-all duration-300 ${activeRange === range.id
                            ? 'bg-[#1e73be] text-white shadow-lg'
                            : 'text-[#a4b0be] hover:text-[#2d3436]'
                            }`}
                    >
                        {range.label}
                    </button>
                ))}
            </div>

            {/* Select (Conditional) */}
            {hasSelect && (
                <div className="relative mb-6 group">
                    <select
                        value={selection}
                        onChange={(e) => setSelection(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl sm:rounded-2xl px-5 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-bold text-[#2d3436] appearance-none focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all cursor-pointer shadow-sm"
                    >
                        {options.map((opt, idx) => (
                            <option key={idx} value={opt.name}>{opt.name}</option>
                        ))}
                    </select>
                    <FiChevronDown className="absolute right-5 sm:right-6 top-1/2 -translate-y-1/2 text-[#1e73be] pointer-events-none w-4 h-4 sm:w-5 h-5 group-hover:scale-110 transition-transform" />
                </div>
            )}

            {/* Map Visualization Area */}
            <div
                className="relative flex-1 min-h-[240px] sm:min-h-[320px] bg-transparent rounded-[2rem] sm:rounded-[3rem] mb-8 sm:mb-10 overflow-hidden flex items-center justify-center cursor-pointer group/map"
                onClick={() => setIsMapView(!isMapView)}
            >
                {/* Transitioning Backgrounds */}
                <img
                    src={decisionLogisImage}
                    alt="Hex Grid"
                    className={`absolute inset-0 w-full h-full object-contain transition-all duration-700 ${isMapView ? 'opacity-0 scale-110' : 'opacity-90 scale-100'}`}
                />
                <img
                    src={mapImage}
                    alt="Geo Map"
                    className={`absolute inset-0 w-full h-full object-contain transition-all duration-700 ${isMapView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                />

                {/* Info Tooltip Bubble */}
                <div className={`absolute z-30 transition-all duration-700 drop-shadow-2xl translate-y-0 opacity-100`}>
                    <div className="bg-[#1e73be] text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-2xl border-2 border-white/20 relative animate-fadeIn transition-transform hover:scale-105">
                        <div className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.1em] opacity-80 mb-0.5 whitespace-nowrap text-center">Superficie Actuel</div>
                        <div className="text-[13px] sm:text-[16px] font-black flex items-baseline justify-center gap-1">
                            {superficie} <span className="text-[10px] sm:text-[11px] font-bold">m²</span>
                        </div>
                        {/* Triangle Tail */}
                        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#1e73be] rotate-45 border-r-2 border-b-2 border-white/20" />
                    </div>
                </div>
            </div>

            {/* Area Selection Section */}
            <div className="space-y-4 mb-8 sm:mb-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-[14px] sm:text-[15px] font-black text-[#2d3436] tracking-tight">Superficie à allouer</span>
                    <div className="flex items-center gap-2">
                        <div className="bg-white rounded-xl px-4 sm:px-5 py-2 sm:py-3 flex items-center gap-2 shadow-sm border border-blue-50">
                            <span className="text-[10px] sm:text-[11px] font-black text-[#a4b0be] uppercase tracking-widest leading-none">Superficie</span>
                            <span className="text-[12px] sm:text-[13px] font-black text-[#1e73be] leading-none">m²</span>
                        </div>
                        <div className="bg-[#1e73be] text-white px-3 sm:pl-5 sm:pr-4 py-2 sm:py-3 rounded-xl flex items-center gap-2 sm:gap-3 shadow-lg border border-white/10 transition-transform active:scale-95">
                            <span className="text-xs sm:text-[16px] font-black leading-none">{superficie}</span>
                            <IconComponent className="w-3.5 h-3.5 sm:w-5 h-5 opacity-90" />
                        </div>
                    </div>
                </div>

                {/* Slider */}
                <div className="relative h-12 flex items-center px-1">
                    <div className="absolute h-2.5 w-full bg-gray-100 rounded-full" />
                    <div className="absolute h-2.5 bg-[#1e73be] rounded-full transition-all duration-300" style={{ width: `${(superficie / 200) * 100}%` }} />
                    <input
                        type="range"
                        min="0"
                        max="200"
                        value={superficie}
                        onChange={(e) => setSuperficie(parseInt(e.target.value))}
                        className="absolute w-full h-8 opacity-0 cursor-pointer z-10"
                    />
                    <div
                        className="absolute w-6 h-6 bg-white border-[4px] border-[#1e73be] rounded-full shadow-md pointer-events-none transition-all flex items-center justify-center"
                        style={{ left: `calc(${(superficie / 200) * 100}% - 12px)` }}
                    />
                </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-auto pt-2">
                <button
                    onClick={handleAnnuler}
                    disabled={loading}
                    className="w-full sm:flex-1 bg-white text-[#1e73be] border-2 border-transparent py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-[11px] sm:text-[13px] uppercase tracking-[0.2em] hover:bg-blue-50 transition-all active:scale-95 shadow-sm order-2 sm:order-1 disabled:opacity-50"
                >
                    Annuler
                </button>
                <button
                    onClick={handleConfirmer}
                    disabled={loading}
                    className="w-full sm:flex-[1.8] bg-[#1e73be] text-white py-3 sm:py-4 rounded-xl sm:rounded-2xl font-black text-[11px] sm:text-[13px] uppercase tracking-[0.2em] hover:bg-[#165a96] transition-all shadow-lg active:scale-95 border-2 border-white/10 order-1 sm:order-2 disabled:opacity-50"
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

const DecisionLog = () => {
    const [infraOptions, setInfraOptions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchCatalogue = async () => {
            try {
                const data = await logistiqueInfraService.getCatalogueInfrastructures();
                setInfraOptions(data);
            } catch (e) {
                console.error('Erreur', e);
                toast.error('Erreur lors du chargement des données Logistiques');
            } finally {
                setIsLoading(false);
            }
        };
        fetchCatalogue();
    }, []);

    const entrepotsOpts = infraOptions.filter(o => o.infraType === 'Entrepôts');
    const ateliersOpts = infraOptions.filter(o => o.infraType === 'Ateliers');

    return (
        <div className="w-full relative rounded-[2rem] sm:rounded-[4rem] overflow-hidden p-4 sm:p-14 lg:p-20 animate-fadeIn shadow-2xl border border-white/20 min-h-[600px]">
            {/* Blurred Warehouse Background Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center brightness-[0.7] transform scale-110"
                style={{
                    backgroundImage: `url(${decisionLogisImage})`,
                    filter: 'blur(20px) sm:blur(25px) saturate(2)'
                }}
            />
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-900/40 via-blue-800/20 to-black/30 backdrop-blur-[4px] sm:backdrop-blur-[6px]" />

            <div className="relative z-10 max-w-[1600px] mx-auto">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-32 text-white">
                        <FiLoader className="w-10 h-10 animate-spin mb-4" />
                        <p className="text-lg font-bold">Chargement des infrastructures...</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
                            <DecisionCard
                                title="Vos décisions : Gestion des entrepôts"
                                hasSelect={true}
                                icon={FiLayout}
                                options={entrepotsOpts}
                            />
                            <DecisionCard
                                title="Vos décisions : Gestion des ateliers"
                                hasSelect={true}
                                icon={FiClock}
                                options={ateliersOpts}
                            />
                        </div>

                        <div className="flex justify-center">
                            <div className="w-full lg:w-1/2 max-w-[750px]">
                                <DecisionCard
                                    title="Vos décisions : Gestion des espaces administratifs"
                                    hasSelect={false}
                                    icon={FiClock}
                                    options={[]}
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default DecisionLog;
