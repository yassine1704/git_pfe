import React, { useState } from 'react';
import rhService from '../../api/rhService';

const formationOptions = [
    "Leadership & Management",
    "Communication professionnelle",
    "Excel & Analyse de données",
    "Gestion de projet (Agile/Scrum)",
    "Sécurité informatique",
    "Marketing Digital",
    "Ressources Humaines",
    "Finance & Comptabilité",
    "Négociation commerciale",
    "Développement personnel",
];

const FormationDropdown = ({ value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <div
                className="px-3 py-2 bg-white rounded-lg outline outline-1 outline-zinc-200 flex justify-between items-center cursor-pointer hover:outline-[#167ABC] transition-all"
                onClick={() => setIsOpen(prev => !prev)}
            >
                <span className={`text-base font-normal font-['Inter'] leading-6 truncate ${value ? "text-zinc-900" : "text-zinc-400"}`}>
                    {value || "Sélectionner une formation"}
                </span>
                <svg
                    width="16" height="16" viewBox="0 0 16 16" fill="none"
                    className={`flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                >
                    <path d="M4 6L8 10L12 6" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            {isOpen && (
                <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg outline outline-1 outline-zinc-200 overflow-hidden max-h-48 overflow-y-auto">
                    {formationOptions.map((option) => (
                        <div
                            key={option}
                            onClick={() => { onChange(option); setIsOpen(false); }}
                            className={`px-3 py-2 text-sm font-['Inter'] cursor-pointer hover:bg-[#EDF5FB] transition-colors ${value === option ? "bg-[#EDF5FB] text-[#167ABC] font-semibold" : "text-zinc-700"}`}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const ConfirmationModal = ({
    isOpen,
    onClose,
    onConfirm,
    selectedCVsData = [],
    departmentName = "",
    effectifRequested = 0,
    salaire = 0,
    formationsProp = "",
    sourcing = "",
    budgetSourcing = 0,
    selectedDeptFromPanel = ""
}) => {
    // Track poste and formation per CV
    const [cvData, setCvData] = useState({});
    const [saving, setSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState(null); // 'success' | 'error' | null

    if (!isOpen) return null;

    const updateCvField = (cvId, field, value) => {
        setCvData(prev => ({
            ...prev,
            [cvId]: { ...prev[cvId], [field]: value }
        }));
    };

    const handleConfirm = async () => {
        setSaving(true);
        setSaveStatus(null);

        // Build the payload matching the RHDecision schema
        const recruitment = selectedCVsData.map(cv => ({
            dept: departmentName,
            count: 1,
            qualification: cv.qualification || "",
            training: cvData[cv.id]?.formation || "",
            poste: cvData[cv.id]?.poste || cv.role || "",
            candidateName: cv.name,
            avatar: cv.image || cv.avatar || "",
        }));

        const payload = {
            quarter: new Date().getMonth() < 3 ? 1 : new Date().getMonth() < 6 ? 2 : new Date().getMonth() < 9 ? 3 : 4,
            recruitment,
            effectif: effectifRequested,
            salaire,
            formations: formationsProp,
            sourcing,
            budgetSourcing,
            dept: selectedDeptFromPanel
        };

        try {
            const res = await rhService.saveDecision(payload);

            if (!res.data || res.data.success === false) {
                throw new Error("Erreur serveur");
            }

            setSaveStatus('success');
            setTimeout(() => {
                setSaveStatus(null);
                onConfirm?.();
            }, 1500);
        } catch (err) {
            console.error(err);
            setSaveStatus('error');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/5 backdrop-blur-[1px]"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-[621px] max-h-[90vh] flex flex-col bg-[#F8FAFC] rounded-2xl shadow-[0px_2px_30px_0px_rgba(0,0,0,0.22)] overflow-hidden">
                {/* Header */}
                <div className="w-full px-6 pt-6 pb-2 bg-[#F8FAFC] rounded-t-2xl flex flex-col justify-start items-start gap-1 text-center sm:text-left">
                    <h2 className="text-zinc-900 text-lg font-normal font-['Inter'] leading-7">Confirmation</h2>
                    <p className="text-zinc-500 text-sm font-normal font-['Inter'] leading-5">Veuillez vérifier les détails de vos décisions pour le {selectedDeptFromPanel || departmentName}</p>
                </div>

                {/* Scrollable Content */}
                <div className="w-full px-4 py-3 flex-1 overflow-y-auto flex flex-col gap-2.5">

                    {/* Department Header */}
                    <div className="w-full flex justify-between items-center gap-2.5">
                        <div className="flex items-center gap-2.5">
                            <span className="text-center text-[#4494C9] text-lg font-bold font-['Inter'] leading-7">{selectedDeptFromPanel || departmentName || "Département"} :</span>
                            <div className="flex items-center gap-2.5">
                                <span className="text-center text-black text-base font-medium font-['Inter'] leading-6">Effectif :</span>
                                <div className="px-2 py-1 bg-[#167ABC]/20 rounded-lg flex justify-center items-center">
                                    <span className="text-[#167ABC] text-sm font-normal font-['Inter'] leading-5">{selectedCVsData.length}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {selectedCVsData.length > 0 ? (
                        selectedCVsData.map((cv) => (
                            <div key={cv.id} className="w-full p-2.5 bg-white rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] border border-zinc-100 flex flex-col gap-3">
                                {/* Profile Info */}
                                <div className="w-full flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-2xl overflow-hidden bg-zinc-100 flex items-center justify-center">
                                        {cv.image ? (
                                            <img src={cv.image} alt={cv.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2">
                                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                <circle cx="12" cy="7" r="4" />
                                            </svg>
                                        )}
                                    </div>
                                    <div className="flex-1 flex flex-col">
                                        <span className="text-[#155D8C] text-sm font-bold font-['Inter'] leading-5">{cv.name}</span>
                                        <span className="text-zinc-500 text-xs font-normal font-['Inter'] leading-4">{cv.email}</span>
                                    </div>
                                </div>

                                {/* Inputs */}
                                <div className="w-full flex gap-3.5">
                                    {/* Poste Input */}
                                    <div className="flex-1 flex flex-col gap-1">
                                        <div className="flex items-center gap-1">
                                            <label className="text-zinc-700 text-base font-semibold font-['Inter'] leading-6">Poste</label>
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <circle cx="8" cy="8" r="7" stroke="#167ABC" strokeWidth="1.5" />
                                                <path d="M8 11V7" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
                                                <circle cx="8" cy="4" r="1" fill="#167ABC" />
                                            </svg>
                                        </div>
                                        <div className="px-3 py-2 bg-white rounded-lg outline outline-1 outline-zinc-200 focus-within:outline-[#167ABC] transition-all">
                                            <input
                                                type="text"
                                                value={cvData[cv.id]?.poste ?? (cv.role || "")}
                                                onChange={e => updateCvField(cv.id, 'poste', e.target.value)}
                                                placeholder="Poste"
                                                className="w-full text-zinc-900 text-base font-normal font-['Inter'] leading-6 outline-none bg-transparent"
                                            />
                                        </div>
                                    </div>

                                    {/* Formations Dropdown */}
                                    <div className="flex-1 flex flex-col gap-1">
                                        <div className="flex items-center gap-1">
                                            <label className="text-zinc-700 text-base font-semibold font-['Inter'] leading-6">Formations à suivre</label>
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <circle cx="8" cy="8" r="7" stroke="#167ABC" strokeWidth="1.5" />
                                                <path d="M8 11V7" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
                                                <circle cx="8" cy="4" r="1" fill="#167ABC" />
                                            </svg>
                                        </div>
                                        <FormationDropdown
                                            value={cvData[cv.id]?.formation || ""}
                                            onChange={val => updateCvField(cv.id, 'formation', val)}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="w-full py-10 flex flex-col items-center justify-center gap-3">
                            <span className="text-zinc-400 text-base italic">Aucun collaborateur sélectionné</span>
                        </div>
                    )}

                    {/* Save status feedback */}
                    {saveStatus === 'success' && (
                        <div className="w-full py-2 px-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="7" fill="#22C55E" />
                                <path d="M5 8l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-green-700 text-sm font-['Inter']">Décision enregistrée avec succès !</span>
                        </div>
                    )}
                    {saveStatus === 'error' && (
                        <div className="w-full py-2 px-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <circle cx="8" cy="8" r="7" fill="#EF4444" />
                                <path d="M5 5l6 6M11 5l-6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                            <span className="text-red-700 text-sm font-['Inter']">Erreur lors de l'enregistrement. Réessayez.</span>
                        </div>
                    )}

                </div>

                {/* Footer Buttons */}
                <div className="w-full p-4 bg-white border-t border-zinc-200 flex gap-2.5">
                    <button
                        onClick={onClose}
                        disabled={saving}
                        className="flex-1 py-3 px-6 bg-white rounded-xl border border-[#4494C9] text-[#4494C9] text-sm font-semibold font-['Inter'] hover:bg-blue-50 transition-colors disabled:opacity-50"
                    >
                        Annuler
                    </button>
                    <button
                        onClick={handleConfirm}
                        disabled={saving || selectedCVsData.length === 0}
                        className="flex-1 py-3 px-6 bg-[#167ABC] rounded-xl text-white text-base font-semibold font-['Inter'] hover:bg-[#126296] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                        {saving ? (
                            <>
                                <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <circle cx="8" cy="8" r="6" stroke="white" strokeWidth="2" strokeDasharray="20 10" />
                                </svg>
                                Enregistrement...
                            </>
                        ) : "Confirmer"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;
