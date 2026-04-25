import React, { useState, useEffect } from 'react';
import NumericStepper from './NumericStepper';
import CVCard from './CVCard';
import ConfirmationModal from './ConfirmationModal';
import InternalTalentManagement from './InternalTalentManagement';

const DecisionPanel = () => {
    // State management
    const [departmentOpen, setDepartmentOpen] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    const confirmModal = () => {
        console.log("Confirmed!");
        setIsModalOpen(false);
    };

    const resetAll = () => {
        setEffectif(0);
        setSalaire(0);
        setBudgetSourcing(100);
        setFormations('');
        setSelectedSourcing('');
        setSelectedDept('');
        setSelectedCVs({});
        setQualifications({ 'exprimente': false, 'non-exprimente': false, 'junior': false, 'senior': false });
        setGenres({ 'femme': false, 'homme': false, 'autre': false });
        setAge('');
        setExpandedCV({});
    };
    const [activeTab, setActiveTab] = useState('recrutement');
    const [expandedCV, setExpandedCV] = useState({});
    const [selectedCVs, setSelectedCVs] = useState({
        'cv2': true,
        'cv3': true
    });

    // Numeric states
    const [effectif, setEffectif] = useState(0);
    const [salaire, setSalaire] = useState(0);
    const [budgetSourcing, setBudgetSourcing] = useState(100);
    const [formations, setFormations] = useState('');

    const sourcingOptions = [
        "Universités locales",
        "Universités nationales",
        "Centres de formation",
        "Des forums de recrutement régionaux.",
        "Des programmes de stages",
        "Recrutement libre",
        "Concurrents"
    ];
    const [selectedSourcing, setSelectedSourcing] = useState("");
    const [isSourcingDropdownOpen, setIsSourcingDropdownOpen] = useState(false);

    // Filter states
    const [qualifications, setQualifications] = useState({
        'exprimente': false,
        'non-exprimente': false,
        'junior': false,
        'senior': false
    });
    const [genres, setGenres] = useState({
        'femme': false,
        'homme': false,
        'autre': false
    });
    const [age, setAge] = useState('');
    const [isQualOpen, setIsQualOpen] = useState(true);
    const [isGenreOpen, setIsGenreOpen] = useState(true);

    const toggleQualification = (qual) => {
        setQualifications(prev => ({
            ...prev,
            [qual]: !prev[qual]
        }));
    };

    const toggleGenre = (genre) => {
        setGenres(prev => ({
            ...prev,
            [genre]: !prev[genre]
        }));
    };

    const departments = [
        "Département Human-resources",
        "Département Finance",
        "Département R&D",
        "Département Sales",
        "Département Marketing",
        "Département Production"
    ];
    const [selectedDept, setSelectedDept] = useState("");
    const [isDeptDropdownOpen, setIsDeptDropdownOpen] = useState(false);

    const cvList = [
        {
            id: 'cv1',
            name: 'Lucien Montague',
            role: 'Lorem',
            competencyLevel: 50,
            age: 25,
            genre: 'femme',
            qualification: 'exprimente',
            email: 'Lorem234@gmail.com',
            phone: '12345622',
            location: "Sfax -Gremda , à 100 km de l'entreprise]",
            education: {
                degree: 'Lorem Ipsum',
                school: 'Lorem Ipsum',
                years: '(jan, 2024 – nov, 2024)'
            },
            experience: {
                company: 'Lorem Ipsum',
                dates: '(jan, 2024 – nov, 2024)'
            },
            languages: [
                { name: 'Français', level: 'Niveau' },
                { name: 'Anglais', level: 'Niveau' }
            ]
        },
        {
            id: 'cv2',
            name: 'Elodie Dubois',
            role: 'Lorem',
            competencyLevel: 80,
            age: 30,
            genre: 'femme',
            qualification: 'senior',
            email: 'elodie.d@gmail.com',
            phone: '98765432',
            location: "Paris, France",
            education: {
                degree: 'Master RH',
                school: 'Sorbonne',
                years: '(2020 – 2022)'
            },
            experience: {
                company: 'Tech Solutions',
                dates: '(2022 – Présent)'
            },
            languages: [
                { name: 'Français', level: 'Natif' },
                { name: 'Anglais', level: 'C1' }
            ]
        },
        {
            id: 'cv3',
            name: 'Lorem Montague',
            role: 'Lorem',
            competencyLevel: 50,
            age: 22,
            genre: 'homme',
            qualification: 'junior',
            email: 'lorem.m@gmail.com',
            phone: '11223344',
            location: "Lyon, France",
            education: {
                degree: 'Licence Eco',
                school: 'Lyon 2',
                years: '(2019 – 2022)'
            },
            experience: {
                company: 'StartUp Inc',
                dates: '(2023 – 2024)'
            },
            languages: [
                { name: 'Français', level: 'C2' },
                { name: 'Espagnol', level: 'B2' }
            ]
        }
    ];

    const [filteredCVs, setFilteredCVs] = useState([]);

    const handleSearch = () => {
        const activeQuals = Object.keys(qualifications).filter(key => qualifications[key]);
        const activeGenres = Object.keys(genres).filter(key => genres[key]);

        const filtered = cvList.filter(cv => {
            const matchesAge = age === '' || cv.age.toString() === age;
            const matchesQual = activeQuals.length === 0 || activeQuals.includes(cv.qualification);
            const matchesGenre = activeGenres.length === 0 || activeGenres.includes(cv.genre);
            return matchesAge && matchesQual && matchesGenre;
        });
        setFilteredCVs(filtered);
    };

    useEffect(() => {
        handleSearch();
    }, [qualifications, genres, age]);

    const toggleCV = (cvId) => {
        setExpandedCV(prev => ({
            ...prev,
            [cvId]: !prev[cvId]
        }));
    };

    const toggleSelection = (cvId) => {
        setSelectedCVs(prev => ({
            ...prev,
            [cvId]: !prev[cvId]
        }));
    };

    const noCriteria = age === '' && !Object.values(qualifications).some(v => v) && !Object.values(genres).some(v => v);

    return (
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 w-full h-full flex flex-col">
            <div className="flex flex-col items-start self-stretch gap-6">
                <h1 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-gray-900 break-words">
                    Vos décisions : Département Human-resources
                </h1>
                <div className="flex flex-col gap-6 self-stretch">
                    {/* Tabs */}
                    <div className="self-stretch p-[5px] bg-white rounded-2xl flex flex-row items-center gap-1.5 overflow-x-auto no-scrollbar">
                        <div
                            className={`flex flex-1 shrink-0 min-w-fit px-4 py-2 flex-col items-center justify-center rounded-2xl cursor-pointer transition-all duration-200 shadow-[0px_1.195px_2.39px_0px_rgba(0,0,0,0.05)] ${activeTab === 'recrutement'
                                ? 'bg-[#167ABC]'
                                : 'bg-transparent hover:bg-gray-50'
                                }`}
                            onClick={() => setActiveTab('recrutement')}>
                            <div className={`text-center whitespace-nowrap text-[10px] sm:text-[11px] lg:text-xs xl:text-sm leading-7 font-['Inter'] ${activeTab === 'recrutement' ? 'text-white font-semibold' : 'text-gray-500 font-medium'
                                }`}>
                                Recrutement des collaborateurs externes
                            </div>
                        </div>
                        <div
                            className={`flex flex-1 shrink-0 min-w-fit px-4 py-2 flex-col items-center justify-center rounded-2xl cursor-pointer transition-all duration-200 shadow-[0px_1.195px_2.39px_0px_rgba(0,0,0,0.05)] ${activeTab === 'gestion'
                                ? 'bg-[#167ABC]'
                                : 'bg-transparent hover:bg-gray-50'
                                }`}
                            onClick={() => setActiveTab('gestion')}>
                            <div className={`text-center whitespace-nowrap text-[10px] sm:text-[11px] lg:text-xs xl:text-sm leading-7 font-['Inter'] ${activeTab === 'gestion' ? 'text-white font-semibold' : 'text-gray-500 font-medium'
                                }`}>
                                Gestion des talents en interne
                            </div>
                        </div>
                    </div>


                    {activeTab === 'recrutement' && (
                        <div className="flex flex-col gap-6 self-stretch">
                            {/* Effectif & Salaire */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-zinc-800 text-lg font-bold">
                                            {"Effectif"}
                                        </span>
                                        <InfoIcon />
                                    </div>
                                    <div className="flex-1 bg-white h-[48px] rounded-xl border border-gray-100 shadow-sm overflow-hidden flex items-center">
                                        <NumericStepper
                                            value={effectif}
                                            onChange={setEffectif}
                                            placeholder="Effectif"
                                            step={1}
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-zinc-800 text-lg font-bold">
                                            {"Salaire"}
                                        </span>
                                        <InfoIcon />
                                    </div>
                                    <div className="flex-1 bg-white h-[48px] rounded-xl border border-gray-100 shadow-sm overflow-hidden flex items-center">
                                        <NumericStepper
                                            value={salaire}
                                            onChange={setSalaire}
                                            placeholder="Salaire"
                                            step={100}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Formations */}
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-zinc-800 text-lg font-bold">
                                        {"Formations"}
                                    </span>
                                    <InfoIcon />
                                </div>
                                <div className="flex flex-col items-start bg-white h-[48px] rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all w-full overflow-hidden">
                                    <input
                                        type="text"
                                        value={formations}
                                        onChange={(e) => setFormations(e.target.value)}
                                        placeholder="Formations"
                                        className="w-full bg-transparent border-none outline-none text-zinc-900 text-base p-3 placeholder:text-zinc-300"
                                    />
                                </div>
                            </div>

                            {/* Sourcing & Budget */}
                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end self-stretch w-full">
                                <div className="flex-[2] flex flex-col gap-2">
                                    <div className="flex items-center gap-1.5 min-h-[28px]">
                                        <span className="text-zinc-800 text-sm sm:text-base xl:text-lg font-bold">
                                            Sourcing des compétences
                                        </span>
                                        <InfoIcon />
                                    </div>
                                    <div
                                        className="flex justify-between items-center bg-white h-[48px] px-4 rounded-xl border border-zinc-200 shadow-sm hover:shadow-md transition-all cursor-pointer relative"
                                        onClick={() => setIsSourcingDropdownOpen(!isSourcingDropdownOpen)}
                                    >
                                        <span className={`text-base truncate ${selectedSourcing ? 'text-zinc-800' : 'text-zinc-300'}`}>
                                            {selectedSourcing || "Effectif"}
                                        </span>
                                        <ChevronIcon open={isSourcingDropdownOpen} />

                                        {isSourcingDropdownOpen && (
                                            <div className="absolute top-[calc(100%+8px)] left-0 w-full lg:w-96 max-h-64 p-2 bg-white rounded-2xl shadow-[0px_2px_4px_-2px_rgba(0,0,0,0.10)] shadow-md flex flex-col justify-start items-start gap-0.5 z-50 overflow-y-auto">
                                                {sourcingOptions.map((option) => (
                                                    <div
                                                        key={option}
                                                        className="self-stretch px-2 py-1.5 rounded-lg flex justify-start items-center hover:bg-zinc-100 transition-colors"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedSourcing(option);
                                                            setIsSourcingDropdownOpen(false);
                                                        }}
                                                    >
                                                        <div className="flex-1 justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-5">
                                                            {option}
                                                        </div>
                                                        {selectedSourcing === option && (
                                                            <div data-svg-wrapper className="relative">
                                                                <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M0.5 4.78296L5.64286 9.06592L12.5 0.5" stroke="black" strokeLinecap="round" />
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex-1 flex flex-col gap-2">
                                    <div className="flex items-center gap-1.5 min-h-[28px]">
                                        <span className="text-zinc-800 text-sm sm:text-base xl:text-lg font-bold whitespace-nowrap">
                                            Budget de sourcing
                                        </span>
                                        <InfoIcon />
                                    </div>
                                    <div className="flex bg-[#167ABC] h-[48px] px-4 rounded-xl shadow-sm hover:shadow-md transition-all items-center justify-between overflow-hidden">
                                        <input
                                            type="text"
                                            value={budgetSourcing}
                                            onChange={(e) => setBudgetSourcing(e.target.value.replace(/[^0-9]/g, ''))}
                                            className="bg-transparent border-none outline-none text-white text-base font-bold w-full"
                                            placeholder="0"
                                        />
                                        <WalletIcon />
                                    </div>
                                </div>
                            </div>

                            {/* Choix des compétences par département */}
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-zinc-800 text-lg font-bold">
                                        {"Choix des compétences par département"}
                                    </span>
                                    <InfoIcon />
                                </div>
                                <div className="flex flex-col bg-white p-5 gap-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all w-full">
                                    <div
                                        className="flex justify-between items-center bg-white h-[48px] px-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all w-full cursor-pointer relative"
                                        onClick={() => setIsDeptDropdownOpen(!isDeptDropdownOpen)}
                                    >
                                        <span className="text-[#11181C] text-sm truncate">
                                            {selectedDept}
                                        </span>
                                        <ChevronIcon open={isDeptDropdownOpen} />

                                        {isDeptDropdownOpen && (
                                            <div className="absolute top-[calc(100%+8px)] left-0 w-full p-2 bg-white rounded-2xl shadow-[0px_2px_4px_-2px_rgba(0,0,0,0.10)] shadow-md flex flex-col justify-start items-start gap-0.5 z-50 max-h-60 overflow-y-auto">
                                                {departments.map((dept) => (
                                                    <div
                                                        key={dept}
                                                        className="self-stretch px-2 py-1.5 rounded-lg flex justify-start items-center hover:bg-zinc-100 transition-colors"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedDept(dept);
                                                            setIsDeptDropdownOpen(false);
                                                        }}
                                                    >
                                                        <div className="flex-1 justify-start text-zinc-800 text-sm font-normal font-['Inter'] leading-5">
                                                            {dept}
                                                        </div>
                                                        {selectedDept === dept && (
                                                            <div data-svg-wrapper className="relative">
                                                                <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <path d="M0.5 4.78296L5.64286 9.06592L12.5 0.5" stroke="black" strokeLinecap="round" />
                                                                </svg>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-[40%_1fr] xl:grid-cols-[35%_1fr] gap-4 bg-zinc-100 p-2 sm:p-4 rounded-xl items-start w-full overflow-hidden">
                                        {/* Filters */}
                                        <div className="flex flex-col bg-neutral-50 p-4 gap-6 rounded-xl w-full sticky top-0 min-w-0">

                                            {/* Qualification */}
                                            <div className="flex flex-col gap-2">
                                                <div
                                                    className="flex items-center justify-between cursor-pointer"
                                                    onClick={() => setIsQualOpen(!isQualOpen)}
                                                >
                                                    <span className="text-zinc-700 text-base font-bold">Qualification</span>
                                                    <SmallChevronIcon open={isQualOpen} />
                                                </div>
                                                {isQualOpen && (
                                                    <div className="flex flex-col gap-2 pl-1 overflow-visible transition-all duration-300">
                                                        <div className="flex items-center gap-2 cursor-pointer w-full" onClick={() => toggleQualification('exprimente')}>
                                                            <div className="shrink-0 scale-90 origin-left">
                                                                {qualifications['exprimente'] ? <CheckboxCheckedIcon /> : <CheckboxEmptyIcon />}
                                                            </div>
                                                            <span className="text-zinc-700 text-[10px] sm:text-[11px] xl:text-xs font-medium whitespace-nowrap overflow-visible">Expérimenté</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 cursor-pointer w-full" onClick={() => toggleQualification('non-exprimente')}>
                                                            <div className="shrink-0 scale-90 origin-left">
                                                                {qualifications['non-exprimente'] ? <CheckboxCheckedIcon /> : <CheckboxEmptyIcon />}
                                                            </div>
                                                            <span className="text-zinc-700 text-[10px] sm:text-[11px] xl:text-xs font-medium whitespace-nowrap overflow-visible">Non Expérimenté</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Genre */}
                                            <div className="flex flex-col gap-2">
                                                <div
                                                    className="flex items-center justify-between cursor-pointer"
                                                    onClick={() => setIsGenreOpen(!isGenreOpen)}
                                                >
                                                    <span className="text-zinc-700 text-base font-bold">Genre</span>
                                                    <SmallChevronIcon open={isGenreOpen} />
                                                </div>
                                                {isGenreOpen && (
                                                    <div className="flex flex-col gap-2 pl-2 overflow-hidden transition-all duration-300">
                                                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => toggleGenre('femme')}>
                                                            {genres['femme'] ? <CheckboxCheckedIcon /> : <CheckboxEmptyIcon />}
                                                            <span className="text-zinc-700 text-sm xl:text-base">Femme</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => toggleGenre('homme')}>
                                                            {genres['homme'] ? <CheckboxCheckedIcon /> : <CheckboxEmptyIcon />}
                                                            <span className="text-zinc-700 text-sm xl:text-base">Homme</span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Age */}
                                            <div className="flex flex-col gap-2">
                                                <span className="text-zinc-700 text-base font-bold">Age</span>
                                                <div className="bg-white w-full h-[45px] rounded-xl border border-gray-200 overflow-hidden px-4 shadow-sm hover:shadow-md transition-all">
                                                    <input
                                                        type="text"
                                                        value={age}
                                                        onChange={(e) => {
                                                            const val = e.target.value.replace(/[^0-9]/g, '');
                                                            setAge(val);
                                                        }}
                                                        placeholder="Age"
                                                        className="w-full h-full bg-transparent border-none outline-none text-zinc-900 text-base placeholder:text-zinc-300"
                                                    />
                                                </div>
                                            </div>

                                            <div
                                                className="flex items-center justify-center bg-blue-100 py-2.5 rounded-xl cursor-pointer hover:bg-blue-200 transition-colors shadow-sm mt-4"
                                                onClick={handleSearch}
                                            >
                                                <span className="text-[#167ABC] text-sm font-bold">Search</span>
                                            </div>
                                        </div>

                                        {/* CV List */}
                                        <div className="flex flex-col min-w-0 w-full gap-4 overflow-hidden">
                                            <div className="text-zinc-700 text-sm font-bold font-['Inter'] leading-5">Listes des CV</div>
                                            {noCriteria ? (
                                                <div className="w-full h-96 relative">
                                                    <div className="w-[85%] left-1/2 -translate-x-1/2 top-[167px] absolute text-center justify-center text-[#167ABC] text-[11px] sm:text-xs font-bold font-['Inter'] leading-5">
                                                        choisissez les critéres pour afficher les CV disponibles dans ce département
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-4">
                                                    {filteredCVs.map(cv => (
                                                        <CVCard
                                                            key={cv.id}
                                                            cv={{ ...cv, isSelected: selectedCVs[cv.id] }}
                                                            expanded={expandedCV[cv.id]}
                                                            onToggle={toggleCV}
                                                            onSelect={toggleSelection}
                                                        />
                                                    ))}
                                                    {filteredCVs.length === 0 && (
                                                        <div className="text-zinc-400 text-center py-10 italic">
                                                            Aucun CV ne correspond à vos critères.
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row items-center gap-4 w-full pt-6">
                                <button
                                    onClick={resetAll}
                                    className="flex-1 px-8 py-3 bg-white border-2 border-[#167ABC] text-[#167ABC] rounded-2xl hover:bg-blue-50 transition-colors font-bold text-base"
                                    type="button"
                                >
                                    Annuler
                                </button>
                                <button
                                    onClick={openModal}
                                    className="flex-1 px-8 py-3 bg-[#167ABC] text-white rounded-2xl hover:bg-blue-700 transition-colors font-bold text-base shadow-md"
                                    type="button"
                                >
                                    Confirmer
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'gestion' && (
                        <div className="w-full flex-1 min-h-0 flex flex-col">
                            <InternalTalentManagement />
                        </div>
                    )}
                </div>
            </div>

            <ConfirmationModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onConfirm={confirmModal}
                selectedCVsData={cvList.filter(cv => selectedCVs[cv.id])}
                departmentName={selectedDept}
                effectifRequested={effectif}
                salaire={salaire}
                formationsProp={formations}
                sourcing={selectedSourcing}
                budgetSourcing={budgetSourcing}
                selectedDeptFromPanel={selectedDept}
            />
        </div>
    );
};

const InfoIcon = () => (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8.5" cy="8.5" r="7.08" stroke="#167ABC" strokeWidth="1.53" />
        <path d="M8.5 12V7.79" stroke="#167ABC" strokeWidth="1.53" strokeLinecap="round" />
        <circle cx="8.5" cy="6.37" r="0.71" fill="#167ABC" />
    </svg>
);

const ChevronIcon = ({ open }) => (
    <svg
        width="23" height="23" viewBox="0 0 23 23" fill="none"
        className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M19.09 8.58L12.84 14.83c-.74.74-1.95.74-2.69 0L3.91 8.58" stroke="#167ABC" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const SmallChevronIcon = ({ open }) => (
    <svg
        width="16" height="16" viewBox="0 0 16 16" fill="none"
        className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M13.06 5.72L8.71 10.07a1 1 0 01-1.42 0L2.94 5.72" stroke="#71717A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CheckboxCheckedIcon = () => (
    <div className="shrink-0">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="9" fill="white" stroke="#D4D4D8" strokeWidth="2" />
            <circle cx="12" cy="12" r="5" fill="#167ABC" />
        </svg>
    </div>
);

const CheckboxEmptyIcon = () => (
    <div className="shrink-0">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="9" fill="white" stroke="#D4D4D8" strokeWidth="2" />
        </svg>
    </div>
);

const WalletIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="6" width="20" height="14" rx="3" stroke="white" strokeWidth="1.5" />
        <path d="M2 10h20" stroke="white" strokeWidth="1.5" />
        <path d="M16 15h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 3l4-1 8 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export default DecisionPanel;
