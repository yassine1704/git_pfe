import React, { useState, useEffect } from "react";
import prod1 from "../../assets/icons/prod1.png";
import prod2 from "../../assets/icons/prod2.png";

const ProductionNeeds = ({ data, onUpdate }) => {
    const [activeWorkshopAchats, setActiveWorkshopAchats] = useState(1);
    const [activeWorkshopRH, setActiveWorkshopRH] = useState(1);

    const [achatsData, setAchatsData] = useState({
        atelier1: { composant1: 0, composant2: 0, emballages: 0 },
        atelier2: { composant1: 0, composant2: 0, emballages: 0 },
        atelier3: { composant1: 0, composant2: 0, emballages: 0 }
    });

    const [rhData, setRhData] = useState({
        atelier1: { ouvriers: 0, chefsAteliers: 0, niveauCompetenceOuvriers: "INTERVALE (3)", niveauCompetenceChefs: "INTERVALE (3)" },
        atelier2: { ouvriers: 0, chefsAteliers: 0, niveauCompetenceOuvriers: "INTERVALE (3)", niveauCompetenceChefs: "INTERVALE (3)" },
        atelier3: { ouvriers: 0, chefsAteliers: 0, niveauCompetenceOuvriers: "INTERVALE (3)", niveauCompetenceChefs: "INTERVALE (3)" }
    });

    useEffect(() => {
        if (data?.production?.besoinsAchat) {
            setAchatsData(data.production.besoinsAchat);
        }
        if (data?.rh?.besoinsRecrutement) {
            setRhData(data.rh.besoinsRecrutement);
        }
    }, [data]);

    const handleAchatChange = (field, value) => {
        setAchatsData(prev => ({
            ...prev,
            [`atelier${activeWorkshopAchats}`]: {
                ...prev[`atelier${activeWorkshopAchats}`],
                [field]: Math.max(0, parseInt(value) || 0)
            }
        }));
    };

    const handleRhChange = (field, value) => {
        setRhData(prev => ({
            ...prev,
            [`atelier${activeWorkshopRH}`]: {
                ...prev[`atelier${activeWorkshopRH}`],
                [field]: field.includes('niveau') ? value : Math.max(0, parseInt(value) || 0)
            }
        }));
    };

    const handleConfirmAchats = async () => {
        await onUpdate({ production: { besoinsAchat: achatsData } });
    };

    const handleConfirmRH = async () => {
        await onUpdate({ rh: { besoinsRecrutement: rhData } });
    };

    return (
        <div className="flex flex-col gap-4 sm:gap-6 w-full lg:max-w-[750px]">
            {/* Achats Mattere Premier */}
            <div className="bg-white dark:bg-[#21252D] rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-[#2E3440] relative group transition-all hover:shadow-md duration-300">
                <div className="flex justify-between items-start mb-4 sm:mb-6">
                    <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white tracking-tight">Besoins en Achats matière premier</h3>
                    {/* Illustration updated from prod2.png */}
                    <img src={prod2} alt="" className="w-24 h-24 sm:w-28 sm:h-28 object-contain -mt-8 -mr-4 dark:opacity-80" />
                </div>

                {/* Tabs */}
                <div className="bg-[#F1F5F9] dark:bg-[#272B35]/50 rounded-full flex flex-wrap sm:flex-nowrap w-full sm:w-fit mb-6 p-1 border border-gray-100 dark:border-[#2E3440]">
                    {[1, 2, 3].map((num) => (
                        <button
                            key={num}
                            onClick={() => setActiveWorkshopAchats(num)}
                            className={`flex-1 sm:flex-none px-4 sm:px-8 py-1.5 text-[10px] sm:text-xs font-semibold rounded-full transition-all duration-300 whitespace-nowrap
                                ${activeWorkshopAchats === num ? "bg-[#167ABC] text-white shadow-lg shadow-blue-200 dark:shadow-none" : "text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300"}`}
                        >
                            Atelier {num}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-xl border border-gray-50 dark:border-[#2E3440]">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-[#eff6ff] dark:bg-blue-900/20 text-[#167ABC] dark:text-blue-400 text-[10px] sm:text-[11px] uppercase font-bold tracking-wider">
                            <tr>
                                <th className="px-4 py-3.5 text-left first:rounded-tl-xl">Besoin</th>
                                <th className="px-4 py-3.5 text-center">Composant 1</th>
                                <th className="px-4 py-3.5 text-center">Composant 2</th>
                                <th className="px-4 py-3.5 text-center last:rounded-tr-xl">Emballages</th>
                            </tr>
                        </thead>
                        <tbody className="text-xs">
                            <tr className="border-b border-gray-50 dark:border-[#2E3440]/50 hover:bg-gray-50/50 dark:hover:bg-[#272B35]/30 transition-colors">
                                <td className="px-4 py-5 font-bold text-gray-700 dark:text-slate-300">Quantité en stock</td>
                                <td className="px-4 py-5 text-center text-gray-800 dark:text-gray-200 font-bold opacity-80 text-sm">20</td>
                                <td className="px-4 py-5 text-center text-gray-800 dark:text-gray-200 font-bold opacity-80 text-sm">10</td>
                                <td className="px-4 py-5 text-center text-gray-800 dark:text-gray-200 font-bold opacity-80 text-sm">12</td>
                            </tr>
                            <tr className="hover:bg-gray-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                <td className="px-4 py-5 font-bold text-gray-700 dark:text-slate-300 whitespace-nowrap">Quantité à acheter</td>
                                <td className="px-4 py-5 text-center">
                                    <div className="flex justify-center">
                                        <input 
                                            type="number" 
                                            className="w-16 h-9 border border-gray-200 dark:border-[#2E3440] rounded-xl text-center text-gray-900 dark:text-white bg-white dark:bg-[#272B35] focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-800/50 outline-none transition-all shadow-sm font-bold"
                                            value={achatsData[`atelier${activeWorkshopAchats}`].composant1}
                                            onChange={(e) => handleAchatChange('composant1', e.target.value)}
                                        />
                                    </div>
                                </td>
                                <td className="px-4 py-5 text-center">
                                    <div className="flex justify-center">
                                        <input 
                                            type="number" 
                                            className="w-16 h-9 border border-gray-200 dark:border-[#2E3440] rounded-xl text-center text-gray-900 dark:text-white bg-white dark:bg-[#272B35] focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-800/50 outline-none transition-all shadow-sm font-bold"
                                            value={achatsData[`atelier${activeWorkshopAchats}`].composant2}
                                            onChange={(e) => handleAchatChange('composant2', e.target.value)}
                                        />
                                    </div>
                                </td>
                                <td className="px-4 py-5 text-center">
                                    <div className="flex justify-center">
                                        <input 
                                            type="number" 
                                            className="w-16 h-9 border border-gray-200 dark:border-[#2E3440] rounded-xl text-center text-gray-900 dark:text-white bg-white dark:bg-[#272B35] focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-800/50 outline-none transition-all shadow-sm font-bold"
                                            value={achatsData[`atelier${activeWorkshopAchats}`].emballages}
                                            onChange={(e) => handleAchatChange('emballages', e.target.value)}
                                        />
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 mt-6">
                    <button className="px-7 py-2.5 rounded-2xl border border-[#167ABC] text-[#167ABC] text-[11px] font-bold hover:bg-blue-50 dark:hover:bg-blue-900/30 transition active:scale-95">
                        Annuler
                    </button>
                    <button 
                        onClick={handleConfirmAchats}
                        className="px-7 py-2.5 rounded-2xl bg-[#167ABC] text-white text-[11px] font-bold shadow-lg shadow-blue-100 dark:shadow-none hover:bg-blue-700 transition active:scale-95"
                    >
                        Confirmer
                    </button>
                </div>
            </div>

            {/* Recrutements */}
            <div className="bg-white dark:bg-[#21252D] rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 dark:border-[#2E3440] relative group transition-all hover:shadow-md duration-300">
                <div className="flex justify-between items-start mb-4 sm:mb-6">
                    <h3 className="text-lg sm:text-xl font-black text-gray-900 dark:text-white tracking-tight">Besoins en recrutements</h3>
                    {/* Illustration updated from prod1.png */}
                    <img src={prod1} alt="" className="w-24 h-24 sm:w-28 sm:h-28 object-contain -mt-8 -mr-4 dark:opacity-80" />
                </div>

                {/* Tabs */}
                <div className="bg-[#F1F5F9] dark:bg-[#272B35]/50 rounded-full flex flex-wrap sm:flex-nowrap w-full sm:w-fit mb-6 p-1 border border-gray-100 dark:border-[#2E3440]">
                    {[1, 2, 3].map((num) => (
                        <button
                            key={num}
                            onClick={() => setActiveWorkshopRH(num)}
                            className={`flex-1 sm:flex-none px-4 sm:px-8 py-1.5 text-[10px] sm:text-xs font-semibold rounded-full transition-all duration-300 whitespace-nowrap
                                ${activeWorkshopRH === num ? "bg-[#167ABC] text-white shadow-lg shadow-blue-200 dark:shadow-none" : "text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300"}`}
                        >
                            Atelier {num}
                        </button>
                    ))}
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-xl border border-gray-50 dark:border-[#2E3440]">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-[#fefce8] dark:bg-yellow-900/10 text-[#9B924B] dark:text-yellow-500/80 text-[11px] uppercase font-bold tracking-wider">
                            <tr>
                                <th className="px-4 py-3.5 first:rounded-tl-xl last:rounded-tr-xl">Besoin</th>
                                <th className="px-4 py-3.5">Effectif Actuel</th>
                                <th className="px-4 py-3.5">Effectif A Recruter</th>
                                <th className="px-4 py-3.5 last:rounded-tr-xl">Niveau de competence</th>
                            </tr>
                        </thead>
                        <tbody className="text-xs">
                            <tr className="border-b border-gray-50 dark:border-[#2E3440]/50 hover:bg-gray-50/50 dark:hover:bg-[#272B35]/30 transition-colors">
                                <td className="px-4 py-5 font-bold text-gray-700 dark:text-slate-300">Ouvriers</td>
                                <td className="px-4 py-5 text-center text-gray-800 dark:text-gray-200 font-bold opacity-80 text-sm">150</td>
                                <td className="px-4 py-5">
                                    <div className="flex items-center justify-center gap-2">
                                        <input 
                                            type="number" 
                                            className="w-16 h-9 border border-gray-100 dark:border-[#2E3440] rounded-xl text-center text-gray-900 dark:text-white bg-gray-50/50 dark:bg-[#272B35]/50 outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-800/50 transition-all font-bold shadow-sm"
                                            value={rhData[`atelier${activeWorkshopRH}`].ouvriers}
                                            onChange={(e) => handleRhChange('ouvriers', e.target.value)}
                                        />
                                        <span className="text-blue-500/30 text-sm">👤</span>
                                    </div>
                                </td>
                                <td className="px-4 py-5 text-center">
                                    <div className="flex justify-center">
                                        <select 
                                            className="h-9 border border-gray-200 dark:border-[#2E3440] rounded-xl px-2 py-1 text-[11px] text-gray-900 dark:text-white bg-white dark:bg-[#272B35] font-semibold outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-800/50 transition-all shadow-sm cursor-pointer"
                                            value={rhData[`atelier${activeWorkshopRH}`].niveauCompetenceOuvriers}
                                            onChange={(e) => handleRhChange('niveauCompetenceOuvriers', e.target.value)}
                                        >
                                            <option className="dark:bg-[#21252D]">INTERVALE (3)</option>
                                            <option className="dark:bg-[#21252D]">INTERVALE (4)</option>
                                            <option className="dark:bg-[#21252D]">INTERVALE (5)</option>
                                        </select>
                                    </div>
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                <td className="px-4 py-5 font-bold text-gray-700 dark:text-slate-300">Chefs ateliers</td>
                                <td className="px-4 py-5 text-center text-gray-800 dark:text-gray-200 font-bold opacity-80 text-sm">200</td>
                                <td className="px-4 py-5">
                                    <div className="flex items-center justify-center gap-2">
                                        <input 
                                            type="number" 
                                            className="w-16 h-9 border border-gray-200 dark:border-[#2E3440] rounded-xl text-center text-gray-900 dark:text-white bg-white dark:bg-[#272B35] outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-800/50 transition-all font-bold shadow-sm"
                                            value={rhData[`atelier${activeWorkshopRH}`].chefsAteliers}
                                            onChange={(e) => handleRhChange('chefsAteliers', e.target.value)}
                                        />
                                        <span className="text-blue-500/40 text-sm">👤</span>
                                    </div>
                                </td>
                                <td className="px-4 py-5 text-center">
                                    <div className="flex justify-center">
                                        <select 
                                            className="h-9 border border-gray-200 dark:border-[#2E3440] rounded-xl px-2 py-1 text-[11px] text-gray-900 dark:text-white bg-white dark:bg-[#272B35] font-semibold outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-800/50 transition-all shadow-sm cursor-pointer"
                                            value={rhData[`atelier${activeWorkshopRH}`].niveauCompetenceChefs}
                                            onChange={(e) => handleRhChange('niveauCompetenceChefs', e.target.value)}
                                        >
                                            <option className="dark:bg-[#21252D]">INTERVALE (3)</option>
                                            <option className="dark:bg-[#21252D]">INTERVALE (4)</option>
                                            <option className="dark:bg-[#21252D]">INTERVALE (5)</option>
                                        </select>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 mt-6">
                    <button className="px-7 py-2.5 rounded-2xl border border-[#167ABC] text-[#167ABC] text-[11px] font-bold hover:bg-blue-50 dark:hover:bg-blue-900/30 transition active:scale-95">
                        Annuler
                    </button>
                    <button 
                        onClick={handleConfirmRH}
                        className="px-7 py-2.5 rounded-2xl bg-[#167ABC] text-white text-[11px] font-bold shadow-lg shadow-blue-100 dark:shadow-none hover:bg-blue-700 transition active:scale-95"
                    >
                        Confirmer
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductionNeeds;
