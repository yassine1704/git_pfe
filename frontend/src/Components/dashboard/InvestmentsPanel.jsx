import React, { useState, useEffect } from 'react';
import rhService from '../../api/rhService';
import NumericStepper from './NumericStepper';

const InvestmentsPanel = () => {
    const [expandedItem, setExpandedItem] = useState("Logiciels");
    const [loading, setLoading] = useState(true);

    // Plateforme e-learning states
    const [elearningFeatures, setElearningFeatures] = useState([]);
    const [elearningGarantie, setElearningGarantie] = useState([]);
    const [elearningSAV, setElearningSAV] = useState([]);
    const [elearningFournisseurs, setElearningFournisseurs] = useState([]);
    const [elearningAcquisition, setElearningAcquisition] = useState([]);

    // Logiciels states
    const [logicielsTab, setLogicielsTab] = useState("RH");
    const [logicielsFeatures, setLogicielsFeatures] = useState([]);
    const [logicielsGarantie, setLogicielsGarantie] = useState([]);
    const [logicielsSAV, setLogicielsSAV] = useState([]);
    const [logicielsFournisseurs, setLogicielsFournisseurs] = useState([]);
    const [logicielsAcquisition, setLogicielsAcquisition] = useState([]);

    // Paie states
    const [paieFeatures, setPaieFeatures] = useState([]);
    const [paieGarantie, setPaieGarantie] = useState([]);
    const [paieSAV, setPaieSAV] = useState([]);
    const [paieFournisseurs, setPaieFournisseurs] = useState([]);
    const [paieAcquisition, setPaieAcquisition] = useState([]);
    const [paieErrors, setPaieErrors] = useState({});

    // Competences states
    const [compFeatures, setCompFeatures] = useState([]);
    const [compGarantie, setCompGarantie] = useState([]);
    const [compSAV, setCompSAV] = useState([]);
    const [compFournisseurs, setCompFournisseurs] = useState([]);
    const [compAcquisition, setCompAcquisition] = useState([]);
    const [compErrors, setCompErrors] = useState({});

    // Investment values state
    const [logicielsInv, setLogicielsInv] = useState(1000);
    const [paieInv, setPaieInv] = useState(1000);
    const [compInv, setCompInv] = useState(1000);
    const [academyInv, setAcademyInv] = useState(1000);
    const [elearningInv, setElearningInv] = useState(1000);
    const [trophetInv, setTrophetInv] = useState(0);

    // Validation errors for Logiciels
    const [logicielsErrors, setLogicielsErrors] = useState({});

    // Validation errors for Plateforme e-learning
    const [elearningErrors, setElearningErrors] = useState({});

    // Previous (last confirmed) values
    const [previousLogicielsInv, setPreviousLogicielsInv] = useState(null);
    const [previousPaieInv, setPreviousPaieInv] = useState(null);
    const [previousCompInv, setPreviousCompInv] = useState(null);
    const [previousAcademyInv, setPreviousAcademyInv] = useState(null);
    const [previousElearningInv, setPreviousElearningInv] = useState(null);

    // Stats from backend
    const [logicielsStats, setLogicielsStats] = useState({ totalInvested: 10000, level: 2, progress: 20, nextLevelCost: 20000 });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await rhService.getInvestments();
                const investmentsData = response.data?.data || [];
                const logic = investmentsData.find(inv => inv.type === 'Logiciels');
                if (logic) {
                    setLogicielsInv(logic.amount);
                    setPreviousLogicielsInv(logic.amount);
                    setLogicielsStats(logic.stats);
                    // Choices (checkboxes/radio buttons) intentionally left empty on reload
                }
                const elearning = investmentsData.find(inv => inv.type === 'Plateforme e-learning');
                if (elearning) {
                    setElearningInv(elearning.amount);
                    setPreviousElearningInv(elearning.amount);
                }
                const paie = investmentsData.find(inv => inv.type === 'Logiciel de Paie');
                if (paie) {
                    setPaieInv(paie.amount);
                    setPreviousPaieInv(paie.amount);
                }
                const comp = investmentsData.find(inv => inv.type === 'Logiciel de Compétences');
                if (comp) {
                    setCompInv(comp.amount);
                    setPreviousCompInv(comp.amount);
                }
                const academy = investmentsData.find(inv => inv.type === 'Academy interne');
                if (academy) {
                    setAcademyInv(academy.amount);
                    setPreviousAcademyInv(academy.amount);
                }
            } catch (error) {
                console.error("Error fetching investments:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const resetLogiciels = () => {
        setLogicielsFeatures([]);
        setLogicielsGarantie([]);
        setLogicielsSAV([]);
        setLogicielsFournisseurs([]);
        setLogicielsAcquisition([]);
    };

    const handleConfirmLogiciels = async () => {
        // Validate all sections
        const errors = {};
        if (logicielsFournisseurs.length === 0) errors.fournisseurs = true;
        if (logicielsAcquisition.length === 0) errors.acquisition = true;
        if (logicielsFeatures.length === 0) errors.caracteristiques = true;
        if (logicielsGarantie.length === 0) errors.garantie = true;
        if (logicielsSAV.length === 0) errors.sav = true;

        if (Object.keys(errors).length > 0) {
            setLogicielsErrors(errors);
            return;
        }
        setLogicielsErrors({});

        try {
            await rhService.updateInvestment({
                quarter: 1,
                type: 'Logiciels',
                amount: logicielsInv,
                choices: {
                    fournisseurs: logicielsFournisseurs,
                    acquisition: logicielsAcquisition,
                    caracteristiques: logicielsFeatures,
                    garantie: logicielsGarantie,
                    sav: logicielsSAV
                }
            });
            resetLogiciels();
            setPreviousLogicielsInv(logicielsInv);
            alert('Logiciels confirmed and saved to backend!');
        } catch (error) {
            console.error("Error saving logiciels:", error);
        }
    };

    const resetPaie = () => {
        setPaieFeatures([]); setPaieGarantie([]); setPaieSAV([]); setPaieFournisseurs([]); setPaieAcquisition([]);
    };

    const handleConfirmPaie = async () => {
        const errors = {};
        if (paieFournisseurs.length === 0) errors.fournisseurs = true;
        if (paieAcquisition.length === 0) errors.acquisition = true;
        if (paieFeatures.length === 0) errors.caracteristiques = true;
        if (paieGarantie.length === 0) errors.garantie = true;
        if (paieSAV.length === 0) errors.sav = true;

        if (Object.keys(errors).length > 0) {
            setPaieErrors(errors);
            return;
        }
        setPaieErrors({});

        try {
            await rhService.updateInvestment({
                quarter: 1, type: 'Logiciel de Paie', amount: paieInv,
                choices: { fournisseurs: paieFournisseurs, acquisition: paieAcquisition, caracteristiques: paieFeatures, garantie: paieGarantie, sav: paieSAV }
            });
            resetPaie(); setPreviousPaieInv(paieInv);
            alert('Logiciel de Paie confirmé!');
        } catch (error) { console.error("Error saving Paie:", error); }
    };

    const resetComp = () => {
        setCompFeatures([]); setCompGarantie([]); setCompSAV([]); setCompFournisseurs([]); setCompAcquisition([]);
    };

    const handleConfirmComp = async () => {
        const errors = {};
        if (compFournisseurs.length === 0) errors.fournisseurs = true;
        if (compAcquisition.length === 0) errors.acquisition = true;
        if (compFeatures.length === 0) errors.caracteristiques = true;
        if (compGarantie.length === 0) errors.garantie = true;
        if (compSAV.length === 0) errors.sav = true;

        if (Object.keys(errors).length > 0) {
            setCompErrors(errors);
            return;
        }
        setCompErrors({});

        try {
            await rhService.updateInvestment({
                quarter: 1, type: 'Logiciel de Compétences', amount: compInv,
                choices: { fournisseurs: compFournisseurs, acquisition: compAcquisition, caracteristiques: compFeatures, garantie: compGarantie, sav: compSAV }
            });
            resetComp(); setPreviousCompInv(compInv);
            alert('Logiciel de Compétences confirmé!');
        } catch (error) { console.error("Error saving Compétences:", error); }
    };

    const toggleItem = (item) => {
        setExpandedItem(expandedItem === item ? null : item);
    };

    const handleConfirmAcademy = async () => {
        try {
            await rhService.updateInvestment({
                quarter: 1,
                type: 'Academy interne',
                amount: academyInv
            });
            alert('Academy interne confirmed!');
            setPreviousAcademyInv(academyInv);
        } catch (error) {
            console.error("Error saving academy:", error);
        }
    };

    const resetElearning = () => {
        setElearningFeatures([]);
        setElearningGarantie([]);
        setElearningSAV([]);
        setElearningFournisseurs([]);
        setElearningAcquisition([]);
    };

    const handleConfirmElearning = async () => {
        const errors = {};
        if (elearningFournisseurs.length === 0) errors.fournisseurs = true;
        if (elearningAcquisition.length === 0) errors.acquisition = true;
        if (elearningFeatures.length === 0) errors.caracteristiques = true;
        if (elearningGarantie.length === 0) errors.garantie = true;
        if (elearningSAV.length === 0) errors.sav = true;

        if (Object.keys(errors).length > 0) {
            setElearningErrors(errors);
            return;
        }
        setElearningErrors({});

        try {
            await rhService.updateInvestment({
                quarter: 1,
                type: 'Plateforme e-learning',
                amount: elearningInv,
                choices: {
                    fournisseurs: elearningFournisseurs,
                    acquisition: elearningAcquisition,
                    caracteristiques: elearningFeatures,
                    garantie: elearningGarantie,
                    sav: elearningSAV
                }
            });
            resetElearning();
            setPreviousElearningInv(elearningInv);
            alert('Plateforme e-learning confirmed!');
        } catch (error) {
            console.error("Error saving elearning:", error);
        }
    };

    const handleConfirmTrophy = async () => {
        try {
            await rhService.updateInvestment({
                quarter: 1,
                type: 'Trophée Employeur',
                amount: trophetInv
            });
            alert('Participation au trophée confirmed!');
        } catch (error) {
            console.error("Error saving trophy:", error);
        }
    };

    const toggleElearningFeature = (feature) => {
        setElearningFeatures(prev =>
            prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
        );
    };

    const toggleElearningGarantie = (item) => {
        setElearningGarantie(prev =>
            prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
        );
    };

    const toggleElearningSAV = (item) => {
        setElearningSAV(prev =>
            prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
        );
    };

    const toggleElearningFournisseur = (id) => {
        setElearningFournisseurs(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const toggleElearningAcquisition = (id) => {
        setElearningAcquisition(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const toggleLogicielsFeature = (feature) => {
        setLogicielsFeatures(prev =>
            prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
        );
    };

    const toggleLogicielsGarantie = (item) => {
        setLogicielsGarantie(prev =>
            prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
        );
    };

    const toggleLogicielsSAV = (item) => {
        setLogicielsSAV(prev =>
            prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
        );
    };

    const toggleLogicielsFournisseur = (id) => {
        setLogicielsFournisseurs(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const toggleLogicielsAcquisition = (id) => {
        setLogicielsAcquisition(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const togglePaieFeature = (f) => setPaieFeatures(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);
    const togglePaieGarantie = (f) => setPaieGarantie(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);
    const togglePaieSAV = (f) => setPaieSAV(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);
    const togglePaieFournisseur = (f) => setPaieFournisseurs(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);
    const togglePaieAcquisition = (f) => setPaieAcquisition(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);

    const toggleCompFeature = (f) => setCompFeatures(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);
    const toggleCompGarantie = (f) => setCompGarantie(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);
    const toggleCompSAV = (f) => setCompSAV(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);
    const toggleCompFournisseur = (f) => setCompFournisseurs(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);
    const toggleCompAcquisition = (f) => setCompAcquisition(p => p.includes(f) ? p.filter(i => i !== f) : [...p, f]);

    return (
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 w-full h-full flex flex-col justify-start items-start gap-4 overflow-hidden">
            <h3 className="w-full text-gray-900 text-base sm:text-lg lg:text-xl xl:text-2xl font-bold font-['Inter'] mb-2 whitespace-nowrap truncate">Investissements</h3>

            <div className="w-full flex flex-col justify-start items-start gap-4 overflow-hidden">
                <div className="w-full p-0.5 rounded-xl flex flex-col justify-start items-start gap-2">

                    {/* Logiciels Item */}
                    <div className="w-full px-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col justify-start items-start gap-2.5">
                        <div
                            className="w-full py-4 flex justify-between items-center cursor-pointer"
                            onClick={() => toggleItem("Logiciels")}
                        >
                            <div className="flex-1 flex flex-col justify-center items-start">
                                <div className="self-stretch justify-center text-zinc-900 text-lg font-bold font-['Inter'] leading-7">Logiciels</div>
                            </div>
                            <div className={`pl-3 flex justify-center items-center gap-2.5 transition-transform duration-300 ${expandedItem === "Logiciels" ? "-rotate-180" : ""}`}>
                                <div className="relative">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.07992 15.0498L10.5999 8.52981C11.3699 7.75981 12.6299 7.75981 13.3999 8.52981L19.9199 15.0498" stroke="#A1A1AA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {expandedItem === "Logiciels" && (
                            <div className="w-full flex flex-col gap-4 pb-4 animate-fadeIn">
                                {/* Tabs */}
                                <div className="self-stretch p-[5px] bg-white rounded-2xl flex flex-row items-center gap-2.5 w-full overflow-x-auto no-scrollbar">
                                    <div 
                                        className={`flex-1 px-3.5 py-2 rounded-2xl shadow-[0px_1.195px_2.39px_0px_rgba(0,0,0,0.05)] flex justify-center items-center cursor-pointer transition-all ${logicielsTab === 'RH' ? 'bg-[#167ABC]' : 'hover:bg-gray-50'}`}
                                        onClick={() => setLogicielsTab('RH')}
                                    >
                                        <div className={`text-center whitespace-nowrap text-[10px] sm:text-xs lg:text-sm xl:text-lg font-['Inter'] leading-7 ${logicielsTab === 'RH' ? 'text-white font-semibold' : 'text-gray-500 font-medium'}`}>RH</div>
                                    </div>
                                    <div 
                                        className={`flex-1 px-3.5 py-2 rounded-2xl shadow-[0px_1.195px_2.39px_0px_rgba(0,0,0,0.05)] flex justify-center items-center cursor-pointer transition-all ${logicielsTab === 'Paie' ? 'bg-[#167ABC]' : 'hover:bg-gray-50'}`}
                                        onClick={() => setLogicielsTab('Paie')}
                                    >
                                        <div className={`text-center whitespace-nowrap text-[10px] sm:text-xs lg:text-sm xl:text-lg font-['Inter'] leading-7 ${logicielsTab === 'Paie' ? 'text-white font-semibold' : 'text-gray-500 font-medium'}`}>Paie</div>
                                    </div>
                                    <div 
                                        className={`flex-1 px-3.5 py-2 rounded-2xl shadow-[0px_1.195px_2.39px_0px_rgba(0,0,0,0.05)] flex justify-center items-center cursor-pointer transition-all ${logicielsTab === 'Compétences' ? 'bg-[#167ABC]' : 'hover:bg-gray-50'}`}
                                        onClick={() => setLogicielsTab('Compétences')}
                                    >
                                        <div className={`text-center whitespace-nowrap text-[10px] sm:text-xs lg:text-sm xl:text-lg font-['Inter'] leading-7 ${logicielsTab === 'Compétences' ? 'text-white font-semibold' : 'text-gray-500 font-medium'}`}>Compétences</div>
                                    </div>
                                </div>

                                {logicielsTab === 'RH' && (
                                    <>
                                        {/* Stats Grid */}
                                <div className="w-full flex flex-col justify-start items-start rounded-xl overflow-hidden border border-zinc-200">
                                    <div className="w-full p-4 bg-[#126296] text-white text-lg font-bold font-['Inter'] leading-7">
                                        Récapitulatif des investissements
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center gap-2">
                                        <div className="text-zinc-700 text-base sm:text-lg font-semibold font-['Inter'] leading-7">Investissement du Trimestre:</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">1,000</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center gap-2">
                                        <div className="text-zinc-700 text-base sm:text-lg font-semibold font-['Inter'] leading-7">Investissement total</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">10000</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Niveau</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">2</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center gap-2">
                                        <div className="text-zinc-700 text-base sm:text-lg font-semibold font-['Inter'] leading-7">Progression niveau suivant</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">20%</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 flex justify-between items-center gap-2">
                                        <div className="text-zinc-700 text-base sm:text-lg font-semibold font-['Inter'] leading-7">Coût du passage niveau suivant</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">20000</div>
                                    </div>
                                </div>

                                {/* Form Sections */}
                                <div className="w-full p-5 bg-zinc-50 rounded-xl flex flex-col gap-5">

                                    {/* Choix fournisseurs */}
                                    <div className="flex flex-col gap-2">
                                        <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Choix fournisseurs</h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                            {['Internationaux', 'Nationaux', 'Locaux'].map((item) => (
                                                <label key={item} className="flex items-center gap-2 cursor-pointer" onClick={() => { toggleLogicielsFournisseur(item); setLogicielsErrors(p => ({ ...p, fournisseurs: false })); }}>
                                                    <div className="p-2 flex items-center">
                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                            {logicielsFournisseurs.includes(item) ? (
                                                                <>
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" stroke="#167ABC" strokeWidth="2" />
                                                                    <circle cx="8" cy="8" r="3" fill="#167ABC" />
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" fill="#F4F4F5" />
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" stroke={logicielsErrors.fournisseurs ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                                </>
                                                            )}
                                                        </svg>
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {logicielsErrors.fournisseurs && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                    {/* Mode d'acquisition */}
                                    <div className="flex flex-col gap-2">
                                        <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Mode d'acquisition</h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                            {['Location', 'Vente'].map((item) => (
                                                <label key={item} className="flex items-center gap-2 cursor-pointer" onClick={() => { toggleLogicielsAcquisition(item); setLogicielsErrors(p => ({ ...p, acquisition: false })); }}>
                                                    <div className="p-2 flex items-center">
                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                            {logicielsAcquisition.includes(item) ? (
                                                                <>
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" stroke="#167ABC" strokeWidth="2" />
                                                                    <circle cx="8" cy="8" r="3" fill="#167ABC" />
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" fill="#F4F4F5" />
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" stroke={logicielsErrors.acquisition ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                                </>
                                                            )}
                                                        </svg>
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {logicielsErrors.acquisition && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                    {/* Caractéristiques */}
                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between items-center cursor-pointer">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Caractéristiques</h4>
                                            <svg width="16" height="16" className="-rotate-90 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                        </div>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2 pl-1">
                                            {['Option standard', 'Option Premium', 'Option Entreprise', 'Option Cloud'].map((attr) => (
                                                <label key={attr} className="flex items-center cursor-pointer" onClick={() => { toggleLogicielsFeature(attr); setLogicielsErrors(p => ({ ...p, caracteristiques: false })); }}>
                                                    <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                        {logicielsFeatures.includes(attr) ? (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" />
                                                                <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                                            </svg>
                                                        ) : (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="9" y="9" width="18" height="18" rx="6.2" stroke={logicielsErrors.caracteristiques ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{attr}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {logicielsErrors.caracteristiques && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                    {/* Garantie */}
                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between items-center cursor-pointer">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Garantie</h4>
                                            <svg width="16" height="16" className="-rotate-90 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                        </div>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2 pl-1">
                                            {[
                                                { id: 'bug', label: 'Corrections de bugs majeurs' },
                                                { id: 'compat', label: 'Compatibilité avec certains systèmes' },
                                                { id: 'secu', label: 'Mises à jour de sécurité' }
                                            ].map((item) => (
                                                <label key={item.id} className="flex items-center cursor-pointer" onClick={() => { toggleLogicielsGarantie(item.id); setLogicielsErrors(p => ({ ...p, garantie: false })); }}>
                                                    <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                        {logicielsGarantie.includes(item.id) ? (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" />
                                                                <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                                            </svg>
                                                        ) : (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="9" y="9" width="18" height="18" rx="6.2" stroke={logicielsErrors.garantie ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {logicielsErrors.garantie && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                    {/* SAV */}
                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between items-center cursor-pointer">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">SAV</h4>
                                            <svg width="16" height="16" className="-rotate-90 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                        </div>
                                        <div className="flex flex-wrap gap-1 pl-1">
                                            {[
                                                { id: 'assist', label: 'Assistance technique' },
                                                { id: 'update', label: 'Mises à jour et évolutions du logiciel' },
                                                { id: 'form', label: 'Formation et documentation pour les utilisateurs' }
                                            ].map((item) => (
                                                <label key={item.id} className="flex items-center cursor-pointer" onClick={() => { toggleLogicielsSAV(item.id); setLogicielsErrors(p => ({ ...p, sav: false })); }}>
                                                    <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                        {logicielsSAV.includes(item.id) ? (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" />
                                                                <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                                            </svg>
                                                        ) : (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="9" y="9" width="18" height="18" rx="6.2" stroke={logicielsErrors.sav ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {logicielsErrors.sav && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                </div>

                                {/* Investment Input */}
                                <div className="w-full p-5 bg-blue-50 rounded-xl flex flex-col gap-3.5">
                                    <div className="flex items-center gap-1.5 pb-2">
                                        <h4 className="text-zinc-900 text-lg font-semibold font-['Inter'] leading-7">Votre Investissement</h4>
                                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="8.49935" cy="8.50033" r="7.08333" stroke="#167ABC" strokeWidth="1.5" />
                                            <path d="M8.5 12.042V7.79199" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
                                            <circle cx="8.5" cy="4.5" r="1" fill="#167ABC" />
                                        </svg>
                                    </div>
                                    <div className="w-full h-12 px-2.5 py-1.5 bg-white rounded-2xl outline outline-2 outline-zinc-200 flex items-center">
                                        <NumericStepper value={logicielsInv} onChange={setLogicielsInv} placeholder="Prix" />
                                    </div>
                                    <div className="text-zinc-500 text-base font-normal font-['Inter'] leading-6">
                                        {previousLogicielsInv !== null ? `Valeur précédente : ${previousLogicielsInv} BA` : 'Aucune valeur précédente'}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2.5 pt-2">
                                    <button
                                        className="flex-1 px-6 py-3.5 bg-white rounded-2xl outline outline-1 outline-[#167ABC] text-[#167ABC] text-base font-semibold font-['Inter'] hover:bg-blue-50 transition-colors"
                                        onClick={() => { resetLogiciels(); toggleItem("Logiciels"); }}
                                    >
                                        Annuler
                                    </button>
                                    <button
                                        className="flex-1 px-6 py-3.5 bg-[#167ABC] rounded-2xl text-white text-base font-semibold font-['Inter'] hover:bg-[#126296] transition-colors"
                                        onClick={handleConfirmLogiciels}
                                    >
                                        Confirmer
                                    </button>
                                </div>
                                </>
                            )}

                            {logicielsTab === 'Paie' && (
                                <div className="w-full flex flex-col gap-4 pb-4 animate-fadeIn">
                                    <div className="w-full p-5 bg-zinc-50 rounded-xl flex flex-col gap-5">
                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Choix fournisseurs</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2">
                                                {['Internationaux', 'Nationaux', 'Locaux'].map((item) => (
                                                    <label key={item} className="flex items-center gap-2 cursor-pointer" onClick={() => { togglePaieFournisseur(item); setPaieErrors(p => ({ ...p, fournisseurs: false })); }}>
                                                        <div className="p-2 flex items-center">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                                {paieFournisseurs.includes(item) ? (
                                                                    <><rect x="1" y="1" width="14" height="14" rx="7" stroke="#167ABC" strokeWidth="2" /><circle cx="8" cy="8" r="3" fill="#167ABC" /></>
                                                                ) : (
                                                                    <><rect x="1" y="1" width="14" height="14" rx="7" fill="#F4F4F5" /><rect x="1" y="1" width="14" height="14" rx="7" stroke={paieErrors.fournisseurs ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></>
                                                                )}
                                                            </svg>
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {paieErrors.fournisseurs && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Mode d'acquisition</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2">
                                                {['Location', 'Vente'].map((item) => (
                                                    <label key={item} className="flex items-center gap-2 cursor-pointer" onClick={() => { togglePaieAcquisition(item); setPaieErrors(p => ({ ...p, acquisition: false })); }}>
                                                        <div className="p-2 flex items-center">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                                {paieAcquisition.includes(item) ? (
                                                                    <><rect x="1" y="1" width="14" height="14" rx="7" stroke="#167ABC" strokeWidth="2" /><circle cx="8" cy="8" r="3" fill="#167ABC" /></>
                                                                ) : (
                                                                    <><rect x="1" y="1" width="14" height="14" rx="7" fill="#F4F4F5" /><rect x="1" y="1" width="14" height="14" rx="7" stroke={paieErrors.acquisition ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></>
                                                                )}
                                                            </svg>
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {paieErrors.acquisition && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Caractéristiques</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2 pl-1">
                                                {['Fiches automatisées', 'Gestion des congés', 'Intégration bancaire', 'Déclarations CNSS'].map((attr) => (
                                                    <label key={attr} className="flex items-center cursor-pointer" onClick={() => { togglePaieFeature(attr); setPaieErrors(p => ({ ...p, caracteristiques: false })); }}>
                                                        <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                            {paieFeatures.includes(attr) ? (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" /><path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                                                            ) : (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="9" y="9" width="18" height="18" rx="6.2" stroke={paieErrors.caracteristiques ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></svg>
                                                            )}
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{attr}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {paieErrors.caracteristiques && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Garantie</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2 pl-1">
                                                {[
                                                    { id: 'legales', label: 'Mises à jour légales automatiques' },
                                                    { id: 'continuite', label: 'Continuité de service garantie' },
                                                    { id: 'donnees', label: 'Protection des données salariales' }
                                                ].map((item) => (
                                                    <label key={item.id} className="flex items-center cursor-pointer" onClick={() => { togglePaieGarantie(item.id); setPaieErrors(p => ({ ...p, garantie: false })); }}>
                                                        <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                            {paieGarantie.includes(item.id) ? (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" /><path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                                                            ) : (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="9" y="9" width="18" height="18" rx="6.2" stroke={paieErrors.garantie ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></svg>
                                                            )}
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item.label}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {paieErrors.garantie && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">SAV</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2 pl-1">
                                                {[
                                                    { id: 'juridique', label: 'Assistance juridique' },
                                                    { id: 'tech', label: 'Support technique prioritaire' },
                                                    { id: 'formcompt', label: 'Formation comptable' }
                                                ].map((item) => (
                                                    <label key={item.id} className="flex items-center cursor-pointer" onClick={() => { togglePaieSAV(item.id); setPaieErrors(p => ({ ...p, sav: false })); }}>
                                                        <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                            {paieSAV.includes(item.id) ? (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" /><path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                                                            ) : (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="9" y="9" width="18" height="18" rx="6.2" stroke={paieErrors.sav ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></svg>
                                                            )}
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item.label}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {paieErrors.sav && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>
                                    </div>

                                    <div className="w-full p-5 bg-blue-50 rounded-xl flex flex-col gap-3.5">
                                        <div className="flex items-center gap-1.5 pb-2">
                                            <h4 className="text-zinc-900 text-lg font-semibold font-['Inter'] leading-7">Investissement Logiciel de Paie</h4>
                                        </div>
                                        <div className="w-full h-12 px-2.5 py-1.5 bg-white rounded-2xl outline outline-2 outline-zinc-200 flex items-center">
                                            <NumericStepper value={paieInv} onChange={setPaieInv} placeholder="Prix" />
                                        </div>
                                        <div className="text-zinc-500 text-base font-normal font-['Inter'] leading-6">
                                            {previousPaieInv !== null ? `Valeur précédente : ${previousPaieInv} BA` : 'Aucune valeur précédente'}
                                        </div>
                                    </div>

                                    <div className="flex gap-2.5 pt-2">
                                        <button className="flex-1 px-6 py-3.5 bg-white rounded-2xl outline outline-1 outline-[#167ABC] text-[#167ABC] text-base font-semibold hover:bg-blue-50 transition-colors" onClick={() => { resetPaie(); toggleItem("Logiciels"); }}>Annuler</button>
                                        <button className="flex-1 px-6 py-3.5 bg-[#167ABC] rounded-2xl text-white text-base font-semibold hover:bg-[#126296] transition-colors" onClick={handleConfirmPaie}>Confirmer</button>
                                    </div>
                                </div>
                            )}

                            {logicielsTab === 'Compétences' && (
                                <div className="w-full flex flex-col gap-4 pb-4 animate-fadeIn">
                                    <div className="w-full p-5 bg-zinc-50 rounded-xl flex flex-col gap-5">
                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Choix fournisseurs</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2">
                                                {['Internationaux', 'Nationaux', 'Locaux'].map((item) => (
                                                    <label key={item} className="flex items-center gap-2 cursor-pointer" onClick={() => { toggleCompFournisseur(item); setCompErrors(p => ({ ...p, fournisseurs: false })); }}>
                                                        <div className="p-2 flex items-center">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                                {compFournisseurs.includes(item) ? (
                                                                    <><rect x="1" y="1" width="14" height="14" rx="7" stroke="#167ABC" strokeWidth="2" /><circle cx="8" cy="8" r="3" fill="#167ABC" /></>
                                                                ) : (
                                                                    <><rect x="1" y="1" width="14" height="14" rx="7" fill="#F4F4F5" /><rect x="1" y="1" width="14" height="14" rx="7" stroke={compErrors.fournisseurs ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></>
                                                                )}
                                                            </svg>
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {compErrors.fournisseurs && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Mode d'acquisition</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2">
                                                {['Location', 'Vente'].map((item) => (
                                                    <label key={item} className="flex items-center gap-2 cursor-pointer" onClick={() => { toggleCompAcquisition(item); setCompErrors(p => ({ ...p, acquisition: false })); }}>
                                                        <div className="p-2 flex items-center">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                                {compAcquisition.includes(item) ? (
                                                                    <><rect x="1" y="1" width="14" height="14" rx="7" stroke="#167ABC" strokeWidth="2" /><circle cx="8" cy="8" r="3" fill="#167ABC" /></>
                                                                ) : (
                                                                    <><rect x="1" y="1" width="14" height="14" rx="7" fill="#F4F4F5" /><rect x="1" y="1" width="14" height="14" rx="7" stroke={compErrors.acquisition ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></>
                                                                )}
                                                            </svg>
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {compErrors.acquisition && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Caractéristiques</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2 pl-1">
                                                {['Évaluation 360°', 'Cartographie des talents', 'Suivi des formations', 'Plans de carrière'].map((attr) => (
                                                    <label key={attr} className="flex items-center cursor-pointer" onClick={() => { toggleCompFeature(attr); setCompErrors(p => ({ ...p, caracteristiques: false })); }}>
                                                        <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                            {compFeatures.includes(attr) ? (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" /><path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                                                            ) : (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="9" y="9" width="18" height="18" rx="6.2" stroke={compErrors.caracteristiques ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></svg>
                                                            )}
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{attr}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {compErrors.caracteristiques && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Garantie</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2 pl-1">
                                                {[
                                                    { id: 'cloud', label: 'Sauvegarde Cloud sécurisée' },
                                                    { id: 'rgpd', label: 'Conformité RGPD stricte' },
                                                    { id: 'maj', label: 'Mises à jour système incluses' }
                                                ].map((item) => (
                                                    <label key={item.id} className="flex items-center cursor-pointer" onClick={() => { toggleCompGarantie(item.id); setCompErrors(p => ({ ...p, garantie: false })); }}>
                                                        <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                            {compGarantie.includes(item.id) ? (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" /><path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                                                            ) : (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="9" y="9" width="18" height="18" rx="6.2" stroke={compErrors.garantie ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></svg>
                                                            )}
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item.label}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {compErrors.garantie && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">SAV</h4>
                                            <div className="flex flex-wrap gap-x-4 gap-y-2 pl-1">
                                                {[
                                                    { id: 'assistrh', label: 'Assistance RH dédiée' },
                                                    { id: 'webi', label: 'Webinaires d\'utilisation' },
                                                    { id: 'support', label: 'Support technique réactif' }
                                                ].map((item) => (
                                                    <label key={item.id} className="flex items-center cursor-pointer" onClick={() => { toggleCompSAV(item.id); setCompErrors(p => ({ ...p, sav: false })); }}>
                                                        <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                            {compSAV.includes(item.id) ? (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" /><path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
                                                            ) : (
                                                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none"><rect x="9" y="9" width="18" height="18" rx="6.2" stroke={compErrors.sav ? '#EF4444' : '#D4D4D8'} strokeWidth="2" /></svg>
                                                            )}
                                                        </div>
                                                        <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item.label}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {compErrors.sav && <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>}
                                        </div>
                                    </div>

                                    <div className="w-full p-5 bg-blue-50 rounded-xl flex flex-col gap-3.5">
                                        <div className="flex items-center gap-1.5 pb-2">
                                            <h4 className="text-zinc-900 text-lg font-semibold font-['Inter'] leading-7">Investissement Logiciel Compétences</h4>
                                        </div>
                                        <div className="w-full h-12 px-2.5 py-1.5 bg-white rounded-2xl outline outline-2 outline-zinc-200 flex items-center">
                                            <NumericStepper value={compInv} onChange={setCompInv} placeholder="Prix" />
                                        </div>
                                        <div className="text-zinc-500 text-base font-normal font-['Inter'] leading-6">
                                            {previousCompInv !== null ? `Valeur précédente : ${previousCompInv} BA` : 'Aucune valeur précédente'}
                                        </div>
                                    </div>

                                    <div className="flex gap-2.5 pt-2">
                                        <button className="flex-1 px-6 py-3.5 bg-white rounded-2xl outline outline-1 outline-[#167ABC] text-[#167ABC] text-base font-semibold hover:bg-blue-50 transition-colors" onClick={() => { resetComp(); toggleItem("Logiciels"); }}>Annuler</button>
                                        <button className="flex-1 px-6 py-3.5 bg-[#167ABC] rounded-2xl text-white text-base font-semibold hover:bg-[#126296] transition-colors" onClick={handleConfirmComp}>Confirmer</button>
                                    </div>
                                </div>
                            )}
                            </div>
                        )}
                    </div>


                    {/* Academy interne Item */}
                    <div className="w-full px-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col justify-start items-start gap-2.5">
                        <div
                            className="w-full py-4 flex justify-between items-center cursor-pointer"
                            onClick={() => toggleItem("Academy interne")}
                        >
                            <div className="flex-1 flex flex-col justify-center items-start">
                                <div className="self-stretch justify-center text-zinc-900 text-lg font-bold font-['Inter'] leading-7">Academy interne</div>
                            </div>
                            <div className={`pl-3 flex justify-center items-center gap-2.5 transition-transform duration-300 ${expandedItem === "Academy interne" ? "-rotate-180" : ""}`}>
                                <div className="relative">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.07992 15.0498L10.5999 8.52981C11.3699 7.75981 12.6299 7.75981 13.3999 8.52981L19.9199 15.0498" stroke="#A1A1AA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {expandedItem === "Academy interne" && (
                            <div className="w-full flex flex-col gap-4 pb-4 animate-fadeIn">
                                {/* Stats Grid */}
                                <div className="w-full flex flex-col justify-start items-start rounded-xl overflow-hidden border border-zinc-200">
                                    <div className="w-full p-4 bg-[#126296] text-white text-lg font-bold font-['Inter'] leading-7">
                                        Récapitulatif - Academy interne
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Investissement du Trimestre:</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">1,000</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Investissement total</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">10000</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Niveau</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading- 7">2</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Progression niveau suivant</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">20%</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Coût du passage niveau suivant</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">20000</div>
                                    </div>
                                </div>

                                {/* Investment Input */}
                                <div className="w-full p-5 bg-blue-50 rounded-xl flex flex-col gap-3.5">
                                    <div className="flex items-center gap-1.5 pb-2">
                                        <h4 className="text-zinc-900 text-lg font-semibold font-['Inter'] leading-7">Votre Investissement</h4>
                                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="8.49935" cy="8.50033" r="7.08333" stroke="#167ABC" strokeWidth="1.5" />
                                            <path d="M8.5 12.042V7.79199" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
                                            <circle cx="8.5" cy="4.5" r="1" fill="#167ABC" />
                                        </svg>
                                    </div>
                                    <div className="w-full h-12 px-2.5 py-1.5 bg-white rounded-2xl outline outline-2 outline-zinc-200 flex items-center">
                                        <NumericStepper value={academyInv} onChange={setAcademyInv} placeholder="Prix" />
                                    </div>
                                    <div className="text-zinc-500 text-base font-normal font-['Inter'] leading-6">
                                        {previousAcademyInv !== null ? `Valeur précédente : ${previousAcademyInv} BA` : 'Aucune valeur précédente'}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2.5 pt-2">
                                    <button
                                        className="flex-1 px-6 py-3.5 bg-white rounded-2xl outline outline-1 outline-[#167ABC] text-[#167ABC] text-base font-semibold font-['Inter'] hover:bg-blue-50 transition-colors"
                                        onClick={() => toggleItem("Academy interne")}
                                    >
                                        Annuler
                                    </button>
                                    <button
                                        className="flex-1 px-6 py-3.5 bg-[#167ABC] rounded-2xl text-white text-base font-semibold font-['Inter'] hover:bg-[#126296] transition-colors"
                                        onClick={handleConfirmAcademy}
                                    >
                                        Confirmer
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>


                    {/* Plateforme e-learning Item */}
                    <div className="w-full px-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col justify-start items-start gap-2.5">
                        <div
                            className="w-full py-4 flex justify-between items-center cursor-pointer"
                            onClick={() => toggleItem("Plateforme e-learning")}
                        >
                            <div className="flex-1 flex flex-col justify-center items-start">
                                <div className="self-stretch justify-center text-zinc-900 text-lg font-bold font-['Inter'] leading-7">Plateforme e-learning</div>
                            </div>
                            <div className={`pl-3 flex justify-center items-center gap-2.5 transition-transform duration-300 ${expandedItem === "Plateforme e-learning" ? "-rotate-180" : ""}`}>
                                <div className="relative">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.07992 15.0498L10.5999 8.52981C11.3699 7.75981 12.6299 7.75981 13.3999 8.52981L19.9199 15.0498" stroke="#A1A1AA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {expandedItem === "Plateforme e-learning" && (
                            <div className="w-full flex flex-col gap-4 pb-4 animate-fadeIn">
                                {/* Stats Grid */}
                                <div className="w-full flex flex-col justify-start items-start rounded-xl overflow-hidden border border-zinc-200">
                                    <div className="w-full p-4 bg-[#126296] text-white text-lg font-bold font-['Inter'] leading-7">
                                        Récapitulatif - Plateforme e-learning
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Investissement du Trimestre:</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">1,000</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Investissement total</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">10000</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Niveau</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">2</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 border-b border-white flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Progression niveau suivant</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">20%</div>
                                    </div>
                                    <div className="w-full p-4 bg-blue-50 flex justify-between items-center">
                                        <div className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Coût du passage niveau suivant</div>
                                        <div className="text-[#167ABC] text-xl font-semibold font-['Inter'] leading-7">20000</div>
                                    </div>
                                </div>

                                {/* Form Sections */}
                                <div className="w-full p-5 bg-zinc-50 rounded-xl flex flex-col gap-5">
                                    {/* Choix fournisseurs */}
                                    <div className="flex flex-col gap-2">
                                        <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Choix fournisseurs</h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                            {['Internationaux', 'Nationaux', 'Locaux'].map((item) => (
                                                <label key={item} className="flex items-center gap-2 cursor-pointer" onClick={() => { toggleElearningFournisseur(item); setElearningErrors(p => ({ ...p, fournisseurs: false })); }}>
                                                    <div className="p-2 flex items-center">
                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                            {elearningFournisseurs.includes(item) ? (
                                                                <>
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" stroke="#167ABC" strokeWidth="2" />
                                                                    <circle cx="8" cy="8" r="3" fill="#167ABC" />
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" fill="#F4F4F5" />
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" stroke={elearningErrors.fournisseurs ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                                </>
                                                            )}
                                                        </svg>
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {elearningErrors.fournisseurs && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Mode d&apos;acquisition</h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                            {['Location', 'Vente'].map((item) => (
                                                <label key={item} className="flex items-center gap-2 cursor-pointer" onClick={() => { toggleElearningAcquisition(item); setElearningErrors(p => ({ ...p, acquisition: false })); }}>
                                                    <div className="p-2 flex items-center">
                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                            {elearningAcquisition.includes(item) ? (
                                                                <>
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" stroke="#167ABC" strokeWidth="2" />
                                                                    <circle cx="8" cy="8" r="3" fill="#167ABC" />
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" fill="#F4F4F5" />
                                                                    <rect x="1" y="1" width="14" height="14" rx="7" stroke={elearningErrors.acquisition ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                                </>
                                                            )}
                                                        </svg>
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {elearningErrors.acquisition && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                    {/* Caractéristiques */}
                                    <div className="flex flex-col gap-2">
                                        <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Caractéristiques</h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                            {['Standard', 'Pro', 'Expert', 'Cloud'].map((attr) => (
                                                <label key={attr} className="flex items-center cursor-pointer" onClick={() => { toggleElearningFeature(attr); setElearningErrors(p => ({ ...p, caracteristiques: false })); }}>
                                                    <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                        {elearningFeatures.includes(attr) ? (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" />
                                                                <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                                            </svg>
                                                        ) : (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="9" y="9" width="18" height="18" rx="6.2" stroke={elearningErrors.caracteristiques ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{attr}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {elearningErrors.caracteristiques && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                    {/* Garantie */}
                                    <div className="flex flex-col gap-2">
                                        <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">Garantie</h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                            {[
                                                { id: 'bug', label: 'Corrections de bugs majeurs' },
                                                { id: 'compat', label: 'Compatibilité avec certains systèmes' },
                                                { id: 'secu', label: 'Mises à jour de sécurité' }
                                            ].map((item) => (
                                                <label key={item.id} className="flex items-center cursor-pointer" onClick={() => { toggleElearningGarantie(item.id); setElearningErrors(p => ({ ...p, garantie: false })); }}>
                                                    <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                        {elearningGarantie.includes(item.id) ? (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" />
                                                                <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                                            </svg>
                                                        ) : (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="9" y="9" width="18" height="18" rx="6.2" stroke={elearningErrors.garantie ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {elearningErrors.garantie && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>

                                    {/* SAV */}
                                    <div className="flex flex-col gap-2">
                                        <h4 className="text-zinc-700 text-base font-bold font-['Inter'] leading-6">SAV</h4>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                                            {[
                                                { id: 'assist', label: 'Assistance technique' },
                                                { id: 'update', label: 'Mises à jour et évolutions du logiciel' },
                                                { id: 'form', label: 'Formation et documentation pour les utilisateurs' }
                                            ].map((item) => (
                                                <label key={item.id} className="flex items-center cursor-pointer" onClick={() => { toggleElearningSAV(item.id); setElearningErrors(p => ({ ...p, sav: false })); }}>
                                                    <div className="w-[36px] h-[36px] flex items-center justify-center">
                                                        {elearningSAV.includes(item.id) ? (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="8" y="8" width="20" height="20" rx="7.2" fill="#126296" />
                                                                <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                                            </svg>
                                                        ) : (
                                                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                                                                <rect x="9" y="9" width="18" height="18" rx="6.2" stroke={elearningErrors.sav ? '#EF4444' : '#D4D4D8'} strokeWidth="2" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className="text-zinc-800 text-base font-normal font-['Inter'] leading-6">{item.label}</span>
                                                </label>
                                            ))}
                                        </div>
                                        {elearningErrors.sav && (
                                            <p className="text-red-500 text-xs font-medium mt-0.5">⚠ Sélection requise</p>
                                        )}
                                    </div>
                                </div>

                                {/* Investment Input */}
                                <div className="w-full p-5 bg-blue-50 rounded-xl flex flex-col gap-3.5">
                                    <div className="flex items-center gap-1.5 pb-2">
                                        <h4 className="text-zinc-900 text-lg font-semibold font-['Inter'] leading-7">Votre Investissement</h4>
                                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="8.49935" cy="8.50033" r="7.08333" stroke="#167ABC" strokeWidth="1.5" />
                                            <path d="M8.5 12.042V7.79199" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
                                            <circle cx="8.5" cy="4.5" r="1" fill="#167ABC" />
                                        </svg>
                                    </div>
                                    <div className="w-full h-12 px-2.5 py-1.5 bg-white rounded-2xl outline outline-2 outline-zinc-200 flex items-center">
                                        <NumericStepper value={elearningInv} onChange={setElearningInv} placeholder="Prix" />
                                    </div>
                                    <div className="text-zinc-500 text-base font-normal font-['Inter'] leading-6">
                                        {previousElearningInv !== null ? `Valeur précédente : ${previousElearningInv} BA` : 'Aucune valeur précédente'}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2.5 pt-2">
                                    <button
                                        className="flex-1 px-6 py-3.5 bg-white rounded-2xl outline outline-1 outline-[#167ABC] text-[#167ABC] text-base font-semibold font-['Inter'] hover:bg-blue-50 transition-colors"
                                        onClick={() => { resetElearning(); toggleItem("Plateforme e-learning"); }}
                                    >
                                        Annuler
                                    </button>
                                    <button
                                        className="flex-1 px-6 py-3.5 bg-[#167ABC] rounded-2xl text-white text-base font-semibold font-['Inter'] hover:bg-[#126296] transition-colors"
                                        onClick={handleConfirmElearning}
                                    >
                                        Confirmer
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>


                    {/* Participation au trophet employeur de l'année Item */}
                    <div className="w-full px-4 bg-white rounded-2xl shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] flex flex-col justify-start items-start gap-2.5">
                        <div
                            className="w-full py-4 flex justify-between items-center cursor-pointer"
                            onClick={() => toggleItem("Participation au trophet employeur de l'année")}
                        >
                            <div className="flex-1 flex flex-col justify-center items-start">
                                <div className="self-stretch justify-center text-zinc-900 text-base sm:text-lg font-bold font-['Inter'] leading-tight">Participation au trophée employeur</div>
                            </div>
                            <div className={`pl-3 flex justify-center items-center gap-2.5 transition-transform duration-300 ${expandedItem === "Participation au trophet employeur de l'année" ? "-rotate-180" : ""}`}>
                                <div className="relative">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4.07992 15.0498L10.5999 8.52981C11.3699 7.75981 12.6299 7.75981 13.3999 8.52981L19.9199 15.0498" stroke="#A1A1AA" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {expandedItem === "Participation au trophet employeur de l'année" && (
                            <div className="w-full flex flex-col gap-4 pb-4 animate-fadeIn">
                                {/* Side-by-side Cost and Investment sections */}
                                <div className="w-full p-5 bg-blue-50 rounded-xl flex flex-col sm:flex-row gap-4">
                                    {/* Coût Section */}
                                    <div className="flex-1 flex flex-col gap-3.5">
                                        <div className="flex items-center gap-1.5">
                                            <h4 className="text-zinc-700 text-lg font-semibold font-['Inter'] leading-7">Coût</h4>
                                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <circle cx="8.49935" cy="8.50033" r="7.08333" stroke="#167ABC" strokeWidth="1.5" />
                                                <path d="M8.5 12.042V7.79199" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
                                                <circle cx="8.5" cy="4.5" r="1" fill="#167ABC" />
                                            </svg>
                                        </div>
                                        <div className="w-full px-2.5 py-1.5 bg-[#4494C9] rounded-2xl flex justify-between items-center">
                                            <div className="px-2.5 flex items-center">
                                                <span className="text-white text-base font-bold font-['Inter'] leading-8">100</span>
                                            </div>
                                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M5.75 9.58301H9.58333" stroke="#FAFAFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M19.9653 10.542H17.4712C15.7612 10.542 14.375 11.8292 14.375 13.417C14.375 15.0048 15.7612 16.292 17.4712 16.292H19.9653C20.0451 16.292 20.0851 16.292 20.1188 16.2899C20.6356 16.2585 21.0473 15.8762 21.0811 15.3963C21.0833 15.365 21.0833 15.328 21.0833 15.2538V11.5802C21.0833 11.506 21.0833 11.469 21.0811 11.4376C21.0473 10.9578 20.6356 10.5755 20.1188 10.544C20.0851 10.542 20.0451 10.542 19.9653 10.542Z" stroke="#FAFAFA" strokeWidth="1.5" />
                                                <path d="M20.0908 10.5417C20.0163 8.74738 19.7761 7.64726 19.0016 6.87276C17.8788 5.75 16.0718 5.75 12.4577 5.75H9.58268C5.96858 5.75 4.16153 5.75 3.03877 6.87276C1.91602 7.99552 1.91602 9.80257 1.91602 13.4167C1.91602 17.0308 1.91602 18.8378 3.03877 19.9606C4.16153 21.0833 5.96858 21.0833 9.58268 21.0833H12.4577C16.0718 21.0833 17.8788 21.0833 19.0016 19.9606C19.7761 19.1861 20.0163 18.086 20.0908 16.2917" stroke="#FAFAFA" strokeWidth="1.5" />
                                                <path d="M5.75 5.75L9.32984 3.37634C10.338 2.70789 11.7037 2.70789 12.7118 3.37634L16.2917 5.75" stroke="#FAFAFA" strokeWidth="1.5" strokeLinecap="round" />
                                                <path d="M17.2422 13.417H17.2508" stroke="#FAFAFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Votre Investissement Section */}
                                    <div className="flex-1 flex flex-col gap-3.5">
                                        <div className="flex items-center gap-1.5">
                                            <h4 className="text-zinc-900 text-lg font-semibold font-['Inter'] leading-7">Votre Investissement</h4>
                                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <circle cx="8.49935" cy="8.50033" r="7.08333" stroke="#167ABC" strokeWidth="1.5" />
                                                <path d="M8.5 12.042V7.79199" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
                                                <circle cx="8.5" cy="4.5" r="1" fill="#167ABC" />
                                            </svg>
                                        </div>
                                        <div className="w-full h-12 px-2.5 py-1.5 bg-white rounded-2xl outline outline-2 outline-zinc-200 flex items-center">
                                            <div className="flex flex-col justify-center">
                                                <NumericStepper value={trophetInv} onChange={setTrophetInv} placeholder="Prix" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-2.5">
                                    <button
                                        className="w-full sm:flex-1 px-6 py-3.5 bg-white rounded-2xl outline outline-1 outline-[#167ABC] text-[#167ABC] text-base font-semibold font-['Inter'] hover:bg-blue-50 transition-colors"
                                        onClick={() => toggleItem("Participation au trophet employeur de l'année")}
                                    >
                                        Annuler
                                    </button>
                                    <button
                                        className="w-full sm:flex-1 px-6 py-3.5 bg-[#167ABC] rounded-2xl text-white text-base font-semibold font-['Inter'] hover:bg-[#126296] transition-colors"
                                        onClick={handleConfirmTrophy}
                                    >
                                        Confirmer
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>



                </div>
            </div>
        </div>
    );
};

export default InvestmentsPanel;
