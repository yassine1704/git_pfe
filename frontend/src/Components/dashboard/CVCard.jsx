import React from 'react';

const CVCard = ({ cv, expanded, onToggle, onSelect }) => {
    return (
        <div className={`flex items-center self-stretch bg-white mb-2.5 rounded-[14px] transition-all duration-300 ${cv.isSelected ? 'border border-solid border-[#126296]' : ''}`}>
            {cv.image ? (
                <img
                    src={cv.image}
                    className="w-[114px] h-[122px] object-fill rounded-[14px] shrink-0"
                    alt={`${cv.name} photo`}
                />
            ) : (
                <div className="w-[114px] h-[122px] bg-zinc-200 flex items-center justify-center rounded-[14px] shrink-0">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="#A1A1AA" />
                    </svg>
                </div>
            )}
            <div className="flex flex-1 flex-col py-2.5 gap-2.5 min-w-0">
                <div className="flex flex-col self-stretch mx-2.5 gap-1 min-w-0">
                    {/* Name */}
                    <div className="flex flex-col items-start self-stretch pb-[1px]">
                        <span className="text-[#041826] text-sm font-bold">
                            {cv.name}
                        </span>
                    </div>

                    {/* Role */}
                    <div className="flex items-center self-stretch">
                        <div className="flex flex-col shrink-0 items-start pb-[1px]">
                            <span className="text-zinc-700 text-xs font-bold mr-1">
                                Poste :
                            </span>
                        </div>
                        <span className="text-zinc-700 text-xs">
                            {cv.role}
                        </span>
                    </div>

                    {/* Competency Level */}
                    <div className="flex flex-col items-start self-stretch pr-[30px] gap-[3px]">
                        <div className="flex justify-between items-center self-stretch">
                            <span className="text-zinc-700 text-[8px] font-medium">
                                Niveau de compétence
                            </span>
                            <span className="text-zinc-700 text-[8px] font-bold">
                                {`${cv.competencyLevel}%`}
                            </span>
                            <div className="w-[86px] h-[11px]"></div>
                        </div>
                        <div className="w-full bg-zinc-200 rounded-[5980px] h-[7px] overflow-hidden">
                            <div
                                className="bg-[#167ABC] h-full rounded-[5980px]"
                                style={{ width: `${cv.competencyLevel}%` }}
                            >
                            </div>
                        </div>
                    </div>
                    {/* Expanded Content */}
                    {expanded && (
                        <div className="flex flex-col gap-1.5 mt-2">
                            <div className="flex flex-wrap justify-between items-center self-stretch gap-x-1">
                                <span className="text-zinc-700 text-[9px] sm:text-[10px] xl:text-xs font-bold uppercase tracking-tighter">Email professionnel :</span>
                                <span className="text-zinc-700 text-[10px] sm:text-xs truncate max-w-[140px]">{cv.email}</span>
                            </div>
                            <div className="flex flex-wrap justify-between items-center self-stretch gap-x-1">
                                <span className="text-zinc-700 text-[9px] sm:text-[10px] xl:text-xs font-bold uppercase tracking-tighter">Numéro de téléphone :</span>
                                <span className="text-zinc-700 text-[10px] sm:text-xs">{cv.phone}</span>
                            </div>
                            <div className="flex flex-wrap justify-between items-center self-stretch gap-x-1">
                                <span className="text-zinc-700 text-[9px] sm:text-[10px] xl:text-xs font-bold uppercase tracking-tighter">Lieu de résidence :</span>
                                <span className="text-zinc-700 text-[10px] sm:text-xs truncate max-w-[140px]">{cv.location}</span>
                            </div>

                            {/* Formations */}
                            <div className="mt-1">
                                <span className="text-zinc-700 text-xs font-bold">Formations:</span>
                                <div className="flex flex-wrap justify-between items-center self-stretch pl-2 gap-x-2">
                                    <span className="text-zinc-700 text-xs">Nom du diplôme</span>
                                    <span className="text-zinc-700 text-xs">{cv.education?.degree}</span>
                                </div>
                                <div className="flex flex-wrap justify-between items-center self-stretch pl-2 gap-x-2">
                                    <span className="text-zinc-700 text-xs">Établissement</span>
                                    <span className="text-zinc-700 text-xs">{cv.education?.school}</span>
                                </div>
                                <div className="flex flex-wrap justify-between items-center self-stretch pl-2 gap-x-2">
                                    <span className="text-zinc-700 text-xs">Années d’étude</span>
                                    <span className="text-zinc-700 text-xs whitespace-nowrap">{cv.education?.years}</span>
                                </div>
                            </div>

                            {/* Experience */}
                            <div className="mt-1">
                                <span className="text-zinc-700 text-xs font-bold">Expériences professionnelles :</span>
                                <div className="flex justify-between items-center self-stretch pl-2">
                                    <span className="text-zinc-700 text-xs">Nom de l’entreprise :</span>
                                    <span className="text-zinc-700 text-xs">{cv.experience?.company}</span>
                                </div>
                                <div className="flex justify-between items-center self-stretch pl-2">
                                    <span className="text-zinc-700 text-xs">Dates</span>
                                    <span className="text-zinc-700 text-xs">{cv.experience?.dates}</span>
                                </div>
                            </div>

                            {/* Languages */}
                            <div className="mt-1">
                                <span className="text-zinc-700 text-xs font-bold">Langues</span>
                                {cv.languages && cv.languages.map((lang, index) => (
                                    <div key={index} className="flex justify-between items-center self-stretch pl-2">
                                        <span className="text-zinc-700 text-xs">{lang.name}</span>
                                        <span className="text-zinc-700 text-xs">{lang.level}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end self-stretch mt-auto pr-2 pb-2">
                    <div className="flex flex-wrap justify-end items-center gap-2">
                        <button
                            className="bg-zinc-300 py-1.5 px-3 rounded-[5px] hover:bg-zinc-400 transition-colors"
                            onClick={() => onToggle(cv.id)}
                        >
                            <span className="text-black text-[9px] font-bold whitespace-nowrap">
                                {expanded ? "Voir Moins" : "Voir Plus"}
                            </span>
                        </button>
                        <button
                            className="bg-[#167ABC] py-1.5 px-3 rounded-[5px] hover:bg-[#126296] transition-colors"
                            onClick={() => onSelect(cv.id)}
                        >
                            <span className="text-white text-[9px] font-bold whitespace-nowrap">
                                {cv.isSelected ? "Désélectionner" : "Sélectionner"}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CVCard;
