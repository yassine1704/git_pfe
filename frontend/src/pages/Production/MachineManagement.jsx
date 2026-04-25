import React, { useState, useEffect } from "react";
import { Factory, Warehouse, Settings, PlusCircle, Wrench, DollarSign, Users, Package, FileText, ChevronUp, X, ChevronRight, Info, Plus, Minus } from "lucide-react";
import machineIcon from "../../assets/images/machine.png";
import Bill from '../../assets/icons/Bill.png';
import Unread from '../../assets/icons/Unread.png';
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';

const MachineManagement = ({ data, onUpdate, onOpenTutoriel }) => {
    const [activeCategory, setActiveCategory] = useState("BAE");
    const [activeMachine, setActiveMachine] = useState(0); // Index of selected machine
    const [showBuyModal, setShowBuyModal] = useState(false);
    const [gamme, setGamme] = useState("Haut de gamme");

    const [expandedSupplier, setExpandedSupplier] = useState(0); // 0, 1, 2 for the three options
    const [buyForm, setBuyForm] = useState({
        quantite: 10,
        prix: 10000,
        paiement: "Paypal",
        delais: 10,
        temps: 10
    });

    // Derived local state
    const [machines, setMachines] = useState([]);

    useEffect(() => {
        if (data?.production?.gestionMachines?.machinesInstallees) {
            setMachines(data.production.gestionMachines.machinesInstallees);
        } else {
            // Default to empty array, waiting for user to buy
            setMachines([]);
        }
    }, [data]);

    const categories = [
        { id: "BAE", icon: Factory },
        { id: "BAM", icon: Warehouse },
        { id: "BAH", icon: Settings },
    ];

    const currentMachines = machines.filter(m => m.categorie === activeCategory);
    const selectedMachine = currentMachines[activeMachine] || null;

    const handleAcheterClick = () => {
        setShowBuyModal(true);
    };

    const confirmAchat = async () => {
        if (buyForm.quantite < 1) return;

        const fournisseursTypes = [
            "Fournisseurs internationaux",
            "Fournisseurs nationaux",
            "Achat auprès des concurrents"
        ];
        const selectedFournisseur = fournisseursTypes[expandedSupplier];

        const newMachines = [];
        const startIndex = currentMachines.length + 1;

        for (let i = 0; i < buyForm.quantite; i++) {
            newMachines.push({
                categorie: activeCategory,
                nom: `Machine n°${startIndex + i}`,
                etat: 100,
                trimestresUtilisation: 0
            });
        }

        const updatedMachines = [...machines, ...newMachines];
        const newActions = [
            ...(data?.production?.gestionMachines?.actions || []),
            {
                typeAction: 'ACHAT',
                categorie: activeCategory,
                nom: `Achats Multiples x${buyForm.quantite}`,
                fournisseurDetails: {
                    typeFournisseur: selectedFournisseur,
                    quantite: buyForm.quantite,
                    prixUnitaire: buyForm.prix,
                    modalitePaiement: buyForm.paiement,
                    delaisLivraison: buyForm.delais,
                    tempsMiseEnPlace: buyForm.temps
                },
                date: new Date()
            }
        ];

        await onUpdate({
            production: {
                gestionMachines: {
                    machinesInstallees: updatedMachines,
                    actions: newActions
                }
            }
        });

        setShowBuyModal(false);
        setActiveMachine(currentMachines.length); // Sélectionner la première nouvelle machine
        // Reset form
        setBuyForm({ quantite: 10, prix: 10000, paiement: "Paypal", delais: 10, temps: 10 });
    };

    const handleVendre = async () => {
        if (!selectedMachine) return;

        const updatedMachines = machines.filter(m => m !== selectedMachine);
        const newActions = [
            ...(data?.production?.gestionMachines?.actions || []),
            { typeAction: 'VENTE', categorie: activeCategory, nom: selectedMachine.nom, date: new Date() }
        ];

        await onUpdate({
            production: {
                gestionMachines: {
                    machinesInstallees: updatedMachines,
                    actions: newActions
                }
            }
        });
        setActiveMachine(Math.max(0, activeMachine - 1));
    };

    const handleReparer = async () => {
        if (!selectedMachine) return;

        const updatedMachines = machines.map(m =>
            m === selectedMachine ? { ...m, etat: 100 } : m
        );
        const newActions = [
            ...(data?.production?.gestionMachines?.actions || []),
            { typeAction: 'REPARATION', categorie: activeCategory, nom: selectedMachine.nom, date: new Date() }
        ];

        await onUpdate({
            production: {
                gestionMachines: {
                    machinesInstallees: updatedMachines,
                    actions: newActions
                }
            }
        });
    };

    // Dynamic values based on backend data
    const ouvriersActuels = data?.rh?.nbOuvriers || 0;
    const quantiteProduire = data?.production?.quantiteProduire || 0;
    const niveauComp = data?.rh?.besoinsRecrutement?.atelier1?.niveauCompetenceOuvriers || "Normal";

    // Derived simple calculations for immersion
    const capaciteParMachine = 50;
    const ouvriersParMachine = 2;
    const nbMachinesTotales = currentMachines.length;

    const maxProduction = nbMachinesTotales * capaciteParMachine;
    const maxOuvriers = nbMachinesTotales * ouvriersParMachine;

    const tauxProductivite = maxProduction > 0 ? (Math.min(100, Math.round((quantiteProduire / maxProduction) * 100))) : 0;
    const tauxOccupation = maxOuvriers > 0 ? (Math.min(100, Math.round((ouvriersActuels / maxOuvriers) * 100))) : 0;

    const displayStats = {
        ouvriers: { current: ouvriersActuels, max: maxOuvriers, occ: `${tauxOccupation}%`, minComp: niveauComp },
        production: { unit: quantiteProduire, max: maxProduction, prod: `${tauxProductivite}%` },
        autre: { trimestres: selectedMachine ? selectedMachine.trimestresUtilisation : 0 }
    };

    return (
        <div className="w-full flex justify-center pb-12">
            <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-6">

                {/* Main Card */}
                <div className="bg-[#fcfbf7] border border-[#f0ead6] rounded-t-[1.5rem] sm:rounded-t-[2.5rem] p-6 sm:p-10 shadow-sm flex flex-col xl:flex-row gap-8 sm:gap-12 w-full mt-8">

                    {/* LEFT PANEL */}
                    <div className="w-full xl:w-2/3 flex flex-col relative">
                        <h2 className="text-3xl font-bold font-['Inter'] leading-8 text-black dark:text-white mb-8">
                            Gérer vos machines
                        </h2>

                        {/* Top Action Row: Categories & Buy Button */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                            {/* Categories Tabs */}
                            <div className="flex flex-wrap gap-6">
                                {categories.map(cat => {
                                    const Icon = cat.icon;
                                    const isActive = activeCategory === cat.id;
                                    return (
                                        <button
                                            key={cat.id}
                                            onClick={() => { setActiveCategory(cat.id); setActiveMachine(0); }}
                                            className={`flex items-center gap-2 text-[18px] sm:text-[20px] font-bold transition-all duration-300
                                                ${isActive ? "text-[#167ABC]" : "text-gray-400 hover:text-gray-500"}`}
                                        >
                                            <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={isActive ? 2.5 : 2} />
                                            {cat.id}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Machines Installées / Acheter */}
                            <div className="flex items-center gap-6">
                                <span className="font-bold text-[14px] sm:text-[16px] text-gray-800">
                                    Machines installées
                                </span>
                                <button
                                    onClick={handleAcheterClick}
                                    className="bg-[#A49B49] text-white px-6 sm:px-10 py-2 sm:py-2.5 rounded-full font-bold text-[14px] sm:text-[15px] flex items-center justify-center gap-2 hover:bg-[#8F873A] transition-colors shadow-md active:scale-95"
                                >
                                    Acheter <PlusCircle className="w-5 h-5 opacity-90" strokeWidth={2.5} />
                                </button>
                            </div>
                        </div>

                        {/* Machine Tabs */}
                        <div className="flex flex-wrap gap-3 mb-10">
                            {currentMachines.map((m, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveMachine(idx)}
                                    className={`px-6 sm:px-8 py-2 rounded-xl sm:rounded-2xl font-bold text-[13px] sm:text-[15px] transition-all
                                        ${activeMachine === idx ? "bg-[#d5eaf4] text-[#167ABC]" : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"}`}
                                >
                                    {m.nom}
                                </button>
                            ))}
                            {currentMachines.length === 0 && (
                                <div className="text-gray-400 italic text-sm py-2">
                                    Aucune machine {activeCategory} installée.
                                </div>
                            )}
                        </div>

                        {/* Machine Display */}
                        {selectedMachine && (
                            <div className="flex flex-col items-center mt-auto w-full px-4 sm:px-10">
                                <img
                                    src={machineIcon}
                                    alt="Machine 3D"
                                    className="w-full max-w-[500px] h-auto object-contain drop-shadow-2xl mb-6"
                                />

                                {/* Progress Bar */}
                                <div className="w-full mb-10 pl-2">
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="font-bold text-gray-800 text-[15px]">{selectedMachine.etat}.00 %</span>
                                    </div>
                                    <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden relative">
                                        <div
                                            className="absolute top-0 left-0 h-full bg-[#167ABC] transition-all duration-500"
                                            style={{ width: `${selectedMachine.etat}%` }}
                                        />
                                    </div>
                                    <div className="w-full h-px bg-gray-200 mt-2" />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-4 w-full justify-center">
                                    <button
                                        onClick={handleVendre}
                                        className="flex-1 max-w-[220px] py-3.5 rounded-xl bg-[#167ABC] text-white font-bold text-[14px] sm:text-[15px] flex items-center justify-center gap-2 hover:bg-blue-700 transition shadow-md active:scale-95"
                                    >
                                        <DollarSign className="w-5 h-5" /> Vendre
                                    </button>
                                    <button
                                        onClick={handleReparer}
                                        className="flex-1 max-w-[220px] py-3.5 rounded-xl bg-[#1FA54E] text-white font-bold text-[14px] sm:text-[15px] flex items-center justify-center gap-2 hover:bg-green-600 transition shadow-md active:scale-95"
                                    >
                                        <Wrench className="w-5 h-5" /> Réparer
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* BUY MODAL OVERLAY */}
                        {showBuyModal && (
                            <div className="absolute top-1/4 left-0 w-[95%] sm:w-[450px] bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 animate-slide-up">
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-[19px] font-black text-gray-900 tracking-tight">Choix des fournisseurs de machine</h3>
                                        <button onClick={() => setShowBuyModal(false)} className="text-gray-400 hover:text-gray-600">
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>

                                    {/* Gamme */}
                                    <div className="mb-6">
                                        <label className="flex items-center gap-1.5 text-[15px] font-bold text-gray-800 mb-2">
                                            Type de gamme <Info className="w-4 h-4 text-[#167ABC]" strokeWidth={2} />
                                        </label>
                                        <select
                                            value={gamme}
                                            onChange={(e) => setGamme(e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[14px] font-semibold text-gray-500 outline-none focus:ring-2 focus:ring-blue-100 appearance-none shadow-sm cursor-pointer"
                                        >
                                            <option>Haut de gamme</option>
                                            <option>Moyenne gamme</option>
                                            <option>Bas de gamme</option>
                                        </select>
                                    </div>

                                    {/* Fournisseurs Accordion */}
                                    <div className="mb-8">
                                        <label className="block text-[15px] font-bold text-gray-800 mb-3">Liste des fournisseurs</label>
                                        <div className="flex flex-col gap-3">
                                            {[
                                                "Fournisseurs internationaux",
                                                "Fournisseurs nationaux",
                                                "Achat auprès des concurrents"
                                            ].map((fournisseur, idx) => {
                                                const isExpanded = expandedSupplier === idx;
                                                return (
                                                    <div key={idx} className={`border border-gray-100 rounded-xl overflow-hidden transition-all duration-300 shadow-sm ${isExpanded ? 'bg-white ring-1 ring-gray-100' : 'bg-gray-50'}`}>
                                                        <button
                                                            onClick={() => setExpandedSupplier(idx === expandedSupplier ? null : idx)}
                                                            className={`w-full flex justify-between items-center px-5 py-4 transition-colors group text-left ${isExpanded ? 'bg-white' : 'hover:bg-gray-100'}`}
                                                        >
                                                            <span className="font-bold text-[14px] text-gray-800">{fournisseur}</span>
                                                            <ChevronUp className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${!isExpanded ? 'rotate-180' : ''}`} />
                                                        </button>

                                                        {/* Accordion Body */}
                                                        {isExpanded && (
                                                            <div className="px-5 pb-5 flex flex-col gap-4 animate-slide-up bg-white">

                                                                {/* Helper for inputs matching mockup */}
                                                                {[
                                                                    { label: 'Quantités à acheter par fournisseur', key: 'quantite', type: 'number', val: buyForm.quantite },
                                                                    { label: 'Prix', key: 'prix', type: 'number', val: buyForm.prix },
                                                                    { label: 'Modalités de paiement', key: 'paiement', type: 'text', val: buyForm.paiement },
                                                                    { label: 'Délais de livraison (Jours)', key: 'delais', type: 'number', val: buyForm.delais },
                                                                    { label: 'Temps de mise en place (Heures)', key: 'temps', type: 'number', val: buyForm.temps },
                                                                ].map((field, fIdx) => (
                                                                    <div key={fIdx}>
                                                                        <label className="flex items-center gap-1.5 text-[13px] font-bold text-gray-700 mb-2">
                                                                            {field.label} <Info className="w-3.5 h-3.5 text-[#167ABC]" strokeWidth={2} />
                                                                        </label>
                                                                        <div className="relative">
                                                                            <input
                                                                                type={field.type === 'number' ? 'text' : 'text'}
                                                                                value={field.val}
                                                                                onChange={(e) => {
                                                                                    const val = field.type === 'number' ? Math.max(0, parseInt(e.target.value) || 0) : e.target.value;
                                                                                    setBuyForm({ ...buyForm, [field.key]: val });
                                                                                }}
                                                                                className="w-full bg-white border border-gray-100 rounded-xl pl-4 pr-[80px] py-2.5 text-[14px] font-bold text-gray-500 outline-none shadow-sm focus:ring-2 focus:ring-blue-100 transition-all [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                                                            />
                                                                            {field.type === 'number' && (
                                                                                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-[-26px]">
                                                                                    <button
                                                                                        onClick={() => setBuyForm({ ...buyForm, [field.key]: Math.max(0, field.val - 1) })}
                                                                                        className="w-7 h-7 flex items-center justify-center rounded-xl hover:bg-[#746D38]/10 transition-all active:scale-95 bg-transparent"
                                                                                    >
                                                                                        <img src={minIcon} alt="Minus" className="w-5 h-5 object-contain" style={{ filter: 'brightness(0) saturate(100%) invert(39%) sepia(21%) saturate(1011%) hue-rotate(27deg) brightness(94%) contrast(91%)' }} />
                                                                                    </button>
                                                                                    <button
                                                                                        onClick={() => setBuyForm({ ...buyForm, [field.key]: field.val + 1 })}
                                                                                        className="w-7 h-7 flex items-center justify-center rounded-xl hover:bg-[#746D38]/10 transition-all active:scale-95 bg-transparent"
                                                                                    >
                                                                                        <img src={addIcon} alt="Plus" className="w-5 h-5 rotate-180 object-contain" style={{ filter: 'brightness(0) saturate(100%) invert(39%) sepia(21%) saturate(1011%) hue-rotate(27deg) brightness(94%) contrast(91%)' }} />
                                                                                    </button>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ))}

                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => setShowBuyModal(false)}
                                            className="flex-1 py-3 border border-gray-200 rounded-xl font-bold text-[14px] text-gray-600 hover:bg-gray-50 transition active:scale-95 shadow-sm"
                                        >
                                            Annuler
                                        </button>
                                        <button
                                            onClick={confirmAchat}
                                            className="flex-1 py-3 bg-[#167ABC] rounded-xl font-bold text-[14px] text-white hover:bg-blue-700 transition active:scale-95 shadow-md shadow-blue-200"
                                        >
                                            Confirmer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* RIGHT PANEL - STATS */}
                    <div className="w-full xl:w-1/3 flex flex-col gap-4 relative">

                        {/* Section: Ouvriers */}
                        <div className="flex flex-col rounded-xl overflow-hidden border border-[#d5eaf4]/50 shadow-sm">
                            <div className="bg-[#d5eaf4] px-5 py-4 flex items-center gap-3">
                                <Users className="w-5 h-5 text-[#167ABC]" strokeWidth={2.5} />
                                <h4 className="font-bold text-[#167ABC] text-[15px]">Ouvriers</h4>
                            </div>
                            <div className="bg-[#fefce8] flex flex-col divide-y divide-[#f2ebd4]">
                                {Object.entries({
                                    "Nombre d'ouvriers": displayStats.ouvriers.current,
                                    "Nombre d'ouvriers Max": displayStats.ouvriers.max,
                                    "Taux d'occupation": displayStats.ouvriers.occ,
                                    "Niveau de Compétence Minimal Requis": displayStats.ouvriers.minComp
                                }).map(([label, value]) => (
                                    <div key={label} className="px-5 py-3.5 flex justify-between items-center hover:bg-yellow-50/50 transition-colors">
                                        <span className="font-bold text-gray-700 text-[13px] sm:text-[14px]">{label}</span>
                                        <span className="font-bold text-gray-900 text-[14px] sm:text-[15px]">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Section: Production */}
                        <div className="flex flex-col rounded-xl overflow-hidden border border-[#d5eaf4]/50 shadow-sm">
                            <div className="bg-[#d5eaf4] px-5 py-4 flex items-center gap-3">
                                <Package className="w-5 h-5 text-[#167ABC]" strokeWidth={2.5} />
                                <h4 className="font-bold text-[#167ABC] text-[15px]">Production</h4>
                            </div>
                            <div className="bg-[#fefce8] flex flex-col divide-y divide-[#f2ebd4]">
                                {Object.entries({
                                    "Unités produites": displayStats.production.unit,
                                    "Production maximale": displayStats.production.max,
                                    "Productivité": displayStats.production.prod
                                }).map(([label, value]) => (
                                    <div key={label} className="px-5 py-3.5 flex justify-between items-center hover:bg-yellow-50/50 transition-colors">
                                        <span className="font-bold text-gray-700 text-[13px] sm:text-[14px]">{label}</span>
                                        <span className="font-bold text-gray-900 text-[14px] sm:text-[15px]">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Section: Autre */}
                        <div className="flex flex-col rounded-xl overflow-hidden border border-[#d5eaf4]/50 shadow-sm">
                            <div className="bg-[#d5eaf4] px-5 py-4 flex items-center gap-3">
                                <FileText className="w-5 h-5 text-[#167ABC]" strokeWidth={2.5} />
                                <h4 className="font-bold text-[#167ABC] text-[15px]">Autre</h4>
                            </div>
                            <div className="bg-[#fefce8] flex flex-col">
                                <div className="px-5 py-3.5 flex justify-between items-center hover:bg-yellow-50/50 transition-colors">
                                    <span className="font-bold text-gray-700 text-[13px] sm:text-[14px]">Nombre de Trimestres d'utilisation</span>
                                    <span className="font-bold text-gray-900 text-[14px] sm:text-[15px]">{displayStats.autre.trimestres}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Wide Button */}
                <button
                    onClick={onOpenTutoriel}
                    className="w-full h-20 bg-[#167ABC] rounded-b-[1.5rem] sm:rounded-b-[2.5rem] shadow-[0px_-4px_10px_0px_rgba(22,122,188,0.25)] flex justify-center items-center cursor-pointer hover:opacity-90 transition-all active:scale-[0.99]"
                >
                    <div className="inline-flex justify-center items-center gap-3.5">
                        <img src={Bill} alt="Bill icon" className="w-6 h-6 object-contain" />
                        <div className="text-white text-xl font-bold font-['Inter'] leading-6">Tutoriel Production</div>
                        <img src={Unread} alt="Unread icon" className="w-7 h-7 object-contain" />
                    </div>
                </button>
            </div>
        </div>
    );
};

export default MachineManagement;
