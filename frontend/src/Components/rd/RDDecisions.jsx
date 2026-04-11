import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import rdService from '../../api/rdService';
import DesignIllustration from './DesignIllustration';
import FunctionalitiesIllustration from './FunctionalitiesIllustration';
import NumericStepper from '../dashboard/NumericStepper';
import img1 from '../../assets/images/1.png';
import img2 from '../../assets/images/2.png';
import img3 from '../../assets/images/3.png';
import img4 from '../../assets/images/4.png';
import techImg from '../../assets/images/tech.png';
import embImg from '../../assets/images/emb.png';
import recImg from '../../assets/images/rec.png';
import designImg from '../../assets/images/design.png';
import fonImg from '../../assets/images/fon.png';

const RDDecisions = () => {
    const [activeMainTab, setActiveMainTab] = useState('Matériaux avancés');
    const [activeMaterialSubTab, setActiveMaterialSubTab] = useState('Emballages');
    const [activePartnershipTab, setActivePartnershipTab] = useState('Partenariats en collaboration');

    const [activeTechSubTab, setActiveTechSubTab] = useState('IoT (Internet des Objets)');
    const [gamme, setGamme] = useState('bas gamme');
    const [investmentType, setInvestmentType] = useState('Achat direct');

    const [selectedPackageGamme, setSelectedPackageGamme] = useState('bas gamme');
    const [selectedAttributes, setSelectedAttributes] = useState([]);
    const [materialInvestmentType, setMaterialInvestmentType] = useState('Achat via partenariat');

    const [selectedDesignGamme, setSelectedDesignGamme] = useState('bas gamme');
    const [designAttributes, setDesignAttributes] = useState([]);
    const [designInvestmentType, setDesignInvestmentType] = useState('Achat via partenariat');

    const [selectedFuncProduct, setSelectedFuncProduct] = useState('bas gamme');
    const [funcAttributes, setFuncAttributes] = useState([]);

    const [selectedPartnershipTypes, setSelectedPartnershipTypes] = useState([]);
    const [selectedPartnerships, setSelectedPartnerships] = useState([]);
    const [expandedDesignIds, setExpandedDesignIds] = useState([]);
    const [investment, setInvestment] = useState(1000);
    const [previousInvestment, setPreviousInvestment] = useState(1000);
    const [loading, setLoading] = useState(false);

    const getToken = () => localStorage.getItem('token') || sessionStorage.getItem('token');

    useEffect(() => {
        const fetchDecision = async () => {
            try {
                const data = await rdService.getDecisions();
                if (data.success && data.data?.length) {
                    const decision = data.data.find(d => d.tab === activeMainTab);
                    if (decision) {
                        setInvestment(decision.investment || 1000);
                        setPreviousInvestment(decision.investment || 1000);
                        if (decision.selections) {
                            if (activeMainTab === 'Matériaux avancés') {
                                setSelectedPackageGamme(decision.selections.gamme || 'bas gamme');
                                setSelectedAttributes(decision.selections.attributes || []);
                                setMaterialInvestmentType(decision.selections.investmentType || 'Achat via partenariat');
                            } else if (activeMainTab === 'Technologies') {
                                setGamme(decision.selections.gamme || 'bas gamme');
                                setInvestmentType(decision.selections.investmentType || 'Achat direct');
                            } else if (activeMainTab === 'Design') {
                                setSelectedDesignGamme(decision.selections.gamme || 'bas gamme');
                                setDesignAttributes(decision.selections.attributes || []);
                            } else if (activeMainTab === 'Fonctionnalités') {
                                setSelectedFuncProduct(decision.selections.gamme || 'bas gamme');
                                setFuncAttributes(decision.selections.attributes || []);
                            }
                        }
                    }
                }
            } catch (err) {
                console.error('Erreur chargement décisions R&D:', err);
            }
        };
        fetchDecision();
    }, [activeMainTab]);

    const handleConfirm = async () => {
        try {
            setLoading(true);
            const selections = {};
            if (activeMainTab === 'Matériaux avancés') {
                selections.gamme = selectedPackageGamme;
                selections.attributes = selectedAttributes;
                selections.investmentType = materialInvestmentType;
            } else if (activeMainTab === 'Technologies') {
                selections.gamme = gamme;
                selections.investmentType = investmentType;
            } else if (activeMainTab === 'Design') {
                selections.gamme = selectedDesignGamme;
                selections.attributes = designAttributes;
            } else if (activeMainTab === 'Fonctionnalités') {
                selections.gamme = selectedFuncProduct;
                selections.attributes = funcAttributes;
            }
            // Update previous investment after success
            setPreviousInvestment(investment);

            const data = await rdService.saveDecision({
                quarter: 1,
                tab: activeMainTab,
                investment,
                selections,
                partnershipType: selectedPartnershipTypes.join(', ')
            });
            if (data.success) {
                toast.success(`Décision R&D (${activeMainTab}) enregistrée !`);
            } else {
                throw new Error(data.message);
            }
        } catch (err) {
            toast.error(err.message || "Erreur lors de l'enregistrement");
        } finally {
            setLoading(false);
        }
    };

    const handleInvestmentChange = (e) => {
        const value = e.target.value.replace(/[^0-9]/g, '');
        setInvestment(value === '' ? '' : parseInt(value, 10));
    };
    const incrementInvestment = () => setInvestment(prev => (prev === '' ? 100 : prev + 100));
    const decrementInvestment = () => setInvestment(prev => (prev === '' ? 0 : Math.max(0, prev - 100)));

    const mainTabs = ['Technologies', 'Matériaux avancés', 'Design', 'Fonctionnalités'];
    const techSubTabs = ['IA (Intelligence Artificielle)', 'IoT (Internet des Objets)'];
    const materialSubTabs = ['Composant 1', 'Composant 2', 'Emballages'];

    const stats = [
        { label: 'Investissement du Trimestre:', value: `${(investment || 0).toLocaleString()} DA`, highlight: true },
        { label: 'Investissement total', value: '10 000 DA' },
        { label: 'Niveau', value: '2' },
        { label: 'Progression niveau suivant', value: '20%' },
        { label: 'Coût du passage niveau suivant', value: '20 000 DA', isLast: true },
    ];

    const toggleAttribute = (attr) =>
        setSelectedAttributes(prev => prev.includes(attr) ? prev.filter(a => a !== attr) : [...prev, attr]);
    const toggleDesignAttribute = (attr) =>
        setDesignAttributes(prev => prev.includes(attr) ? prev.filter(a => a !== attr) : [...prev, attr]);
    const toggleFuncAttribute = (attr) =>
        setFuncAttributes(prev => prev.includes(attr) ? prev.filter(a => a !== attr) : [...prev, attr]);
    const togglePartnershipType = (type) =>
        setSelectedPartnershipTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
    const togglePartnershipItem = (item) =>
        setSelectedPartnerships(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);

    return (
        <div className="w-full p-4 sm:p-7 bg-[#F0F7FF] rounded-2xl flex flex-col gap-6 shadow-sm border border-slate-100">
            <h2 className="text-black text-2xl sm:text-3xl font-bold">
                Vos décisions : Département R&D
            </h2>

            {/* Main Tabs */}
            <div className="p-1 bg-white rounded-2xl flex flex-wrap gap-1 border border-gray-100 shadow-sm">
                {mainTabs.map((tab) => (
                    <div
                        key={tab}
                        onClick={() => setActiveMainTab(tab)}
                        className={`flex-1 min-w-[120px] p-2 rounded-2xl cursor-pointer transition-all flex justify-center items-center
                            ${activeMainTab === tab
                                ? 'bg-[#167ABC] text-white font-semibold'
                                : 'text-zinc-500 hover:bg-gray-50'
                            }`}
                    >
                        <span className="text-center text-sm sm:text-base font-medium">{tab}</span>
                    </div>
                ))}
            </div>

            {/* Tab Content */}
            <div className="flex flex-col gap-6">

                {/* 1. Matériaux avancés */}
                {activeMainTab === 'Matériaux avancés' && (
                    <>
                        <StatsTable stats={stats} />
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-1">
                                <span className="text-[#167ABC] font-semibold">Investissement dans les composants et l'emballage</span>
                                <InfoIcon />
                            </div>
                            <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 flex flex-col gap-4">
                                {/* Sub Tabs */}
                                <div className="flex border-b border-gray-200 mb-4 px-2">
                                    {materialSubTabs.map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveMaterialSubTab(tab)}
                                            className={`flex-1 py-3 text-[15px] transition-all relative ${activeMaterialSubTab === tab
                                                ? 'text-[#167ABC] font-bold'
                                                : 'text-gray-500 hover:text-gray-700'}`}
                                        >
                                            {tab}
                                            {activeMaterialSubTab === tab && <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#167ABC]" />}
                                        </button>
                                    ))}
                                </div>
                                {/* Custom Layout for Material/Emballages */}
                                <div className="flex flex-col md:flex-row gap-8 mt-4 w-full">
                                    {/* Left Column */}
                                    <div className="w-full md:w-1/3 min-w-[220px] bg-[#F8FAFC] rounded-xl p-4 flex flex-col gap-4">
                                        <SelectField label="Choix" value={selectedPackageGamme} onChange={e => setSelectedPackageGamme(e.target.value)}
                                            options={['bas gamme', 'moyenne gamme', 'haut de gamme']} />
                                        <div className="flex flex-col gap-2 mt-2">
                                            <AttributeList
                                                attrs={['Légereté', 'Durabilité', 'Ecologie', 'Recyclable', 'Autonomie']}
                                                selected={selectedAttributes}
                                                onToggle={toggleAttribute} />
                                        </div>
                                        <button className="w-full mt-4 py-2 bg-[#D9EAF5] text-[#167ABC] font-bold rounded-lg text-sm hover:bg-blue-100 transition-colors">
                                            Appliquer
                                        </button>
                                    </div>

                                    {/* Right Column */}
                                    <div className="flex-1 flex flex-col items-center">
                                        <div className="w-full max-w-[350px] h-[160px] flex items-center justify-center overflow-hidden mb-4">
                                            <img src={embImg} alt={activeMaterialSubTab} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="w-full flex flex-col items-start px-2 mt-2">
                                            <div className="text-gray-800 text-[17px] font-bold">Nom d'emballages</div>
                                            <div className="text-gray-600 text-[13px] mt-0.5">Bas de gamme</div>
                                            <div className="text-[13px] font-extrabold text-gray-800 mt-1">$19.99</div>

                                            <div className="w-full mt-4">
                                                <SelectField
                                                    label={
                                                        <div className="flex items-center gap-1">
                                                            <span>Type d'investissement</span>
                                                            <InfoIcon />
                                                        </div>
                                                    }
                                                    value={materialInvestmentType}
                                                    onChange={e => setMaterialInvestmentType(e.target.value)}
                                                    options={['Achat via partenariat', 'Achat direct']}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <PartnershipTypeSelector
                            selected={selectedPartnershipTypes}
                            onToggle={togglePartnershipType}
                            activeTab={activePartnershipTab}
                            setActiveTab={setActivePartnershipTab}
                            images={{ img1, img2, img3, img4, recImg }}
                            selectedItems={selectedPartnerships}
                            onToggleItem={togglePartnershipItem}
                        />
                    </>
                )}

                {/* 2. Technologies */}
                {activeMainTab === 'Technologies' && (
                    <>
                        <div className="flex border-b-2 border-gray-200/50 gap-4 mb-2 mx-8">
                            {techSubTabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTechSubTab(tab)}
                                    className={`flex-1 py-3 text-sm sm:text-base transition-all relative font-medium ${activeTechSubTab === tab
                                        ? 'text-[#167ABC] font-bold'
                                        : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    {tab}
                                    {activeTechSubTab === tab && <div className="absolute bottom-[-2px] left-0 w-full h-[3px] bg-[#167ABC]" />}
                                </button>
                            ))}
                        </div>
                        <StatsTable stats={stats} />
                        <ProductCard
                            title="Nom du produit"
                            image={<img src={techImg} alt={activeTechSubTab} className="w-full h-full object-cover rounded-xl" />}
                            config={
                                <div className="flex flex-col gap-4 w-full">
                                    <SelectField
                                        label={
                                            <div className="flex items-center gap-1">
                                                <span>choix du gamme</span>
                                                <InfoIcon />
                                            </div>
                                        }
                                        value={gamme}
                                        onChange={e => setGamme(e.target.value)}
                                        options={['bas gamme', 'moyenne gamme', 'haut de gamme']}
                                    />
                                    <div className="text-[13px] font-extrabold text-gray-800 -mt-2">$19.99</div>
                                    <SelectField
                                        label={
                                            <div className="flex items-center gap-1">
                                                <span>Type d’investisment</span>
                                                <InfoIcon />
                                            </div>
                                        }
                                        value={investmentType}
                                        onChange={e => setInvestmentType(e.target.value)}
                                        options={['Achat direct', 'Location', 'Leasing']}
                                    />
                                </div>
                            }
                            investmentValue={investment}
                            onInvestmentChange={handleInvestmentChange}
                            onIncrement={incrementInvestment}
                            onDecrement={decrementInvestment}
                            previousInvestmentValue={previousInvestment}
                        />
                    </>
                )}

                {/* 3. Design */}
                {activeMainTab === 'Design' && (
                    <div className="flex flex-col gap-6">
                        <StatsTable stats={stats} />
                        <div className="flex items-center gap-1">
                            <span className="text-[#167ABC] font-semibold">Investissement dans le design des produits</span>
                            <InfoIcon />
                        </div>
                        {/* Unified Layout Container */}
                        <div className="flex flex-col lg:flex-row gap-8 w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7">
                            {/* Left Column */}
                            <div className="w-full lg:w-[340px] flex flex-col gap-8 flex-shrink-0">
                                {/* Top Box - Choix */}
                                <div className="bg-[#F8FAFC] rounded-2xl p-5 flex flex-col gap-5 border border-gray-100">
                                    <SelectField label="Choix" value={selectedDesignGamme} onChange={e => setSelectedDesignGamme(e.target.value)}
                                        options={['bas gamme', 'moyenne gamme', 'haut de gamme']} />
                                    <div className="flex flex-col gap-2.5 mt-2">
                                        <AttributeList
                                            attrs={['Finitions métalliques', 'Finitions satinée', 'Textures', 'Apparence', 'Volume', 'Couleurs']}
                                            selected={designAttributes}
                                            onToggle={toggleDesignAttribute} />
                                    </div>
                                    <button className="w-full mt-4 py-3 bg-[#D9EAF5] text-[#167ABC] font-bold rounded-xl text-sm hover:bg-blue-100 transition-colors">
                                        Appliquer
                                    </button>
                                </div>

                            </div>

                            {/* Right Column */}
                            <div className="flex-1 flex flex-col min-w-0">
                                {/* Top Image Block */}
                                <div className="w-full flex justify-center overflow-hidden mb-6">
                                    <img src={designImg} alt="Design" className="w-full max-w-[450px] object-contain" />
                                </div>
                                <div className="w-full flex flex-col items-start mt-2 px-1">
                                    <div className="text-gray-900 text-[22px] font-extrabold mb-1">Composant 2</div>
                                    <div className="text-gray-600 text-[14px] capitalize mb-3">{selectedDesignGamme}</div>
                                    <div className="text-[16px] font-black text-gray-900 mb-6">$19.99</div>

                                    <div className="w-full max-w-sm">
                                        <SelectField
                                            label={
                                                <div className="flex items-center gap-1.5 pb-1">
                                                    <span className="font-bold text-gray-800">Type d'investissement</span>
                                                    <InfoIcon />
                                                </div>
                                            }
                                            value={designInvestmentType}
                                            onChange={e => setDesignInvestmentType(e.target.value)}
                                            options={['Achat via partenariat', 'Achat direct']}
                                        />
                                    </div>
                                </div>

                            </div>
                        </div>

                        <PartnershipTypeSelector
                            selected={selectedPartnershipTypes}
                            onToggle={togglePartnershipType}
                            activeTab={activePartnershipTab}
                            setActiveTab={setActivePartnershipTab}
                            images={{ img1, img2, img3, img4, recImg }}
                            selectedItems={selectedPartnerships}
                            onToggleItem={togglePartnershipItem}
                            context="Design"
                        />
                    </div>
                )}

                {/* 4. Fonctionnalités */}
                {activeMainTab === 'Fonctionnalités' && (
                    <div className="flex flex-col gap-6">
                        <StatsTable stats={stats} />

                        {/* Unified Layout Container */}
                        <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7 gap-6 mt-2">
                            {/* Top Row: Left and Right */}
                            <div className="flex flex-col lg:flex-row gap-8 w-full">
                                {/* Left Column */}
                                <div className="w-full lg:w-[260px] flex flex-col gap-5 flex-shrink-0 bg-[#F8FAFC] rounded-2xl p-5 border border-gray-100">
                                    <SelectField label="Choix" value={selectedFuncProduct} onChange={e => setSelectedFuncProduct(e.target.value)}
                                        options={['bas gamme', 'moyenne gamme', 'haut de gamme']} />
                                    <div className="flex flex-col gap-2.5 mt-2 h-full">
                                        <AttributeList
                                            attrs={["Simplifier l'utilisation", 'Connectivité sans fil', 'Autonomie prolongée', 'Interface intuitive', 'Capteurs intégrés', "Résistance à l'eau"]}
                                            selected={funcAttributes}
                                            onToggle={toggleFuncAttribute} />
                                    </div>
                                    <button className="w-full mt-4 py-3 bg-[#D9EAF5] text-[#167ABC] font-bold rounded-xl text-sm hover:bg-blue-100 transition-colors">
                                        Appliquer
                                    </button>
                                </div>

                                {/* Right Column */}
                                <div className="flex-1 flex flex-col items-center lg:items-start min-w-0">
                                    <div className="w-full flex justify-center lg:justify-center overflow-hidden mb-6">
                                        <img src={fonImg} alt="Fonctionnalités" className="w-full max-w-[550px] object-contain" />
                                    </div>
                                    <div className="w-full flex flex-col items-start mt-2 px-1 lg:px-8">
                                        <div className="text-gray-900 text-[22px] font-extrabold mb-1">Composant 2</div>
                                        <div className="text-gray-600 text-[14px] capitalize mb-3">{selectedFuncProduct}</div>
                                        <div className="text-[16px] font-black text-gray-900 mb-6">$19.99</div>

                                        <div className="w-full max-w-[300px]">
                                            <SelectField
                                                label={
                                                    <div className="flex items-center gap-1.5 pb-1">
                                                        <span className="font-bold text-gray-800">Type d'investissement</span>
                                                        <InfoIcon />
                                                    </div>
                                                }
                                                value={investmentType}
                                                onChange={e => setInvestmentType(e.target.value)}
                                                options={['Achat direct', 'Achat via partenariat']}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Row: Votre Investissement */}
                            <div className="w-full flex flex-col mt-2">
                                <div className="flex items-center gap-1.5 pb-2 ml-1">
                                    <span className="text-gray-900 font-bold text-[15px]">Votre Investissement</span>
                                    <InfoIcon />
                                </div>
                                <div className="w-full h-[50px] rounded-xl border border-gray-200 bg-white flex items-center px-2 focus-within:border-[#167ABC] transition-colors">
                                    <NumericStepper
                                        value={investment}
                                        onChange={handleInvestmentChange}
                                        placeholder="Prix"
                                    />
                                </div>
                                <div className="text-gray-500 text-[13px] mt-2 ml-1">Valeur précédente : {previousInvestment} BA</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <button className="flex-1 sm:flex-none sm:w-[50%] px-6 py-3.5 bg-white border border-[#167ABC] text-[#167ABC] font-bold rounded-xl hover:bg-blue-50 transition-colors">
                        Annuler
                    </button>
                    <button
                        onClick={handleConfirm}
                        disabled={loading}
                        className={`flex-1 px-6 py-3.5 bg-[#167ABC] text-white font-bold rounded-xl transition-colors shadow-lg ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#126296]'}`}
                    >
                        {loading ? 'Traitement...' : 'Confirmer'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// -------------------- Sub-components --------------------

const StatsTable = ({ stats }) => (
    <div className="flex flex-col rounded-[4px] overflow-hidden shadow-sm border border-gray-100">
        <div className="p-3 bg-[#165682] flex justify-between items-center">
            <span className="text-white text-[15px] font-bold uppercase tracking-wide">Récapitulatif des investissements</span>
        </div>
        {stats.map((stat, index) => (
            <div key={index} className={`p-3 bg-[#D9EAF5] border-b border-white flex justify-between items-center ${index === stats.length - 1 ? 'border-b-0' : ''}`}>
                <span className="text-[#3f3f46] text-sm font-semibold">{stat.label}</span>
                <span className="text-[#165682] text-sm sm:text-base font-bold whitespace-nowrap">{stat.value}</span>
            </div>
        ))}
    </div>
);

const ProductCard = ({ title, image, config, investmentValue, onInvestmentChange, onIncrement, onDecrement, previousInvestmentValue }) => (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row gap-5">
            <div className="w-full md:w-60 h-44 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">
                {image}
            </div>
            <div className="flex-1 flex flex-col gap-4">
                <div className="text-zinc-800 text-[17px] font-bold">{title}</div>
                {config}
            </div>
        </div>
        {/* Investment section */}
        <div className="flex flex-col w-full">
            <div className="flex items-center gap-1 mb-2">
                <span className="text-gray-800 font-bold text-sm">Votre Investissement</span>
                <InfoIcon />
            </div>
            <div className="flex items-center h-[50px] bg-white border border-[#4494C9] rounded-lg px-2 w-full">
                <NumericStepper
                    value={investmentValue}
                    onChange={(val) => onInvestmentChange({ target: { value: String(val) } })}
                    placeholder="Prix"
                />
            </div>
            <p className="text-gray-400 text-xs mt-1.5">Valeur précédente : {previousInvestmentValue} BA</p>
        </div>
    </div>
);

const PartnershipTypeSelector = ({ selected, onToggle, activeTab, setActiveTab, images, selectedItems, onToggleItem, context }) => {
    const types = ['Partenariat université', 'Partenariat laboratoire de recherche', 'Incubation de start-up', 'Partenariat des startups', 'Investissement dans des startups', 'Achat simple de brevet'];
    const [expandedIds, setExpandedIds] = useState([]);

    const toggleExpand = (id) => setExpandedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);

    return (
        <div className="flex flex-col gap-4 mt-6">
            <h3 className="text-black text-lg font-bold">Choix du partenariat</h3>
            <div className="flex flex-col lg:flex-row gap-4">
                {/* Left: Types */}
                <div className="lg:w-[260px] bg-[#F8FAFC] rounded-xl border border-gray-200 p-4 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-4">
                        <div className="text-gray-700 font-bold text-[14px]">Type du Partenariat</div>
                        <div className="flex flex-col gap-3">
                            {types.map(type => (
                                <div key={type} onClick={() => onToggle(type)} className="flex items-center gap-2.5 cursor-pointer">
                                    <div className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center flex-shrink-0 transition-colors ${selected.includes(type) ? 'bg-[#167ABC] border-[#167ABC]' : 'border-gray-200 bg-white'}`}>
                                        {selected.includes(type) && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                                    </div>
                                    <span className="text-gray-600 text-[13px]">{type}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button className="w-full mt-4 py-2.5 bg-[#D9EAF5] text-[#167ABC] font-bold rounded-lg text-sm hover:bg-blue-100 transition-colors">
                        Search
                    </button>
                </div>

                {/* Right: List */}
                <div className="flex-1 bg-white rounded-xl border border-gray-200 p-4 flex flex-col gap-4">
                    <div className="flex border-b border-gray-100 overflow-x-auto whitespace-nowrap hide-scrollbar">
                        {['Partenariats en collaboration', 'Partenariats disponibles'].map(tab => (
                            <div key={tab} onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-3 px-2 text-[13px] sm:text-sm text-center cursor-pointer font-bold transition-all relative ${activeTab === tab ? 'text-[#167ABC]' : 'text-gray-500 hover:text-gray-700'}`}>
                                {tab}
                                {activeTab === tab && <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#167ABC]" />}
                            </div>
                        ))}
                    </div>

                    {context === 'Design' ? (
                        <>
                            <div className="flex flex-col gap-4">
                                <div className="text-gray-800 text-[14px] font-bold">Liste des incubations des startups</div>
                                <div className="flex flex-col gap-3">
                                    {[{ id: 'inc1', title: 'Incubation 1', img: images.img1 }, { id: 'inc2', title: 'Incubation 2', img: images.img1 }, { id: 'inc3', title: 'Incubation 3', img: images.img1 }].map(item => (
                                        <div key={item.id} className="flex flex-col rounded-[12px] border border-gray-100 overflow-hidden shadow-sm">
                                            {/* Header */}
                                            <div className="flex items-center justify-between p-2.5 sm:p-3 bg-white cursor-pointer" onClick={() => toggleExpand(item.id)}>
                                                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                                    <img src={item.img} alt={item.title} className="w-[40px] h-[40px] rounded-lg object-cover flex-shrink-0" />
                                                    <span className="text-gray-900 font-bold text-[14px] truncate">{item.title}</span>
                                                </div>
                                                <div className="flex items-center gap-2 flex-shrink-0 ml-1">
                                                    <div className="px-2.5 py-1 bg-[#D1E6F3] text-[#167ABC] text-[12px] font-bold rounded-full whitespace-nowrap">
                                                        20,000 $
                                                    </div>
                                                    <div onClick={(e) => { e.stopPropagation(); onToggleItem(item.id); }} className={`w-5 h-5 rounded border-[1.5px] flex items-center justify-center transition-colors ${selectedItems?.includes(item.id) ? 'bg-[#167ABC] border-[#167ABC]' : 'border-gray-300'}`}>
                                                    </div>
                                                    <AccordionChevronIcon expand={expandedIds.includes(item.id)} />
                                                </div>
                                            </div>

                                            {/* Body */}
                                            {expandedIds.includes(item.id) && (
                                                <div className="flex flex-col px-4 pb-4 bg-white border-t border-gray-50 gap-4 pt-4">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-gray-600 text-[13px]">Durée d'incubation</span>
                                                        <div className="px-3 py-1 bg-[#D9EAF5] text-[#167ABC] text-[12px] font-bold rounded-full">5 TRI</div>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-gray-600 text-[13px]">Nombre de startups</span>
                                                        <div className="px-3 py-1 bg-[#D9EAF5] text-[#167ABC] text-[12px] font-bold rounded-full">5</div>
                                                    </div>

                                                    <div className="flex flex-col gap-2 mt-2">
                                                        <div className="flex items-center gap-1">
                                                            <span className="text-gray-800 text-[13px] font-bold">Budget</span>
                                                            <InfoIcon />
                                                        </div>
                                                        <div className="flex items-center bg-white h-[42px] px-3 rounded-lg border border-gray-200">
                                                            <input type="text" placeholder="Prix" className="flex-1 bg-transparent border-none outline-none text-[13px]" />
                                                            <div className="flex gap-1">
                                                                <div className="w-6 h-6 border border-[#167ABC] rounded text-[#167ABC] flex items-center justify-center cursor-pointer font-bold">-</div>
                                                                <div className="w-6 h-6 border border-[#167ABC] rounded text-[#167ABC] flex items-center justify-center cursor-pointer font-bold">+</div>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-end mt-2">
                                                            <button className="px-5 py-2 bg-[#167ABC] text-white text-[13px] font-bold rounded-lg hover:bg-blue-700 transition-colors">
                                                                Devenir Partenaire
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-4 mt-2">
                                <div className="text-gray-800 text-[14px] font-bold">Listes des startups</div>
                                <div className="flex flex-col gap-3">
                                    {[{ id: 'start1', title: 'Startup 1', img: images.img1 }].map(item => (
                                        <div key={item.id} className="flex flex-col rounded-[12px] border border-gray-100 overflow-hidden shadow-sm">
                                            {/* Header */}
                                            <div className="flex items-center justify-between p-2.5 sm:p-3 bg-white cursor-pointer" onClick={() => toggleExpand(item.id)}>
                                                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                                    <img src={item.img} alt={item.title} className="w-[40px] h-[40px] rounded-lg object-cover flex-shrink-0" />
                                                    <span className="text-gray-900 font-bold text-[14px] truncate">{item.title}</span>
                                                </div>
                                                <div className="flex items-center gap-2 flex-shrink-0 ml-1">
                                                    <div className="px-2.5 py-1 bg-[#D1E6F3] text-[#167ABC] text-[12px] font-bold rounded-full whitespace-nowrap">
                                                        20,000 $
                                                    </div>
                                                    <div onClick={(e) => { e.stopPropagation(); onToggleItem(item.id); }} className={`w-5 h-5 rounded border-[1.5px] flex items-center justify-center transition-colors ${selectedItems?.includes(item.id) ? 'bg-[#167ABC] border-[#167ABC]' : 'border-gray-300'}`}>
                                                    </div>
                                                    <AccordionChevronIcon expand={expandedIds.includes(item.id)} />
                                                </div>
                                            </div>

                                            {/* Body */}
                                            {expandedIds.includes(item.id) && (
                                                <div className="flex flex-col px-4 pb-4 bg-white border-t border-gray-50 gap-4 pt-4">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-gray-600 text-[13px]">Durée du partenariat</span>
                                                        <div className="px-3 py-1 bg-[#D9EAF5] text-[#167ABC] text-[12px] font-bold rounded-full">5 TRI</div>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-gray-600 text-[13px]">Technologie</span>
                                                        <span className="text-gray-500 text-[12px]">Lorem ipsum dolor</span>
                                                    </div>

                                                    <div className="flex flex-col gap-2 mt-2">
                                                        <div className="flex items-center gap-1">
                                                            <span className="text-gray-800 text-[13px] font-bold">Budget</span>
                                                            <InfoIcon />
                                                        </div>
                                                        <div className="flex items-center bg-white h-[42px] px-3 rounded-lg border border-gray-200">
                                                            <input type="text" placeholder="Prix" className="flex-1 bg-transparent border-none outline-none text-[13px]" />
                                                            <div className="flex gap-1">
                                                                <div className="w-6 h-6 border border-[#167ABC] rounded text-[#167ABC] flex items-center justify-center cursor-pointer font-bold">-</div>
                                                                <div className="w-6 h-6 border border-[#167ABC] rounded text-[#167ABC] flex items-center justify-center cursor-pointer font-bold">+</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="text-gray-700 text-[15px] font-bold">Listes des Hackaton</div>
                            <div className="flex flex-col gap-2">
                                {[{ id: 'hack1', title: 'Hack the Planet', img: images.img1, desc: 'Co-création de solutions technologiques.' }, { id: 'hack2', title: 'Tech for Good', img: images.img2, desc: 'Prototypage éco-responsable.' }, { id: 'hack3', title: 'IoT Challenge', img: images.img3, desc: 'Création d\'objets connectés.' }].map((item) => (
                                    <div key={item.id} onClick={() => onToggleItem(item.id)} className="flex items-center justify-between p-3 rounded-[12px] border border-gray-100 hover:border-[#167ABC] cursor-pointer transition-all bg-[#FAFAFA]">
                                        <div className="flex items-center gap-3 min-w-0 flex-1">
                                            <img src={item.img} alt={item.title} className="w-[45px] h-[45px] rounded-lg object-cover flex-shrink-0" />
                                            <div className="flex flex-col min-w-0 pr-2">
                                                <span className="text-gray-900 font-bold text-[14px] leading-tight truncate">{item.title}</span>
                                                <span className="text-gray-400 text-[12px] mt-0.5 truncate">{item.desc}</span>
                                            </div>
                                        </div>
                                        <div className={`flex-shrink-0 w-[22px] h-[22px] rounded-md border-2 flex items-center justify-center transition-colors ${selectedItems?.includes(item.id) ? 'bg-[#167ABC] border-[#167ABC]' : 'border-gray-200'}`}>
                                            {selectedItems?.includes(item.id) && <svg width="12" height="10" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="text-gray-700 text-[15px] font-bold mt-2">Listes des Thèses de doctorat</div>
                            <div className="flex flex-col gap-2">
                                {[{ id: 'these1', title: 'Thèse en IoT Industriel', img: images.img4, desc: 'Recherche avancée sur les capteurs intelligents.' }, { id: 'these2', title: 'Thèse en IA Embarquée', img: images.img4, desc: 'Optimisation pour les appareils basse consommation.' }].map((item) => (
                                    <div key={item.id} onClick={() => onToggleItem(item.id)} className="flex items-center justify-between p-3 rounded-[12px] border border-gray-100 hover:border-[#167ABC] cursor-pointer transition-all bg-[#FAFAFA]">
                                        <div className="flex items-center gap-3 min-w-0 flex-1">
                                            <img src={item.img} alt={item.title} className="w-[45px] h-[45px] rounded-lg object-cover flex-shrink-0" />
                                            <div className="flex flex-col min-w-0 pr-2">
                                                <span className="text-gray-900 font-bold text-[14px] leading-tight truncate">{item.title}</span>
                                                <span className="text-gray-400 text-[12px] mt-0.5 truncate">{item.desc}</span>
                                            </div>
                                        </div>
                                        <div className={`flex-shrink-0 w-[22px] h-[22px] rounded-md border-2 flex items-center justify-center transition-colors ${selectedItems?.includes(item.id) ? 'bg-[#167ABC] border-[#167ABC]' : 'border-gray-200'}`}>
                                            {selectedItems?.includes(item.id) && <svg width="12" height="10" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

const SelectField = ({ label, value, onChange, options }) => (
    <div className="flex flex-col gap-1.5">
        <label className="text-gray-800 text-sm font-bold">{label}</label>
        <div className="relative">
            <select value={value} onChange={onChange}
                className="w-full appearance-none h-[42px] px-3 bg-white rounded-xl border border-gray-200 outline-none text-gray-700 text-sm focus:border-[#167ABC] transition-all cursor-pointer">
                {options.map(opt => <option key={opt}>{opt}</option>)}
            </select>
            <ChevronIcon />
        </div>
    </div>
);

const AttributeList = ({ attrs, selected, onToggle }) => (
    <div className="flex flex-col gap-1.5">
        {attrs.map(attr => (
            <div key={attr} onClick={() => onToggle(attr)} className="flex items-center gap-2 cursor-pointer py-0.5">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${selected.includes(attr) ? 'bg-[#D9EAF5] border-[#167ABC]' : 'border-gray-200'}`}>
                    {selected.includes(attr) && <div className="w-2 h-2 rounded-full bg-[#167ABC]" />}
                </div>
                <span className="text-gray-700 text-[13px]">{attr}</span>
            </div>
        ))}
    </div>
);

const InfoIcon = () => (
    <svg width="16" height="16" viewBox="0 0 17 17" fill="none" className="flex-shrink-0">
        <circle cx="8.5" cy="8.5" r="7" stroke="#167ABC" strokeWidth="1.5" />
        <path d="M8.5 12V7.8" stroke="#167ABC" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8.5" cy="5.8" r="0.7" fill="#167ABC" />
    </svg>
);

const ChevronIcon = () => (
    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <svg width="18" height="18" viewBox="0 0 23 23" fill="none">
            <path d="M19.09 8.58L12.84 14.83a1.9 1.9 0 0 1-2.69 0L3.91 8.58" stroke="#167ABC" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

const AccordionChevronIcon = ({ expand }) => (
    <div className="flex items-center justify-center ml-2 pointer-events-none">
        <svg width="18" height="18" viewBox="0 0 23 23" fill="none" className={`transition-transform duration-200 ${expand ? 'rotate-180' : ''}`}>
            <path d="M19.09 8.58L12.84 14.83a1.9 1.9 0 0 1-2.69 0L3.91 8.58" stroke="#167ABC" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

export default RDDecisions;
