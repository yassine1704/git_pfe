import React, { useState, useEffect } from 'react';
import { FiSearch, FiChevronDown, FiMinus, FiPlus, FiLoader, FiInfo } from 'react-icons/fi';
import fournisseurService from '../../api/fournisseurService';

const BACKEND_URL = import.meta.env.VITE_API_URL;

const FournisseurNatio = ({ selectedSupplierId, onSelect, quantities, onQuantityChange }) => {
    const [qualificationFilter, setQualificationFilter] = useState(null);
    const [genderFilter, setGenderFilter] = useState(null);
    const [ageFilter, setAgeFilter] = useState('');
    const [allSuppliers, setAllSuppliers] = useState([]);
    const [filteredSuppliers, setFilteredSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch suppliers from backend on mount
    useEffect(() => {
        const fetchSuppliers = async () => {
            try {
                setLoading(true);
                const data = await fournisseurService.getAllFournisseursNationaux();
                setAllSuppliers(data);
                setFilteredSuppliers(data);
            } catch (err) {
                console.error('Erreur chargement fournisseurs nationaux:', err);
                setError('Impossible de charger les fournisseurs');
            } finally {
                setLoading(false);
            }
        };
        fetchSuppliers();
    }, []);

    const handleSearch = () => {
        const filtered = allSuppliers.filter(s => {
            const details = s;
            const matchQualif = !qualificationFilter || details.qualification === qualificationFilter;
            const matchGender = !genderFilter || details.gender === genderFilter;
            const matchAge = !ageFilter || (details.age && details.age.toString() === ageFilter);
            return matchQualif && matchGender && matchAge;
        });
        setFilteredSuppliers(filtered);
    };

    const handleReset = () => {
        setQualificationFilter(null);
        setGenderFilter(null);
        setAgeFilter('');
        setFilteredSuppliers(allSuppliers);
    };

    const internalQuantities = quantities || {};
    const handleQuantityChange = (id, delta) => {
        if (onQuantityChange) onQuantityChange(id, delta);
    };

    // Resolve image URL
    const resolveImage = (imagePath) => {
        if (!imagePath) return `https://ui-avatars.com/api/?name=Fournisseur&background=3b82f6&color=fff&size=128`;
        if (imagePath.startsWith('http')) return imagePath;
        return `${BACKEND_URL}${imagePath}`;
    };

    return (
        <div className="bg-white rounded-2xl p-2 sm:p-4 shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-4 animate-fadeIn">
            <div className="w-full lg:w-40 shrink-0 space-y-4 border-b lg:border-b-0 lg:border-r border-gray-50 pb-4 lg:pb-0 lg:pr-4">
                <div className="space-y-3">
                    <div className="flex items-center justify-between cursor-pointer group text-[10px] font-black text-gray-700 uppercase tracking-wider">
                        <span>Qualification</span><FiChevronDown className="text-gray-400 w-3 h-3" />
                    </div>
                    <div className="space-y-2 pl-1">
                        <label onClick={() => setQualificationFilter('experimente')} className="flex items-center gap-2 cursor-pointer group">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${qualificationFilter === 'experimente' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                                <div className={`w-2 h-2 bg-blue-500 rounded-sm ${qualificationFilter === 'experimente' ? 'opacity-100' : 'opacity-0'}`}></div>
                            </div>
                            <span className={`text-[10px] font-bold ${qualificationFilter === 'experimente' ? 'text-blue-600' : 'text-gray-500'}`}>Expérimenté</span>
                        </label>
                        <label onClick={() => setQualificationFilter('non-experimente')} className="flex items-center gap-2 cursor-pointer group">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${qualificationFilter === 'non-experimente' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                                <div className={`w-2 h-2 bg-blue-500 rounded-sm ${qualificationFilter === 'non-experimente' ? 'opacity-100' : 'opacity-0'}`}></div>
                            </div>
                            <span className={`text-[10px] font-bold ${qualificationFilter === 'non-experimente' ? 'text-blue-600' : 'text-gray-500'}`}>Non Exp.</span>
                        </label>
                    </div>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center justify-between cursor-pointer group text-[10px] font-black text-gray-700 uppercase tracking-wider">
                        <span>Genre</span><FiChevronDown className="text-gray-400 w-3 h-3" />
                    </div>
                    <div className="space-y-2 pl-1">
                        <label onClick={() => setGenderFilter('femme')} className="flex items-center gap-2 cursor-pointer group">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${genderFilter === 'femme' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                                {genderFilter === 'femme' && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                            </div>
                            <span className={`text-[10px] font-bold ${genderFilter === 'femme' ? 'text-blue-600' : 'text-gray-500'}`}>Femme</span>
                        </label>
                        <label onClick={() => setGenderFilter('homme')} className="flex items-center gap-2 cursor-pointer group">
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${genderFilter === 'homme' ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                                {genderFilter === 'homme' && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                            </div>
                            <span className={`text-[10px] font-bold ${genderFilter === 'homme' ? 'text-blue-600' : 'text-gray-500'}`}>Homme</span>
                        </label>
                    </div>
                </div>
                <div className="space-y-2 text-[10px] font-black text-gray-700 uppercase tracking-wider">
                    <span>Age</span>
                    <input type="number" value={ageFilter} onChange={(e) => setAgeFilter(e.target.value)} className="w-full px-3 py-1.5 border border-gray-100 rounded-lg text-[10px]" />
                </div>
                <button onClick={handleSearch} className="w-full py-2 bg-blue-100 text-blue-600 rounded-lg text-[10px] font-bold flex items-center justify-center gap-2"><FiSearch className="text-xs" /> Rechercher</button>
                <button onClick={handleReset} className="w-full py-1.5 bg-gray-100 text-gray-600 rounded-lg text-[10px] font-bold mt-2">Réinitialiser</button>
            </div>

            {/* Main List */}
            <div className="flex-1 min-w-0 space-y-3">
                <h3 className="text-[9px] font-black text-gray-400 border-b border-blue-50 pb-1 w-full uppercase tracking-widest flex justify-between">
                    <span>Listes des Fournisseurs Nationaux</span>
                    <span className="text-blue-500">{filteredSuppliers.length} fournisseur{filteredSuppliers.length > 1 ? 's' : ''}</span>
                </h3>

                {loading && (
                    <div className="flex items-center justify-center py-12 gap-3 text-blue-500">
                        <FiLoader className="animate-spin w-5 h-5" />
                        <span className="text-sm font-medium">Chargement des fournisseurs...</span>
                    </div>
                )}

                {error && (
                    <div className="flex items-center justify-center py-12">
                        <p className="text-xs text-red-500 font-medium">{error}</p>
                    </div>
                )}

                {!loading && !error && (
                    <div className="grid grid-cols-1 gap-3">
                        {filteredSuppliers.map(supplier => {
                            const suppId = supplier.id || supplier._id;
                            const isSelected = selectedSupplierId === suppId;
                            return <div key={suppId} className={`bg-white rounded-xl p-2 flex items-start gap-2.5 transition-all duration-200 ${isSelected ? 'border-2 border-[#1E73BE] shadow-sm' : 'border border-gray-100 hover:border-gray-200 shadow-sm'}`}>
                                    {/* Portrait */}
                                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden shrink-0 bg-transparent flex items-center justify-center border border-gray-50">
                                        <img
                                            src={resolveImage(supplier.image)}
                                            alt={supplier.name}
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(supplier.name)}&background=3b82f6&color=fff&size=128`;
                                            }}
                                        />
                                    </div>

                                    {/* Info Content */}
                                    <div className="flex-1 min-w-0 flex flex-col justify-between h-full min-h-[56px] sm:min-h-[64px]">
                                        <div>
                                            {/* Top row */}
                                            <div className="flex flex-wrap justify-between items-start gap-1 mb-0.5">
                                                <h4 className="text-[10px] sm:text-xs font-black text-gray-900 truncate pr-1 flex-1">{supplier.name}</h4>
                                                <div className="bg-[#E4F0FB] text-[#1E73BE] px-1.5 py-0.5 rounded-full text-[8.5px] sm:text-[9.5px] font-black whitespace-nowrap">
                                                    {supplier.price?.toLocaleString()} {supplier.currency || '$'}
                                                </div>
                                            </div>

                                            {/* Type */}
                                            <p className="font-bold text-gray-800 text-[8px] sm:text-[9px] mb-1 leading-tight">
                                                Type : <span className="font-medium text-gray-500">{supplier.type}</span>
                                            </p>

                                            {/* Quality bar */}
                                            <div className="w-full max-w-[100px] sm:max-w-[120px]">
                                                <div className="flex justify-between text-[7px] sm:text-[8px] font-bold text-gray-400 mb-0.5 uppercase tracking-tighter">
                                                    <span>Qualité</span>
                                                    <span>{supplier.quality}%</span>
                                                </div>
                                                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-[#1E73BE] rounded-full transition-all duration-700 ease-out"
                                                        style={{ width: `${supplier.quality}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Bottom row (Quantities + Button) */}
                                        <div className="flex items-end justify-between mt-1.5 gap-1.5">
                                            {isSelected ? (
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-1 text-[7.5px] sm:text-[8.5px] font-black text-gray-700 mb-0.5 whitespace-nowrap overflow-hidden">
                                                        <span className="truncate">Qté</span><FiInfo className="text-[#1E73BE] w-2 h-2 shrink-0" />
                                                    </div>
                                                    <div className="flex items-center justify-between border border-gray-200 rounded px-1 py-0.5 w-full max-w-[80px] sm:max-w-[90px] bg-white">
                                                        <span className="text-[9px] sm:text-[10px] font-black text-gray-950 leading-none">
                                                            {internalQuantities[suppId] || 0}
                                                        </span>
                                                        <div className="flex items-center gap-0.5">
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); handleQuantityChange(suppId, -1); }}
                                                                className="w-[0.9rem] h-[0.9rem] flex items-center justify-center rounded-[2px] border border-[#1E73BE] text-[#1E73BE] hover:bg-blue-50 transition-colors"
                                                            >
                                                                <FiMinus className="w-1.5 h-1.5 stroke-[3]" />
                                                            </button>
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); handleQuantityChange(suppId, 1); }}
                                                                className="w-[0.9rem] h-[0.9rem] flex items-center justify-center rounded-[2px] border border-[#1E73BE] text-[#1E73BE] hover:bg-blue-50 transition-colors"
                                                            >
                                                                <FiPlus className="w-1.5 h-1.5 stroke-[3]" />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex-1"></div>
                                            )}

                                            <button
                                                onClick={() => onSelect && onSelect(isSelected ? null : supplier)}
                                                className={`px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-[3px] text-[7.5px] sm:text-[8.5px] font-black transition-all duration-300 whitespace-nowrap flex-shrink-0 mb-0.5 ${isSelected
                                                        ? 'bg-[#1E73BE] text-white hover:bg-[#155A96]'
                                                        : 'bg-[#1E73BE] text-white hover:bg-[#155A96]'
                                                    }`}
                                            >
                                                {isSelected ? 'Désélectionner' : 'sélectionner'}
                                            </button>
                                        </div>
                                    </div>
                                </div>;
                        })}

                        {filteredSuppliers.length === 0 && (
                            <div className="text-center py-8 text-gray-400 text-xs">
                                Aucun fournisseur trouvé avec ces critères.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FournisseurNatio;
