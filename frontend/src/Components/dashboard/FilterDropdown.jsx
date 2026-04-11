import React, { useState } from 'react';

const FilterDropdown = ({ selectedDepts, toggleDept, selectedRoles, toggleRole }) => {
    const [departmentsOpen, setDepartmentsOpen] = useState(true);
    const [postesOpen, setPostesOpen] = useState(true);

    const departments = [
        "RH",
        "Finance",
        "R&D",
        "Marketing",
        "IT",
        "Commercial"
    ];

    const postes = [
        "Manager",
        "Developer",
        "Designer",
        "RH Specialist",
        "Analyst"
    ];

    return (
        <div className="absolute top-12 left-0 z-50 w-72 p-5 bg-zinc-50 rounded-xl shadow-xl flex flex-col justify-start items-start gap-2.5 border border-zinc-200">
            <div className="self-stretch flex flex-col justify-start items-start">
                <div className="w-full text-zinc-900 text-lg font-medium font-['Inter'] leading-7 mb-2">Membres de l'équipe</div>
            </div>

            {/* Departments Section */}
            <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div
                    className="self-stretch flex justify-between items-center cursor-pointer"
                    onClick={() => setDepartmentsOpen(!departmentsOpen)}
                >
                    <div className="text-zinc-600 text-base font-medium font-['Inter'] leading-6">Départements</div>
                    <div className={`transform transition-transform ${departmentsOpen ? 'rotate-0' : '-rotate-90'}`}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.6673 5.66683L8.00065 10.3335L3.33398 5.66683" stroke="#A1A1AA" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>

                {departmentsOpen && (
                    <div className="self-stretch pl-1 flex flex-col gap-2">
                        {departments.map((dept) => (
                            <div key={dept} className="flex items-center gap-3 cursor-pointer" onClick={() => toggleDept(dept)}>
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 rounded border-zinc-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                    checked={selectedDepts.has(dept)}
                                    onChange={() => { }} // Controlled by onClick on parent
                                />
                                <div className="text-zinc-600 text-sm font-medium font-['Inter'] leading-6">{dept === 'RH' ? 'Human Resources' : dept}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="w-full h-px bg-zinc-200 my-1"></div>

            {/* Postes Section */}
            <div className="self-stretch flex flex-col justify-start items-start gap-2">
                <div
                    className="self-stretch flex justify-between items-center cursor-pointer"
                    onClick={() => setPostesOpen(!postesOpen)}
                >
                    <div className="text-zinc-600 text-base font-medium font-['Inter'] leading-6">Postes</div>
                    <div className={`transform transition-transform ${postesOpen ? 'rotate-0' : '-rotate-90'}`}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12.6673 5.66683L8.00065 10.3335L3.33398 5.66683" stroke="#A1A1AA" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>

                {postesOpen && (
                    <div className="self-stretch pl-1 flex flex-col gap-2">
                        {postes.map((poste) => (
                            <div key={poste} className="flex items-center gap-3 cursor-pointer" onClick={() => toggleRole(poste)}>
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 rounded border-zinc-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                    checked={selectedRoles.has(poste)}
                                    onChange={() => { }} // Controlled by onClick on parent
                                />
                                <div className="text-zinc-600 text-sm font-medium font-['Inter'] leading-6">{poste}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FilterDropdown;
