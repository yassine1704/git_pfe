import { Info, CheckCircle, AlertCircle, DollarSign, Calendar, Percent } from "lucide-react";
import NumericStepper from '../../Components/dashboard/NumericStepper';
import b1 from "../../assets/images/banque1.png";
import b2 from "../../assets/images/banque2.png";
import b3 from "../../assets/images/banque3.png";

const BanqueDecisions = ({ banques, selectedBanque, setSelectedBanque, apport, setApport, handleSoumettreEmprunt, loading }) => {
    return (
        <div className="w-full p-4 sm:p-8 rounded-[2.5rem] flex flex-col gap-8 shadow-inner border border-blue-50 dark:border-blue-900/10" 
             style={{ 
                background: 'linear-gradient(90deg, #F0F7FF 0%, #F0F7FF 10%, #EBF5FF 10%, #EBF5FF 20%, #F0F7FF 20%, #F0F7FF 30%, #EBF5FF 30%, #EBF5FF 40%, #F0F7FF 40%, #F0F7FF 50%, #EBF5FF 50%, #EBF5FF 60%, #F0F7FF 60%, #F0F7FF 70%, #EBF5FF 70%, #EBF5FF 80%, #F0F7FF 80%, #F0F7FF 90%, #EBF5FF 90%, #EBF5FF 100%)' 
             }}>
            
            <div className="flex flex-col gap-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    Vos Décisions : Financement & Trésorerie
                </h2>
                <p className="text-gray-500 dark:text-slate-400 font-medium">Sélectionnez un partenaire bancaire pour financer votre croissance.</p>
            </div>

            {/* Stats Overview */}
            <div className="flex flex-col rounded-2xl overflow-hidden shadow-lg border border-blue-100 dark:border-blue-900/20 bg-white/50 dark:bg-[#1A1D23]/50 backdrop-blur-sm">
                <div className="p-4 bg-[#167ABC] flex justify-between items-center text-white">
                    <span className="text-sm font-bold uppercase tracking-widest">Récapitulatif des Partenaires</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-blue-100 dark:divide-blue-900/20">
                    <div className="p-4 flex flex-col gap-1">
                        <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-tighter">Meilleur Taux</span>
                        <span className="text-xl font-black text-blue-700 dark:text-blue-400">4.5%</span>
                    </div>
                    <div className="p-4 flex flex-col gap-1">
                        <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-tighter">Délai Maximum</span>
                        <span className="text-xl font-black text-blue-700 dark:text-blue-400">60 Mois</span>
                    </div>
                    <div className="p-4 flex flex-col gap-1">
                        <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-tighter">Disponibilité</span>
                        <span className="text-xl font-black text-blue-700 dark:text-blue-400">1.2M TND</span>
                    </div>
                </div>
            </div>

            {/* Bank Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {banques.map((b, idx) => (
                    <div
                        key={b._id}
                        onClick={() => setSelectedBanque(b)}
                        className={`group relative bg-white dark:bg-[#21252D] rounded-3xl p-6 border-2 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 
                            ${selectedBanque?._id === b._id ? 'border-blue-500 ring-4 ring-blue-50 dark:ring-blue-900/20' : 'border-transparent hover:border-blue-200 dark:hover:border-blue-800'}`}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center overflow-hidden border border-blue-100 dark:border-blue-900/30 p-2">
                                <img src={idx === 0 ? b1 : idx === 1 ? b2 : b3} alt={b.nom} className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 dark:invert dark:brightness-200" />
                            </div>
                            <div className={`w-6 h-6 rounded-full border-4 flex items-center justify-center transition-all 
                                ${selectedBanque?._id === b._id ? 'bg-blue-500 border-blue-200 dark:border-blue-800' : 'bg-gray-50 dark:bg-[#1A1D23] border-gray-100 dark:border-slate-800'}`}>
                                {selectedBanque?._id === b._id && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                            </div>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{b.nom}</h3>
                        
                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-400 dark:text-slate-500 font-medium">Taux Annuel</span>
                                <span className="font-bold text-gray-900 dark:text-gray-100 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-lg">{b.tauxInteretMinimal}%</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-400 dark:text-slate-500 font-medium">Montant Max</span>
                                <span className="font-bold text-gray-900 dark:text-gray-100">{(b.montant/1000).toFixed(1)}K TND</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-400 dark:text-slate-500 font-medium">Délai Grâce</span>
                                <span className="font-bold text-gray-900 dark:text-gray-100">{b.delaisGrace} mois</span>
                            </div>
                        </div>

                        <button className={`w-full py-3 rounded-2xl font-bold text-sm transition-all
                            ${selectedBanque?._id === b._id ? 'bg-[#167ABC] text-white shadow-lg shadow-blue-200 dark:shadow-none' : 'bg-gray-50 dark:bg-[#1A1D23] text-gray-400 dark:text-slate-500 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 group-hover:text-blue-500'}`}>
                            {selectedBanque?._id === b._id ? 'Sélectionné' : 'Choisir ce partenaire'}
                        </button>
                    </div>
                ))}
            </div>

            {/* Configuration Area */}
            {selectedBanque && (
                <div className="bg-white dark:bg-[#21252D] rounded-[2rem] p-8 shadow-2xl border border-blue-50 dark:border-blue-900/20 animate-in slide-in-from-bottom-5 duration-500">
                    <div className="flex flex-col lg:flex-row gap-10">
                        <div className="lg:w-1/3 flex flex-col gap-6">
                            <div className="flex items-center gap-2">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-xl"><DollarSign className="text-blue-600 dark:text-blue-400 w-5 h-5" /></div>
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white">Configuration</h4>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">Votre Apport (TND)</label>
                                <div className="h-14 bg-blue-50/50 dark:bg-[#1A1D23] rounded-2xl border-2 border-transparent focus-within:border-blue-500 transition-all flex items-center px-4">
                                    <NumericStepper 
                                        value={apport} 
                                        onChange={(val) => setApport(val)}
                                        placeholder="Min 5,000"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest">Type de Crédit</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button className="py-3 bg-[#167ABC] text-white text-[10px] font-black rounded-xl uppercase tracking-widest">Long Terme</button>
                                    <button className="py-3 bg-gray-50 dark:bg-[#1A1D23] text-gray-400 dark:text-slate-500 text-[10px] font-black rounded-xl uppercase tracking-widest">Trésorerie</button>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 flex flex-col gap-6">
                            <div className="p-6 bg-blue-50/30 dark:bg-blue-900/10 rounded-[2rem] border border-blue-50 dark:border-blue-900/10">
                                <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-4 flex items-center gap-2 italic">
                                    <Info className="w-4 h-4" /> Détails de l'offre
                                </h4>
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase mb-1 flex items-center gap-1"><Percent size={10} /> Taux Fixe</span>
                                        <span className="text-lg font-black text-gray-800 dark:text-gray-100">{selectedBanque.tauxInteretMinimal}%</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase mb-1 flex items-center gap-1"><Calendar size={10} /> Remboursement</span>
                                        <span className="text-lg font-black text-gray-800 dark:text-gray-100">{selectedBanque.dureeRemboursement} mois</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase mb-1 flex items-center gap-1"><CheckCircle size={10} /> Grâce</span>
                                        <span className="text-lg font-black text-gray-800 dark:text-gray-100">{selectedBanque.delaisGrace} mois</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase mb-1 flex items-center gap-1"><DollarSign size={10} /> Crédit Total</span>
                                        <span className="text-lg font-black text-gray-800 dark:text-gray-100">{(selectedBanque.montant/1000).toFixed(0)}K TND</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4 items-center">
                                <button
                                    onClick={handleSoumettreEmprunt}
                                    disabled={loading}
                                    className={`flex-1 py-5 bg-[#167ABC] text-white font-black rounded-2xl shadow-xl shadow-blue-100 dark:shadow-none hover:bg-blue-700 transition-all uppercase tracking-widest flex items-center justify-center gap-2 ${loading ? 'opacity-70' : ''}`}
                                >
                                    {loading ? 'Traitement...' : 'Soumettre le dossier'}
                                </button>
                                <button 
                                    onClick={() => setSelectedBanque(null)}
                                    className="p-5 bg-gray-50 dark:bg-[#1A1D23] text-gray-400 dark:text-slate-500 rounded-2xl hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-500 transition-all"
                                >
                                    <AlertCircle />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BanqueDecisions;
