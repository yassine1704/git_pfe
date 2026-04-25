import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import NumericStepper from '../dashboard/NumericStepper';
import img1 from '../../assets/images/1.png';
import img2 from '../../assets/images/2.png';
import img3 from '../../assets/images/3.png';

const API_URL = import.meta.env.VITE_API_URL;

const PartnershipList = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState('Partenariat université');
    const [investmentTab, setInvestmentTab] = useState('Achat');
    const [selectedProject, setSelectedProject] = useState(null);
    const [investmentValue, setInvestmentValue] = useState(1000);
    const [progressValue, setProgressValue] = useState(0);
    const [loading, setLoading] = useState(false);
    const [statsData] = useState({
        totalInvested: 10000,
        level: 2,
        progress: 20,
        nextLevelCost: 20000
    });

    const getToken = () => localStorage.getItem('token') || sessionStorage.getItem('token');

    useEffect(() => {
        const fetchPartnership = async () => {
            try {
                const res = await fetch(`${API_URL}/api/rd/partnerships`, {
                    headers: { Authorization: `Bearer ${getToken()}` }
                });
                const data = await res.json();
                if (data.success && data.data?.length) {
                    const p = data.data.find(x => x.type === selected);
                    if (p) {
                        setInvestmentValue(p.stats?.quarterlyInvestment || 1000);
                        setProgressValue(p.progress || 0);
                    }
                }
            } catch (err) {
                console.error('Erreur chargement partenariats:', err);
            }
        };
        fetchPartnership();
    }, [selected]);

    const handleConfirm = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API_URL}/api/rd/partnerships`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${getToken()}`
                },
                body: JSON.stringify({
                    name: selectedProject || selected,
                    type: selected,
                    isActive: true,
                    progress: progressValue,
                    stats: {
                        ...statsData,
                        quarterlyInvestment: investmentValue
                    }
                })
            });
            const data = await res.json();
            if (data.success) {
                toast.success(`Partenariat "${selected}" confirmé !`);
            } else {
                throw new Error(data.message);
            }
        } catch (err) {
            toast.error(err.message || 'Erreur lors de la confirmation');
        } finally {
            setLoading(false);
        }
    };

    const partnerships = [
        'Partenariat université',
        'Partenariat laboratoire de recherche',
        'Incubation de start-up',
        'Partenariat des startups',
        'Investissement dans des startups'
    ];

    const universityProjects = [
        { id: 1, name: 'Hack the Planet', cost: '20 000', img: img1 },
        { id: 2, name: 'Code for Good', cost: '20 000', img: img2 },
        { id: 3, name: 'AI Challenge', cost: '20 000', img: img3 },
    ];
    const labProjects = [
        { id: 1, name: 'Thèse en IoT', cost: '20 000', img: img1 },
        { id: 2, name: 'Thèse en IA', cost: '20 000', img: img2 },
        { id: 3, name: 'Thèse en Blockchain', cost: '20 000', img: img3 },
    ];
    const startupProjects = [
        { id: 1, name: 'Startup 1', cost: '20 000', img: img1 },
        { id: 2, name: 'Startup 2', cost: '20 000', img: img2 },
        { id: 3, name: 'Startup 3', cost: '20 000', img: img3 },
    ];

    const stats = [
        { label: 'Investissement du Trimestre:', value: `${investmentValue.toLocaleString()} DA`, isHighlight: true },
        { label: 'Investissement total', value: `${statsData.totalInvested.toLocaleString()} DA` },
        { label: 'Niveau', value: statsData.level.toString() },
        { label: 'Progression niveau suivant', value: `${statsData.progress}%` },
        { label: 'Coût du passage niveau suivant', value: `${statsData.nextLevelCost.toLocaleString()} DA`, isLast: true },
    ];

    const getProjectsForType = () => {
        if (selected === 'Partenariat université') return universityProjects;
        if (selected === 'Partenariat laboratoire de recherche') return labProjects;
        return startupProjects;
    };

    return (
        <div className="w-full self-stretch p-4 sm:p-7 bg-[#fefce8] rounded-2xl flex flex-col gap-4 shadow-sm border border-yellow-100">
            <h2 className="text-black text-2xl sm:text-3xl font-bold">Liste des partenariats</h2>

            <div className="flex-1 px-4 sm:px-5 py-4 bg-gray-50/50 rounded-xl flex flex-col gap-4 border border-gray-100">

                {/* Selector */}
                <div className="relative z-20">
                    <div className="flex items-center gap-1 mb-1">
                        <span className="text-[#4E4926] font-semibold text-sm">Type du Partenariat</span>
                        <InfoIcon />
                    </div>
                    <div
                        onClick={() => setIsOpen(!isOpen)}
                        className="h-12 px-3 bg-white rounded-xl border border-gray-200 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors shadow-sm"
                    >
                        <span className="text-gray-900 text-sm font-medium">{selected}</span>
                        <div className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                            <ChevronIcon color="#746D38" />
                        </div>
                    </div>
                    {isOpen && (
                        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-30">
                            {partnerships.map(item => (
                                <div key={item} onClick={() => { setSelected(item); setIsOpen(false); setSelectedProject(null); }}
                                    className={`px-4 py-3 rounded-lg cursor-pointer transition-all text-sm ${selected === item ? 'bg-yellow-50 text-[#4E4926] font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                                    {item}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Investment tabs for startup option */}
                {selected === 'Investissement dans des startups' && (
                    <div className="flex border-b border-gray-100 gap-4">
                        {['Achat', 'Simple prise de participation'].map(tab => (
                            <div key={tab} onClick={() => setInvestmentTab(tab)}
                                className={`py-1.5 cursor-pointer text-sm font-medium transition-all ${investmentTab === tab ? 'border-b-2 border-[#746D38] text-[#746D38]' : 'text-gray-400'}`}>
                                {tab}
                            </div>
                        ))}
                    </div>
                )}

                {/* Project Grid */}
                <ProjectGrid
                    projects={getProjectsForType()}
                    selected={selectedProject}
                    onSelect={setSelectedProject}
                />

                {/* Stats */}
                <StatsTable stats={stats} />

                {/* Infos + Progress */}
                <div className="bg-white p-4 rounded-xl border border-gray-100 flex flex-col gap-4">
                    {selected === 'Partenariat laboratoire de recherche' && (
                        <div className="flex flex-col gap-2">
                            <div className="text-gray-700 text-sm font-medium">Pertinence</div>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <svg key={i} width="22" height="22" viewBox="0 0 24 24" fill="none">
                                        <path d="M9.15 5.41c1.27-2.27 1.9-3.41 2.85-3.41s1.58 1.14 2.85 3.41l.33.59c.36.64.54.96.82 1.18.28.21.63.29 1.33.45l.64.14c2.46.56 3.69.84 3.98 1.78.3.94-.54 1.92-2.22 3.88l-.43.51c-.48.55-.72.83-.83 1.18-.1.34-.07.72 0 1.46l.07.68c.25 2.61.38 3.92-.39 4.5-.76.58-1.91.05-4.21-1.01l-.6-.27c-.65-.3-1-.45-1.33-.45s-.68.15-1.33.45l-.6.27c-2.3 1.06-3.45 1.59-4.21 1.01-.77-.58-.64-1.89-.39-4.5l.07-.68c.07-.74.1-1.12 0-1.46-.1-.34-.34-.62-.82-1.18l-.43-.51c-1.68-1.96-2.52-2.94-2.22-3.88.29-.94 1.52-1.22 3.98-1.78l.64-.14c.7-.16 1.05-.24 1.33-.45.28-.22.46-.54.82-1.18l.33-.59z"
                                            fill={i <= 3 ? "#746D38" : "#E4E4E7"} />
                                    </svg>
                                ))}
                            </div>
                        </div>
                    )}
                    <ProgressSection
                        label="Niveau d'avancement"
                        duration="Durée : 5 Trimestres"
                        value={progressValue}
                        onChange={setProgressValue}
                    />
                </div>

                {/* Investment Input */}
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-1">
                        <span className="text-[#4E4926] font-semibold text-sm">Votre Investissement</span>
                        <InfoIcon />
                    </div>
                    <div className="h-12 px-3 bg-white rounded-xl border border-gray-200 flex items-center shadow-sm">
                        <NumericStepper
                            value={investmentValue}
                            onChange={setInvestmentValue}
                            placeholder="Prix"
                            step={100}
                            variant="gold"
                        />
                    </div>
                    <p className="text-gray-400 text-xs">Valeur précédente : <span className="font-bold text-[#746D38]">1 000 DA</span></p>
                </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button className="sm:w-1/3 px-6 py-3.5 bg-white rounded-2xl border border-[#746D38] text-[#746D38] font-semibold hover:bg-yellow-50 transition-colors">
                    Annuler
                </button>
                <button
                    onClick={handleConfirm}
                    disabled={loading}
                    className={`flex-1 px-6 py-3.5 bg-[#c2b45a] text-[#3e3a1f] rounded-2xl font-semibold hover:bg-[#b5a642] transition-colors shadow-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Traitement...' : 'Confirmer'}
                </button>
            </div>
        </div>
    );
};

// ---- Sub-components ----

const ProjectGrid = ({ projects, selected, onSelect }) => (
    <div className="flex flex-col sm:flex-row gap-3 overflow-x-auto pb-1">
        {projects.map(p => (
            <div key={p.id} onClick={() => onSelect(p.name)} className="flex-1 min-w-[140px] flex flex-col gap-2 cursor-pointer">
                <div className={`h-36 relative rounded-xl overflow-hidden transition-all ${selected === p.name ? 'ring-4 ring-[#746D38] ring-offset-1' : 'border border-gray-200'}`}>
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2">
                        {selected === p.name
                            ? <div className="w-5 h-5 rounded-full bg-white border-2 border-[#746D38] flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-[#746D38]" /></div>
                            : <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-300" />}
                    </div>
                </div>
                <div className="text-gray-900 text-sm font-bold line-clamp-1">{p.name}</div>
                <div className="text-gray-500 text-xs">Coût: <span className="font-medium">{p.cost}</span></div>
            </div>
        ))}
    </div>
);

const StatsTable = ({ stats }) => (
    <div className="flex flex-col rounded-xl overflow-hidden border border-gray-100 shadow-sm">
        <div className="p-3 bg-[#b5a642] flex justify-between items-center">
            <span className="text-white text-base font-bold">Statistiques partenariat</span>
        </div>
        {stats.map((stat, i) => (
            <div key={i} className={`p-3 flex justify-between items-center border-b border-gray-50 ${stat.isHighlight ? 'bg-[#fefce8]' : i % 2 !== 0 ? 'bg-white' : 'bg-[#fefce8]/30'} ${stat.isLast ? 'border-b-0' : ''}`}>
                <span className="text-gray-700 text-sm font-semibold">{stat.label}</span>
                <span className="text-[#92812d] text-sm font-bold whitespace-nowrap">{stat.value}</span>
            </div>
        ))}
    </div>
);

const ProgressSection = ({ label, duration, value, onChange }) => (
    <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
            <div className="text-gray-900 text-sm font-medium">{label}</div>
            <div className="px-2 py-0.5 bg-yellow-100 rounded-full text-gray-700 text-xs">{duration}</div>
        </div>
        <div className="relative h-4">
            <input type="range" min="0" max="100" value={value} onChange={e => onChange(parseInt(e.target.value))}
                className="absolute inset-0 w-full opacity-0 cursor-pointer z-10" />
            <div className="w-full h-1 bg-gray-200 rounded-full absolute top-1/2 -translate-y-1/2" />
            <div className="absolute top-1/2 -translate-y-1/2 h-1 bg-[#746D38] rounded-full" style={{ width: `${value}%` }} />
            <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-[#746D38] rounded-full shadow-sm" style={{ left: `calc(${value}% - 8px)` }} />
        </div>
        <div className="flex justify-between text-gray-400 text-xs px-1 select-none">
            <span>0%</span><span>20%</span><span>50%</span><span>80%</span><span>100%</span>
        </div>
    </div>
);

const InfoIcon = () => (
    <svg width="16" height="16" viewBox="0 0 17 17" fill="none" className="flex-shrink-0">
        <circle cx="8.5" cy="8.5" r="7" stroke="#4E4926" strokeWidth="1.5" />
        <path d="M8.5 12V7.8" stroke="#4E4926" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8.5" cy="5.8" r="0.7" fill="#4E4926" />
    </svg>
);

const ChevronIcon = ({ color }) => (
    <svg width="20" height="20" viewBox="0 0 23 23" fill="none">
        <path d="M19.09 8.58L12.84 14.83a1.9 1.9 0 0 1-2.69 0L3.91 8.58" stroke={color} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default PartnershipList;
