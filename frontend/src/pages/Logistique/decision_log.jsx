import React, { useState, useEffect } from 'react';
import { FiChevronDown, FiLayout, FiClock, FiMapPin, FiMaximize2, FiMinimize2, FiLoader } from 'react-icons/fi';
import mapImage from '../../assets/images/map.png';
import decisionLogisImage from '../../assets/images/decision_logis.png';
import logistiqueInfraService from '../../api/logistiqueInfraService';
import icon_log from '../../assets/icons/icon_log.png';
import { toast } from 'react-toastify';

const DecisionCard = ({ title, hasSelect = true, hasTabs = true, icon: IconComponent, options = [] }) => {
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
                setSelection('Défaut');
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
        <div className="bg-[#dbe8f0] rounded-3xl p-6 sm:p-8 flex flex-col h-full shadow-lg border border-white/60 transition-all hover:shadow-xl relative overflow-hidden">
            {/* Title */}
            <h2 className="text-[20px] sm:text-[24px] font-bold text-gray-900 mb-6 leading-tight tracking-tight relative z-10">
                {title}
            </h2>

            {/* Range Tabs (Conditional) */}
            {hasTabs && (
                <div className="bg-white rounded-full p-1 mb-6 flex gap-1 shadow-sm relative z-10">
                    {ranges.map((range) => (
                        <button
                            key={range.id}
                            onClick={() => setActiveRange(range.id)}
                            className={`flex-1 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-[13px] font-bold transition-all duration-300 ${activeRange === range.id
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'text-[#8c96a1] hover:text-blue-600'
                                }`}
                        >
                            {range.label}
                        </button>
                    ))}
                </div>
            )}

            {/* Select (Conditional) */}
            {hasSelect && (
                <div className="relative mb-6 group z-10">
                    <select
                        value={selection}
                        onChange={(e) => setSelection(e.target.value)}
                        className="w-full bg-white border border-gray-100 rounded-xl px-4 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-gray-600 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-600/10 transition-all cursor-pointer shadow-sm"
                    >
                        {options.map((opt, idx) => (
                            <option key={idx} value={opt.name}>{opt.name}</option>
                        ))}
                    </select>
                    <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-600 pointer-events-none w-4 h-4 transition-transform" />
                </div>
            )}

            {/* Map Visualization Area */}
            <div
                className="relative flex-1 min-h-[180px] sm:min-h-[200px] mb-6 flex flex-col items-center justify-center z-10 cursor-pointer group"
                onClick={() => setIsMapView(!isMapView)}
            >
                {/* Images backgrounds */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <img
                        src={decisionLogisImage}
                        alt="Hex Grid"
                        className={`w-[90%] sm:w-[80%] h-auto object-contain transition-all duration-700 absolute ${isMapView ? 'opacity-0 scale-110' : 'opacity-40 scale-100'}`}
                    />
                    <img
                        src={mapImage}
                        alt="Geo Map"
                        className={`w-[90%] sm:w-[80%] h-auto object-contain transition-all duration-700 absolute ${isMapView ? 'opacity-80 scale-100' : 'opacity-0 scale-90'}`}
                    />
                </div>

                {/* Pin and Tooltip Group */}
                <div className="relative z-20 flex flex-col items-center mt-[-10px] transition-transform group-hover:scale-105 duration-300">
                    {/* The Pin (White dot with blue ring) */}
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg border-[5px] sm:border-[6px] border-blue-600 mb-[-4px]">
                        <div className="w-full h-full bg-white rounded-full" />
                    </div>

                    {/* Tooltip Bubble */}
                    <div className="bg-blue-600 text-white px-5 sm:px-6 py-2 rounded-xl shadow-2xl relative flex flex-col items-center">
                        {/* Upward pointing arrow */}
                        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-600 rotate-45" />

                        <div className="text-[9px] sm:text-[10px] font-bold text-blue-100 mb-0.5 whitespace-nowrap">Superficie Actuel</div>
                        <div className="text-[14px] sm:text-[16px] font-bold flex items-baseline gap-1">
                            {superficie} <span className="text-[11px] font-medium opacity-90">m²</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Area Selection Section */}
            <div className="space-y-4 mb-6 relative z-10">
                <div className="flex items-center justify-between">
                    <span className="text-[13px] sm:text-[14px] font-bold text-gray-900 tracking-tight">Superficie à allouer</span>
                    <div className="flex items-center gap-2">
                        <div className="bg-white rounded-xl px-4 py-2 flex items-center shadow-sm border border-gray-100">
                            <span className="text-[11px] sm:text-[12px] font-medium text-gray-400">Superficie <span className="font-bold text-blue-600 ml-1">m²</span></span>
                        </div>
                        <div className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 shadow-md border border-white/10 transition-colors">
                            <span className="text-[16px] font-bold leading-none">{superficie}</span>
                            <img src={icon_log} alt="Wallet" className="w-5 h-5 object-contain" />
                        </div>
                    </div>
                </div>

                {/* Slider */}
                <div className="relative h-8 flex items-center">
                    <div className="absolute h-1.5 w-full bg-white/70 shadow-inner rounded-full" />
                    <div className="absolute h-1.5 bg-blue-600 rounded-full transition-all duration-300" style={{ width: `${(superficie / 200) * 100}%` }} />
                    <input
                        type="range"
                        min="0"
                        max="200"
                        value={superficie}
                        onChange={(e) => setSuperficie(parseInt(e.target.value))}
                        className="absolute w-full h-8 opacity-0 cursor-pointer z-10"
                    />
                    <div
                        className="absolute w-5 h-5 bg-white border-[3px] border-blue-600 rounded-full shadow-lg pointer-events-none transition-all flex items-center justify-center"
                        style={{
                            left: `calc(${(superficie / 200) * 100}% - 10px)`,
                            marginLeft: superficie === 0 ? '10px' : superficie === 200 ? '-10px' : '0px'
                        }}
                    />
                </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex gap-4 mt-auto relative z-10">
                <button
                    onClick={handleAnnuler}
                    disabled={loading}
                    className="flex-1 bg-white text-blue-600 border border-blue-600 py-2.5 sm:py-3 rounded-xl font-bold text-[13px] hover:bg-blue-50 transition-all active:scale-95 shadow-sm"
                >
                    Annuler
                </button>
                <button
                    onClick={handleConfirmer}
                    disabled={loading}
                    className="flex-1 bg-blue-600 text-white py-2.5 sm:py-3 rounded-xl font-bold text-[13px] hover:bg-blue-700 transition-all shadow-md active:scale-95"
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
        <div className="w-full relative rounded-t-[3rem] overflow-hidden p-6 sm:p-10 lg:p-16 animate-fadeIn min-h-[800px]">
            {/* Blurred Warehouse Background Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center brightness-[0.7] transform scale-110"
                style={{
                    backgroundImage: `url(${decisionLogisImage})`,
                    filter: 'blur(15px) saturate(1.5)'
                }}
            />
            <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#b1cadd]/80 via-[#a0c0da]/80 to-[#cadbe9]/80 backdrop-blur-[2px]" />

            <div className="relative z-10 w-full max-w-[1300px] mx-auto">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-32 text-blue-600">
                        <FiLoader className="w-10 h-10 animate-spin mb-4" />
                        <p className="text-lg font-bold">Chargement des infrastructures...</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8 w-full">
                            <DecisionCard
                                title="Vos décisions : Gestion des entrepôts"
                                hasSelect={true}
                                hasTabs={true}
                                icon={FiLayout}
                                options={entrepotsOpts}
                            />
                            <DecisionCard
                                title="Vos décisions : Gestion des ateliers"
                                hasSelect={false}
                                hasTabs={true}
                                icon={FiClock}
                                options={ateliersOpts}
                            />
                        </div>

                        <div className="flex justify-center w-full">
                            <div className="w-full lg:w-[calc(50%-1rem)]">
                                <DecisionCard
                                    title="Vos décisions : Gestion des espaces administratifs"
                                    hasSelect={false}
                                    hasTabs={false}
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

