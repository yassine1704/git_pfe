import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Paperclip, Smile, Send, Filter, X, ChevronDown, Plus, Users, Eye, Check, Edit2, ChevronLeft } from 'lucide-react';
import { io } from 'socket.io-client';
import chatImg from '../../assets/images/chat.png';
import filterIcon from '../../assets/icons/filtrage_chat.png';

const API_URL = import.meta.env.VITE_API_URL;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function getToken() {
    return localStorage.getItem('token') || sessionStorage.getItem('token');
}
function getMe() {
    const uStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (!uStr) return null;
    try {
        const u = JSON.parse(uStr);
        if (u.id && !u._id) u._id = u.id; // Normalize id
        return u;
    } catch (e) {
        return null;
    }
}
function formatTime(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    const now = new Date();
    const diffMs = now - d;
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'À l\'instant';
    if (diffMin < 60) return `${diffMin} min`;
    const diffH = Math.floor(diffMin / 60);
    if (diffH < 24) return `${diffH} h`;
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
}
function getInitials(name = '') {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}
function avatarColors(id) {
    const colors = ['#167ABC', '#7C3AED', '#0891B2', '#059669', '#DC2626', '#D97706', '#BE185D'];
    const idx = id ? id.charCodeAt(id.length - 1) % colors.length : 0;
    return colors[idx];
}

// ─── AVATAR COMPONENT ─────────────────────────────────────────────────────────
function Avatar({ name, id, size = 10, online }) {
    const color = avatarColors(id);
    return (
        <div className="relative flex-shrink-0">
            <div
                className={`w-${size} h-${size} rounded-full flex items-center justify-center text-white text-xs font-bold`}
                style={{ backgroundColor: color, width: size * 4, height: size * 4, fontSize: size * 1.5 }}
            >
                {getInitials(name)}
            </div>
            {online !== undefined && (
                <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-[#1A1D23] ${online ? 'bg-green-500' : 'bg-gray-400'}`} />
            )}
        </div>
    );
}

function TransactionPanel({ socket, me, onBack }) {
    const [transactions, setTransactions] = useState([]);
    const [editingId, setEditingId] = useState(null); // 'new_vente' | 'new_achat' | transaction._id | null
    const [formState, setFormState] = useState({ type: 'Matières premières', gamme: 'Entrée de gamme', quantite: 0, prix: '', prixNegociable: false, prixPropose: '' });
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [negotiatingId, setNegotiatingId] = useState(null);
    const [negPrice, setNegPrice] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');
    const [showFilterMenu, setShowFilterMenu] = useState(false);

    // 1. Fetch initial transactions
    useEffect(() => {
        const fetchTxs = async () => {
            const token = getToken();
            if (!token) return;
            try {
                const res = await fetch(`${API_URL}/api/chat/transactions`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();
                if (data.success) {
                    setTransactions(data.transactions);
                }
            } catch (err) {
                console.error('[Chat] fetch transactions error:', err);
            }
        };
        fetchTxs();
    }, []);

    // 2. Listen to socket actions
    useEffect(() => {
        if (!socket) return;
        
        const handleNewTx = (tx) => {
            setTransactions(prev => [tx, ...prev.filter(t => t._id !== tx._id)]);
        };
        
        const handleUpdateTx = (tx) => {
            setTransactions(prev => prev.map(t => t._id === tx._id ? tx : t));
        };

        socket.on('new-transaction', handleNewTx);
        socket.on('update-transaction', handleUpdateTx);

        return () => {
            socket.off('new-transaction', handleNewTx);
            socket.off('update-transaction', handleUpdateTx);
        };
    }, [socket]);

    const handleCreateNew = (typeDemande) => {
        setFormState({ type: 'Matières premières', gamme: 'Entrée de gamme', quantite: 0, prix: '', prixNegociable: false, prixPropose: '' });
        setEditingId(`new_${typeDemande}`);
    };

    const handleEditClick = (tx) => {
        setFormState({ type: tx.type, gamme: tx.gamme || 'Entrée de gamme', quantite: tx.quantite, prix: tx.prix || '', prixNegociable: tx.prixNegociable || false, prixPropose: tx.prixPropose || '' });
        setEditingId(tx._id);
    };

    const handleCancel = () => {
        setEditingId(null);
        setShowConfirmModal(false);
    };

    const handlePreSave = () => {
        setShowConfirmModal(true);
    };

    const handleConfirmSave = async () => {
        const token = getToken();
        if (!token) return;

        if (typeof editingId === 'string' && editingId.startsWith('new_')) {
            // API POST
            const typeDemande = editingId.replace('new_', '');
            try {
                const res = await fetch(`${API_URL}/api/chat/transactions`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify({ typeDemande, ...formState })
                });
                const data = await res.json();
                if (data.success) {
                    // Tell other clients
                    socket?.emit('new-transaction', data.transaction);
                }
            } catch (err) {
                console.error(err);
            }
        } else {
            // API PUT
            try {
                const res = await fetch(`${API_URL}/api/chat/transactions/${editingId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify(formState)
                });
                const data = await res.json();
                if (data.success) {
                    // Tell other clients
                    socket?.emit('update-transaction', data.transaction);
                } else if (!data.success) {
                    alert(data.message); // usually "Non autorisé"
                }
            } catch (err) {
                console.error(err);
            }
        }
        setEditingId(null);
        setShowConfirmModal(false);
    };

    const handleRespond = async (txId, status) => {
        const token = getToken();
        if (!token) return;

        try {
            const res = await fetch(`${API_URL}/api/chat/transactions/${txId}/respond`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ status })
            });
            const data = await res.json();
            if (data.success) {
                // Sync with others
                socket?.emit('update-transaction', data.transaction);
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleNegotiate = async (txId) => {
        const token = getToken();
        if (!token || !negPrice) return;

        try {
            const res = await fetch(`${API_URL}/api/chat/transactions/${txId}/negotiate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ price: negPrice })
            });
            const data = await res.json();
            if (data.success) {
                socket?.emit('update-transaction', data.transaction);
                setNegotiatingId(null);
                setNegPrice('');
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleNegAction = async (txId, negId, action) => {
        const token = getToken();
        if (!token) return;

        try {
            const res = await fetch(`${API_URL}/api/chat/transactions/${txId}/negotiate/${negId}/action`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ action })
            });
            const data = await res.json();
            if (data.success) {
                socket?.emit('update-transaction', data.transaction);
            } else {
                alert(data.message);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const renderForm = () => (
        <div className="border border-gray-200 dark:border-[#2E3440] rounded-2xl bg-[#DDECFA]/20 dark:bg-[#1A1D23] p-4 space-y-4 shadow-sm animate-in fade-in zoom-in-95 duration-200">
            {typeof editingId === 'string' && editingId.startsWith('new_') && (
                <h3 className="font-bold text-[#167ABC] text-base mb-2">
                    {editingId === 'new_vente' ? 'Vente' : 'Achat'}
                </h3>
            )}
            <div>
                <label className="block text-[13px] font-bold text-gray-800 dark:text-gray-200 mb-1.5">Type</label>
                <div className="relative">
                    <select value={formState.type} onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                        className="w-full h-10 rounded-xl border border-gray-200 dark:border-[#2E3440] px-3 pr-8 text-[13px] bg-white dark:bg-[#1A1D23] text-gray-800 dark:text-white appearance-none focus:outline-none focus:ring-1 focus:ring-[#167ABC]">
                        <option value="Matières premières">Matières premières</option>
                        <option value="Composant">Composant</option>
                        <option value="Machine">Machine</option>
                        <option value="Produit Fini">Produit Fini</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
            </div>

            <div>
                <label className="block text-[13px] font-bold text-gray-800 dark:text-gray-200 mb-1.5">Gamme</label>
                <div className="relative">
                    <select value={formState.gamme} onChange={(e) => setFormState({ ...formState, gamme: e.target.value })}
                        className="w-full h-10 rounded-xl border border-gray-200 dark:border-[#2E3440] px-3 pr-8 text-[13px] bg-white dark:bg-[#1A1D23] text-gray-800 dark:text-white appearance-none focus:outline-none focus:ring-1 focus:ring-[#167ABC]">
                        <option value="Entrée de gamme">Entrée de gamme</option>
                        <option value="Moyenne gamme">Moyenne gamme</option>
                        <option value="Haut gamme">Haut gamme</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
            </div>

            <div>
                <label className="block text-[13px] font-bold text-gray-800 dark:text-gray-200 mb-1.5">Quantité</label>
                <div className="flex items-center justify-between border border-gray-200 dark:border-[#2E3440] rounded-xl px-3 h-10 w-full bg-white dark:bg-[#1A1D23]">
                    <input type="number" value={formState.quantite} onChange={(e) => setFormState({ ...formState, quantite: Math.max(0, parseInt(e.target.value) || 0) })}
                        placeholder="Quantité" className="w-20 bg-transparent text-[13px] text-gray-800 dark:text-white focus:outline-none placeholder-gray-400" />
                    <div className="flex gap-2">
                        <button onClick={() => setFormState({ ...formState, quantite: Math.max(0, formState.quantite - 1) })} className="w-6 h-6 rounded border border-gray-300 dark:border-gray-600 text-gray-500 bg-gray-50 dark:bg-gray-700 flex items-center justify-center font-bold pb-0.5 transition-colors">−</button>
                        <button onClick={() => setFormState({ ...formState, quantite: formState.quantite + 1 })} className="w-6 h-6 rounded border border-gray-300 dark:border-gray-600 text-gray-500 bg-gray-50 dark:bg-gray-700 flex items-center justify-center font-bold pb-0.5 transition-colors">+</button>
                    </div>
                </div>
            </div>

            <div className="flex items-end gap-3 w-full">
                <div className="flex-1">
                    <label className="block text-[13px] font-bold text-gray-800 dark:text-gray-200 mb-1.5">Prix</label>
                    <input type="text" value={formState.prix} onChange={(e) => setFormState({ ...formState, prix: e.target.value })}
                        className="w-full h-10 rounded-xl border border-gray-200 dark:border-[#2E3440] px-3 text-[13px] bg-white dark:bg-[#1A1D23] text-gray-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#167ABC] placeholder-gray-400" placeholder="Prix" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                    <div className="relative flex items-center justify-center">
                        <input type="checkbox" checked={formState.prixNegociable} onChange={(e) => setFormState({...formState, prixNegociable: e.target.checked})}
                            className="peer appearance-none w-5 h-5 rounded-full border-2 border-gray-300 checked:bg-[#167ABC] checked:border-[#167ABC] cursor-pointer transition-all" />
                        <span className="pointer-events-none absolute text-white opacity-0 peer-checked:opacity-100 font-bold text-xs">✓</span>
                    </div>
                    <label className="text-[13px] font-bold text-gray-800 dark:text-gray-200 cursor-pointer" onClick={() => setFormState({...formState, prixNegociable: !formState.prixNegociable})}>
                        Prix négociable
                    </label>
                </div>
            </div>

            <div className="flex gap-3 pt-2">
                <button onClick={handleCancel} className="flex-1 py-2 rounded-full bg-[#FFECF0] dark:bg-pink-900/20 text-[#E91E63] text-[13px] font-bold hover:bg-[#FFDDE5] transition-colors border-none">
                    {typeof editingId === 'string' && editingId.startsWith('new_') ? 'Annuler la demande' : 'Annuler'}
                </button>
                <button onClick={handlePreSave} className="flex-1 py-2 rounded-full bg-[#DDECFA] dark:bg-[#167ABC]/20 text-[#167ABC] text-[13px] font-bold hover:bg-[#CCE4F7] transition-colors border-none">
                    {typeof editingId === 'string' && editingId.startsWith('new_') ? 'Publier' : 'Mettre à jour'}
                </button>
            </div>
        </div>
    );

    return (
        <div className="w-full lg:w-[340px] flex-shrink-0 bg-white dark:bg-[#1A1D23] border-l border-gray-200 dark:border-[#2E3440] flex flex-col h-full rounded-r-xl overflow-hidden">
            {/* Header Block */}
            <div className="m-4 mb-3 p-3 rounded-2xl bg-[#DDECFA] dark:bg-[#2E3440] flex items-center justify-between relative">
                <div className="flex items-center gap-2">
                    <button onClick={onBack} className="lg:hidden p-1.5 rounded-lg bg-white dark:bg-[#1A1D23] text-gray-500 shadow-sm">
                        <ChevronLeft size={18} />
                    </button>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">Repertoire des transactions</span>
                </div>
                <button onClick={() => setShowFilterMenu(!showFilterMenu)} className="w-8 h-8 rounded-lg bg-white dark:bg-[#21252D] flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors">
                    <img src={filterIcon} alt="Filter" className="w-5 h-5" />
                </button>

                {showFilterMenu && (
                    <div className="absolute right-4 top-14 w-40 bg-white dark:bg-[#1A1D23] rounded-xl shadow-xl border border-gray-100 dark:border-[#2E3440] z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="p-1.5 space-y-0.5">
                            {[
                                { id: 'all', label: 'Toutes' },
                                { id: 'vente', label: 'Ventes' },
                                { id: 'achat', label: 'Achats' },
                                { id: 'confirmed', label: 'Confirmées' }
                            ].map(opt => (
                                <button key={opt.id} onClick={() => { setActiveFilter(opt.id); setShowFilterMenu(false); }}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-[12px] font-medium transition-colors ${activeFilter === opt.id ? 'bg-[#DDECFA] text-[#167ABC]' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-[#21252D]'}`}>
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Top Buttons */}
            <div className="flex gap-3 px-4 pb-3">
                <button onClick={() => handleCreateNew('vente')} className="flex-1 py-2.5 rounded-xl bg-[#167ABC] text-white text-[13px] font-semibold hover:bg-[#1369a3] transition-colors shadow-sm">
                    Besoin de vente
                </button>
                <button onClick={() => handleCreateNew('achat')} className="flex-1 py-2.5 rounded-xl bg-[#167ABC] text-white text-[13px] font-semibold hover:bg-[#1369a3] transition-colors shadow-sm">
                    Besoin d'achat
                </button>
            </div>

            {/* Scrollable list */}
            <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3 custom-scrollbar">
                
                {/* Form for new creation */}
                {(editingId === 'new_vente' || editingId === 'new_achat') && (
                    <div key="new-form" className="mb-4">
                        {renderForm()}
                    </div>
                )}

                {transactions
                    .filter(tx => {
                        if (activeFilter === 'all') return true;
                        if (activeFilter === 'vente') return tx.typeDemande === 'vente';
                        if (activeFilter === 'achat') return tx.typeDemande === 'achat';
                        if (activeFilter === 'confirmed') return tx.confirmed;
                        return true;
                    })
                    .map(tx => {
                    const isMine = tx.senderId?._id === me?._id;
                    const senderName = isMine ? 'vous' : (tx.senderId?.name || 'Inconnu');
                    
                    const myResponse = tx.responses?.find(r => (r.userId?._id || r.userId) === me?._id);
                    const myNeg = tx.negotiations?.find(n => (n.userId?._id || n.userId) === me?._id);
                    const hasAccepted = myResponse?.status === 'accepted' || myNeg?.status === 'accepted';
                    const hasRefused = myResponse?.status === 'refused' || myNeg?.status === 'refused';

                    if (editingId === tx._id) {
                        return <div key={tx._id} className="mb-4">{renderForm()}</div>;
                    }
                    
                    return (
                        <div key={tx._id} className={`border border-gray-200 dark:border-[#2E3440] rounded-2xl bg-white dark:bg-[#21252D] overflow-hidden shadow-sm animate-in fade-in zoom-in-95 duration-200 relative ${hasRefused ? 'opacity-50' : ''}`}>
                            <div className="p-4 flex gap-3">
                                <Avatar name={senderName} id={tx.senderId?._id} size={10} />
                                <div className="flex-1 mt-0.5">
                                    <p className="text-[14px] font-bold text-gray-800 dark:text-white leading-none">
                                        {isMine ? (tx.typeDemande === 'vente' ? 'Demande de vente' : "Demande d'achat") : `Demande de ${senderName}`}
                                    </p>
                                    <div className="mt-2 text-[12px] text-gray-500 dark:text-gray-400 space-y-1 relative z-10">
                                        <p>Type : <span className="text-gray-700 dark:text-gray-300">{tx.type}</span></p>
                                        {tx.gamme && <p>Gamme : <span className="text-gray-700 dark:text-gray-300">{tx.gamme}</span></p>}
                                        <p>Quantité : <span className="text-gray-700 dark:text-gray-300">{tx.quantite}</span></p>
                                        <p>Prix {tx.prixNegociable ? '(Négociable)' : ''} : <span className="text-gray-700 dark:text-gray-300">{tx.prix}</span></p>
                                    </div>
                                </div>
                            </div>

                            {/* Actions for others */}
                            {!isMine && !hasAccepted && !hasRefused && !negotiatingId && (
                                <div className="flex justify-end gap-2 px-4 pb-4 bg-white dark:bg-[#21252D] relative z-30">
                                    <button onClick={() => handleRespond(tx._id, 'refused')} 
                                        className="px-3 py-1.5 rounded-lg bg-[#FFD6E0] dark:bg-pink-900/30 text-[#FF4D8D] text-[10px] font-bold hover:opacity-80 transition-opacity">
                                        Refuser
                                    </button>
                                    {tx.prixNegociable && (
                                        <button onClick={() => setNegotiatingId(tx._id)}
                                            className="px-3 py-1.5 rounded-lg bg-[#EAF7EB] dark:bg-green-900/20 text-[#2D8A39] text-[10px] font-bold hover:opacity-80 transition-opacity flex items-center gap-1">
                                            <Plus size={12} /> Négocier
                                        </button>
                                    )}
                                    <button onClick={() => handleRespond(tx._id, 'accepted')}
                                        className="px-3 py-1.5 rounded-lg bg-[#DDECFA] dark:bg-[#167ABC]/20 text-[#167ABC] text-[10px] font-bold hover:opacity-80 transition-opacity flex items-center gap-1">
                                        <Check size={12} /> Accepter
                                    </button>
                                </div>
                            )}

                            {/* Negotiation Input Area */}
                            {negotiatingId === tx._id && (
                                <div className="px-4 pb-4 animate-in slide-in-from-top-2 duration-200">
                                    <div className="flex gap-2">
                                        <input type="text" value={negPrice} onChange={e => setNegPrice(e.target.value)} placeholder="Votre prix"
                                            className="flex-1 h-9 rounded-lg border border-gray-200 dark:border-[#2E3440] px-3 text-xs bg-gray-50 dark:bg-[#1A1D23] text-gray-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#167ABC]" />
                                        <button onClick={() => { setNegotiatingId(null); setNegPrice(''); }} 
                                            className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2E3440]"><X size={14}/></button>
                                        <button onClick={() => handleNegotiate(tx._id)}
                                            className="px-3 py-1.5 rounded-lg bg-[#167ABC] text-white text-[10px] font-bold hover:bg-[#1369a3] transition-colors">
                                            Proposer
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Owner view: Received counter-offers */}
                            {isMine && tx.negotiations?.length > 0 && (
                                <div className="border-t border-gray-100 dark:border-[#2E3440] bg-gray-50/50 dark:bg-white/5 p-3 space-y-2">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Offres reçues</p>
                                    {tx.negotiations.map(neg => (
                                        <div key={neg._id} className="flex items-center justify-between bg-white dark:bg-[#1A1D23] p-2 rounded-xl border border-gray-100 dark:border-[#2E3440] shadow-sm">
                                            <div className="flex items-center gap-2">
                                                <Avatar name={neg.userId?.name} id={neg.userId?._id} size={6} />
                                                <p className="text-[11px] text-gray-700 dark:text-gray-300">
                                                    <span className="font-bold">{neg.userId?.name}</span> propose <span className="text-[#167ABC] font-bold">{neg.price} dt</span>
                                                </p>
                                            </div>
                                            {neg.status === 'pending' ? (
                                                <div className="flex gap-1">
                                                    <button onClick={() => handleNegAction(tx._id, neg._id, 'refused')} className="p-1 rounded-md text-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/20"><X size={14}/></button>
                                                    <button onClick={() => handleNegAction(tx._id, neg._id, 'accepted')} className="p-1 rounded-md text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20"><Check size={14}/></button>
                                                </div>
                                            ) : (
                                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${neg.status === 'accepted' ? 'bg-green-100 text-green-600' : 'bg-pink-100 text-pink-600'}`}>
                                                    {neg.status === 'accepted' ? 'Accepté' : 'Refusé'}
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Confirmation banner */}
                            {(hasAccepted || (isMine && tx.confirmed)) && (
                                <div className="bg-[#EAF7EB] dark:bg-[#1E3A2F] p-3 border-t border-gray-100 dark:border-[#2E3440] flex items-start gap-2 relative z-20">
                                    <div className="w-4 h-4 mt-0.5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 text-white">
                                        <Check size={10} strokeWidth={4} />
                                    </div>
                                    <p className="text-[11px] text-green-800 dark:text-green-300 leading-snug flex-1 font-medium">
                                        {hasAccepted 
                                            ? `La demande de ${tx.typeDemande} a été confirmé par vous, confirmant ainsi sa participation à la commande.`
                                            : `Votre demande de ${tx.typeDemande} est publiée et visible par les autres joueurs.`}
                                    </p>
                                    {isMine && (
                                        <button onClick={() => handleEditClick(tx)} className="flex-shrink-0 bg-[#167ABC] text-white text-[10px] px-3 py-1 rounded-lg shadow-sm flex items-center gap-1 hover:bg-[#1369a3] transition-colors relative z-30 cursor-pointer font-bold">
                                            <Edit2 size={10} /> Edit
                                        </button>
                                    )}
                                </div>
                            )}

                            {hasRefused && (
                                <div className="bg-gray-100 dark:bg-gray-800 p-2 border-t border-gray-200 dark:border-gray-700 text-center">
                                    <p className="text-[10px] text-gray-500 italic">Vous avez refusé cette demande</p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {showConfirmModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
                    <div className="bg-white dark:bg-[#1A1D23] rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-[#2E3440] w-[400px] animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-sm font-bold text-gray-800 dark:text-white">Pop up de confirmation</h2>
                            <button onClick={() => setShowConfirmModal(false)} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-[#2E3440]">
                                <X size={16} className="text-gray-400" />
                            </button>
                        </div>

                        <div className="space-y-2 text-[13px] text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-[#21252D] p-5 rounded-xl mb-6">
                            <div className="flex gap-2">
                                <span className="font-semibold text-[#167ABC]">Type :</span>
                                <span className="font-semibold text-gray-800 dark:text-gray-200">{formState.type}</span>
                            </div>
                            <div className="flex gap-2">
                                <span className="font-semibold text-[#167ABC]">Gamme :</span>
                                <span className="font-semibold text-gray-800 dark:text-gray-200">{formState.gamme}</span>
                            </div>
                            <div className="flex gap-2 mb-2">
                                <span className="font-semibold text-[#167ABC]">Quantité :</span>
                                <span className="font-semibold text-gray-800 dark:text-gray-200">{formState.quantite}</span>
                            </div>
                            <div className="flex gap-2 pt-4 mt-2 font-bold border-t border-gray-200 dark:border-gray-700">
                                <span className="text-[#167ABC]">Prix initial :</span>
                                <span className="text-gray-800 dark:text-gray-200">{formState.prix || '-'}</span>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button onClick={() => setShowConfirmModal(false)} className="flex-1 py-2 rounded-full bg-[#FFECF0] dark:bg-pink-900/20 text-[#E91E63] text-[13px] font-bold hover:bg-[#FFDDE5] transition-colors border-none">
                                Annuler
                            </button>
                            <button onClick={handleConfirmSave} className="flex-1 py-2 rounded-full bg-[#DDECFA] dark:bg-[#167ABC]/20 text-[#167ABC] text-[13px] font-bold hover:bg-[#CCE4F7] transition-colors border-none">
                                Confirmer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// ─── CREATE GROUP MODAL ───────────────────────────────────────────────────────
function CreateGroupModal({ players, onClose, onCreate }) {
    const [groupName, setGroupName] = useState('');
    const [selected, setSelected] = useState([]);

    const toggle = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

    const handleCreate = () => {
        if (!groupName.trim() || selected.length < 2) return;
        onCreate(groupName, selected);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-[#1A1D23] rounded-2xl shadow-2xl w-96 p-6 border border-gray-200 dark:border-[#2E3440]">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base font-bold text-gray-800 dark:text-white">Créer un groupe</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-[#2E3440]">
                        <X size={16} className="text-gray-400" />
                    </button>
                </div>
                <input value={groupName} onChange={e => setGroupName(e.target.value)} placeholder="Nom du groupe"
                    className="w-full h-10 rounded-xl border border-gray-300 dark:border-[#2E3440] px-3 text-sm bg-white dark:bg-[#21252D] text-gray-800 dark:text-white mb-4 focus:outline-none focus:ring-2 focus:ring-[#167ABC]" />
                <p className="text-xs text-gray-500 mb-2">Sélectionner les participants (min. 2)</p>
                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                    {players.map(p => (
                        <label key={p._id} className="flex items-center gap-3 cursor-pointer p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-[#21252D]">
                            <input type="checkbox" checked={selected.includes(p._id)} onChange={() => toggle(p._id)} className="w-4 h-4 accent-[#167ABC]" />
                            <Avatar name={p.name} id={p._id} size={8} />
                            <div>
                                <p className="text-sm font-medium text-gray-800 dark:text-white">{p.name}</p>
                                <p className="text-xs text-gray-400">{p.email}</p>
                            </div>
                        </label>
                    ))}
                </div>
                <button onClick={handleCreate} disabled={!groupName.trim() || selected.length < 2}
                    className="mt-4 w-full py-2.5 rounded-xl bg-[#167ABC] text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#1369a3] transition-all active:scale-95">
                    Créer le groupe
                </button>
            </div>
        </div>
    );
}

// ─── CONVERSATION LIST ─────────────────────────────────────────────────────────
function ConversationList({ rooms, players, onSelectRoom, activeRoomId, onStartDirect, onOpenGroupModal, onlineUsers, me, className }) {
    const [search, setSearch] = useState('');
    const [tab, setTab] = useState('rooms'); // 'rooms' | 'contacts'

    const filteredRooms = rooms.filter(r => {
        const name = r.type === 'group' ? r.name : r.participants.find(p => p._id !== me?._id)?.name || '';
        return name.toLowerCase().includes(search.toLowerCase());
    });

    const filteredPlayers = players.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    const getRoomName = (room) => {
        if (room.type === 'group') return room.name;
        const other = room.participants.find(p => p._id !== me?._id);
        return other?.name || 'Utilisateur';
    };

    const getRoomOtherId = (room) => {
        const other = room.participants.find(p => p._id !== me?._id);
        return other?._id || '';
    };

    return (
        <div className={`w-full lg:w-64 flex-shrink-0 bg-white dark:bg-[#1A1D23] lg:border-r border-gray-200 dark:border-[#2E3440] flex flex-col h-full lg:rounded-l-xl overflow-hidden ${className}`}>
            {/* Header */}
            <div className="p-3 border-b border-gray-100 dark:border-[#2E3440] space-y-2">
                <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Recherche"
                        className="w-full h-9 rounded-xl bg-gray-100 dark:bg-[#21252D] pl-9 pr-3 text-sm text-gray-700 dark:text-white placeholder-gray-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-[#167ABC]" />
                </div>
                {/* Tabs */}
                <div className="flex gap-1 bg-gray-100 dark:bg-[#21252D] rounded-xl p-1">
                    <button onClick={() => setTab('rooms')} className={`flex-1 text-xs py-1 rounded-lg font-medium transition-all ${tab === 'rooms' ? 'bg-white dark:bg-[#2E3440] text-[#167ABC] shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}>
                        Messages
                    </button>
                    <button onClick={() => setTab('contacts')} className={`flex-1 text-xs py-1 rounded-lg font-medium transition-all ${tab === 'contacts' ? 'bg-white dark:bg-[#2E3440] text-[#167ABC] shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}>
                        Joueurs
                    </button>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-1 px-3 py-2 border-b border-gray-100 dark:border-[#2E3440]">
                <button onClick={onOpenGroupModal}
                    className="flex items-center gap-1 flex-1 justify-center py-1.5 rounded-xl bg-[#167ABC]/10 text-[#167ABC] text-xs font-medium hover:bg-[#167ABC]/20 transition-colors">
                    <Users size={12} /> Groupe
                </button>
            </div>

            <div className="flex-1 overflow-y-auto">
                {tab === 'rooms' ? (
                    filteredRooms.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center px-4">
                            <p className="text-xs text-gray-400">Aucune conversation</p>
                            <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">Cliquez sur un joueur pour commencer</p>
                        </div>
                    ) : (
                        filteredRooms.map(room => {
                            const isActive = room._id === activeRoomId;
                            const otherId = getRoomOtherId(room);
                            const isOnline = onlineUsers.includes(otherId);
                            const name = getRoomName(room);
                            const otherParticipant = room.participants.find(p => p._id !== me?._id);

                            return (
                                <button key={room._id} onClick={() => onSelectRoom(room)}
                                    className={`w-full flex items-center gap-3 px-3 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-[#21252D] border-b border-gray-50 dark:border-[#2E3440]/50 text-left
                                        ${isActive ? 'bg-blue-50 dark:bg-[#167ABC]/10 border-l-2 border-l-[#167ABC]' : ''}`}>
                                    {room.type === 'group' ? (
                                        <div className="w-10 h-10 rounded-full bg-[#167ABC] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                            <Users size={16} />
                                        </div>
                                    ) : (
                                        <Avatar name={name} id={otherId} size={10} online={isOnline} />
                                    )}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-0.5">
                                            <span className="text-sm font-semibold text-gray-800 dark:text-white truncate">{name}</span>
                                            <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">{formatTime(room.lastMessage?.createdAt || room.updatedAt)}</span>
                                        </div>
                                        <span className="text-xs text-gray-400 truncate block">
                                            {room.lastMessage?.type === 'image' ? '[Image]' : 
                                             room.lastMessage?.type === 'file' ? '[Fichier]' : 
                                             (room.lastMessage?.content || 'Nouvelle conversation')}
                                        </span>
                                    </div>
                                </button>
                            );
                        })
                    )
                ) : (
                    filteredPlayers.map(player => (
                        <button key={player._id} onClick={() => onStartDirect(player)}
                            className="w-full flex items-center gap-3 px-3 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-[#21252D] border-b border-gray-50 dark:border-[#2E3440]/50 text-left">
                            <Avatar name={player.name} id={player._id} size={10} online={onlineUsers.includes(player._id)} />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-800 dark:text-white truncate">{player.name}</p>
                                <p className="text-xs text-gray-400 truncate">{player.email}</p>
                            </div>
                        </button>
                    ))
                )}
            </div>
        </div>
    );
}

// ─── MESSAGE AREA ──────────────────────────────────────────────────────────────
function MessageArea({ room, messages, onSend, me, typingUser, onlineUsers, onBack, onShowTransactions, className }) {
    const bottomRef = useRef(null);
    const [input, setInput] = useState('');
    const [showEmojis, setShowEmojis] = useState(false);
    const fileInputRef = useRef(null);
    const typingTimerRef = useRef(null);

    const COMMON_EMOJIS = ['😊', '😂', '🥰', '👍', '🙏', '🔥', '🎉', '❤️', '🤔', '🙌', '😎', '😜', '😭', '😮', '👏', '🤝', '💪', '💡', '✨', '🚀'];

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const getRoomName = () => {
        if (!room) return '';
        if (room.type === 'group') return room.name;
        const other = room.participants.find(p => p._id !== me?._id);
        return other?.name || 'Utilisateur';
    };

    const getOther = () => {
        if (!room || room.type === 'group') return null;
        return room.participants.find(p => p._id !== me?._id);
    };

    const other = getOther();
    const isOtherOnline = other ? onlineUsers.includes(other._id) : false;

    const handleSend = () => {
        if (!input.trim() || !room) return;
        onSend(input.trim());
        setInput('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleFileClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const token = getToken();
        if (!token) {
            console.error('No token found for upload');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch(`${API_URL}/api/chat/upload`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}` },
                body: formData
            });
            const data = await res.json();
            if (data.success) {
                onSend(data.fileUrl, data.fileType);
            }
        } catch (err) {
            console.error('Upload error:', err);
        }
        e.target.value = ''; // Reset input
    };

    const addEmoji = (emoji) => {
        setInput(prev => prev + emoji);
        setShowEmojis(false);
    };

    if (!room) {
        return (
            <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-[#141720]">
                <div className="text-center">
                    <div className="text-5xl mb-4">💬</div>
                    <p className="text-sm text-gray-400">Sélectionnez une conversation</p>
                    <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">ou cliquez sur un joueur pour démarrer</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`flex-1 flex flex-col min-w-0 bg-gray-50 dark:bg-[#141720] ${className}`}>
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-3 bg-white dark:bg-[#1A1D23] border-b border-gray-200 dark:border-[#2E3440]">
                <button onClick={onBack} className="lg:hidden p-1.5 rounded-lg bg-gray-100 dark:bg-[#2E3440] text-gray-500">
                    <ChevronLeft size={18} />
                </button>
                {room.type === 'group' ? (
                    <div className="w-9 h-9 rounded-full bg-[#167ABC] flex items-center justify-center text-white">
                        <Users size={16} />
                    </div>
                ) : (
                    <Avatar name={getRoomName()} id={other?._id} size={9} online={isOtherOnline} />
                )}
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 dark:text-white truncate">{getRoomName()}</p>
                    <p className="text-[10px] text-gray-400">
                        {room.type === 'group' ? `${room.participants.length} membres` : (isOtherOnline ? 'En ligne' : 'Hors ligne')}
                    </p>
                </div>
                <button onClick={onShowTransactions} className="lg:hidden p-2 rounded-lg bg-[#DDECFA] text-[#167ABC] dark:bg-[#167ABC]/20">
                    <Eye size={18} />
                </button>
            </div>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                {messages.length === 0 && (
                    <div className="flex justify-center">
                        <span className="text-xs text-gray-400 bg-white dark:bg-[#21252D] px-3 py-1 rounded-full border border-gray-100 dark:border-[#2E3440]">
                            Début de la conversation
                        </span>
                    </div>
                )}
                {messages.map((msg) => {
                    const sId = typeof msg.senderId === 'object' ? msg.senderId._id : msg.senderId;
                    const sName = typeof msg.senderId === 'object' ? msg.senderId.name : '';
                    const isMine = sId === me?._id;
                    const isRead = msg.readBy && msg.readBy.length > 1;

                    return (
                        <div key={msg._id} className={`flex items-end gap-2 ${isMine ? 'flex-row-reverse' : 'flex-row'}`}>
                            {!isMine && <Avatar name={sName || getRoomName()} id={sId} size={8} />}
                            <div className={`max-w-[65%] flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                                {!isMine && room.type === 'group' && (
                                    <span className="text-[10px] text-gray-400 mb-1 ml-1">{sName}</span>
                                )}
                                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm
                                    ${isMine ? 'bg-[#167ABC] text-white rounded-br-sm' : 'bg-white dark:bg-[#21252D] text-gray-800 dark:text-gray-100 rounded-bl-sm border border-gray-100 dark:border-[#2E3440]'}`}>
                                    {msg.type === 'image' ? (
                                        <div className="py-1">
                                            <img src={msg.content} alt="Upload" className="max-w-full rounded-lg cursor-pointer hover:opacity-90 transition-opacity" onClick={() => window.open(msg.content, '_blank')} />
                                        </div>
                                    ) : msg.type === 'file' ? (
                                        <a href={msg.content} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-blue-500 dark:text-blue-400 hover:underline">
                                            <Paperclip size={14} /> Fichier joint
                                        </a>
                                    ) : (
                                        msg.content
                                    )}
                                </div>
                                <div className={`flex items-center gap-1 mt-1 ${isMine ? 'flex-row-reverse' : ''}`}>
                                    <span className="text-[10px] text-gray-400">{formatTime(msg.createdAt)}</span>
                                    {isMine && (
                                        <span className={`text-[10px] ${isRead ? 'text-[#167ABC]' : 'text-gray-400'}`}>
                                            {isRead ? '✓✓' : '✓'}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
                {typingUser && (
                    <div className="flex items-end gap-2">
                        <div className="px-4 py-2.5 bg-white dark:bg-[#21252D] rounded-2xl rounded-bl-sm border border-gray-100 dark:border-[#2E3440] shadow-sm">
                            <div className="flex gap-1 items-center">
                                <span className="text-xs text-gray-400">{typingUser} écrit</span>
                                <span className="flex gap-0.5">
                                    {[0, 1, 2].map(i => (
                                        <span key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                                    ))}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <div className="px-4 py-3 bg-white dark:bg-[#1A1D23] border-t border-gray-200 dark:border-[#2E3440] relative">
                
                {/* Emoji Picker Popover */}
                {showEmojis && (
                    <div className="absolute bottom-full mb-2 left-4 bg-white dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl shadow-xl p-2 grid grid-cols-5 gap-1 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
                        {COMMON_EMOJIS.map(emoji => (
                            <button key={emoji} onClick={() => addEmoji(emoji)} className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#2E3440] rounded-lg transition-colors text-lg">
                                {emoji}
                            </button>
                        ))}
                    </div>
                )}

                <div className="flex items-center gap-2 bg-gray-100 dark:bg-[#21252D] rounded-2xl px-4 py-2 border border-gray-200 dark:border-[#2E3440]">
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} hidden />
                    <button onClick={handleFileClick} className="text-gray-400 hover:text-[#167ABC] transition-colors flex-shrink-0">
                        <Paperclip size={18} />
                    </button>
                    <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown}
                        placeholder="Écrire un message..."
                        className="flex-1 bg-transparent text-sm text-gray-700 dark:text-white placeholder-gray-400 focus:outline-none" />
                    <button onClick={() => setShowEmojis(!showEmojis)} className={`transition-colors flex-shrink-0 ${showEmojis ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}>
                        <Smile size={18} />
                    </button>
                    <button onClick={handleSend} disabled={!input.trim()}
                        className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all active:scale-95
                            ${input.trim() ? 'bg-[#167ABC] text-white hover:bg-[#1369a3]' : 'bg-gray-200 dark:bg-[#2E3440] text-gray-400 cursor-not-allowed'}`}>
                        <Send size={15} />
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── MAIN CHAT PAGE ───────────────────────────────────────────────────────────
export default function Chat() {
    const navigate = useNavigate();
    const me = getMe();
    const [players, setPlayers] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [activeRoom, setActiveRoom] = useState(null);
    const [messages, setMessages] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [typingUser, setTypingUser] = useState(null);
    const [showGroupModal, setShowGroupModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [activeView, setActiveView] = useState('list'); // 'list', 'chat', 'transactions'

    const socketRef = useRef(null);
    const typingTimerRef = useRef(null);

    // ── Connect Socket.IO
    useEffect(() => {
        const socket = io(API_URL, { transports: ['websocket'] });
        socketRef.current = socket;

        socket.on('connect', () => {
            if (me?._id) socket.emit('user-online', me._id);
        });

        socket.on('online-users', (ids) => setOnlineUsers(ids));

        socket.on('new-message', (msg) => {
            setMessages(prev => {
                if (prev.find(m => m._id === msg._id)) return prev;
                return [...prev, msg];
            });
            // Update room lastMessage
            setRooms(prev => prev.map(r =>
                r._id === msg.roomId
                    ? { ...r, lastMessage: { content: msg.content, createdAt: msg.createdAt }, updatedAt: msg.createdAt }
                    : r
            ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)));
        });

        socket.on('user-typing', ({ userName }) => {
            setTypingUser(userName);
        });
        socket.on('user-stop-typing', () => setTypingUser(null));

        return () => socket.disconnect();
    }, []);

    // ── Fetch players
    useEffect(() => {
        const token = getToken();
        if (!token) {
            console.error('[Chat] No token found');
            return;
        }

        fetch(`${API_URL}/api/chat/players`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => {
                if (r.status === 401) throw new Error('Unauthorized');
                return r.json();
            })
            .then(data => { if (data.success) setPlayers(data.players); })
            .catch(err => {
                console.error('[Chat] fetch players error:', err);
                if (err.message === 'Unauthorized') {
                    alert('Votre session a expiré. Veuillez vous reconnecter.');
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    sessionStorage.removeItem('token');
                    sessionStorage.removeItem('user');
                    navigate('/login');
                }
            });
    }, []);

    // ── Fetch rooms
    const fetchRooms = useCallback(() => {
        const token = getToken();
        if (!token) return;

        fetch(`${API_URL}/api/chat/rooms`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => {
                if (r.status === 401) throw new Error('Unauthorized');
                return r.json();
            })
            .then(data => {
                if (data.success) setRooms(data.rooms);
                setLoading(false);
            })
            .catch(err => {
                console.error('[Chat] fetch rooms error:', err);
                setLoading(false);
                if (err.message === 'Unauthorized') {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    sessionStorage.removeItem('token');
                    sessionStorage.removeItem('user');
                    navigate('/login');
                }
            });
    }, []);

    useEffect(() => { fetchRooms(); }, [fetchRooms]);

    // ── Select a room
    const handleSelectRoom = useCallback(async (room) => {
        setActiveRoom(room);
        setMessages([]);
        setActiveView('chat');
        const token = getToken();
        try {
            const res = await fetch(`${API_URL}/api/chat/rooms/${room._id}/messages`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await res.json();
            if (data.success) setMessages(data.messages);
        } catch (err) { console.error(err); }

        // Join socket room
        socketRef.current?.emit('join-room', room._id);
    }, []);

    // ── Start direct conversation
    const handleStartDirect = useCallback(async (player) => {
        const token = getToken();
        try {
            const res = await fetch(`${API_URL}/api/chat/rooms/direct`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ targetUserId: player._id })
            });
            const data = await res.json();
            if (data.success) {
                setRooms(prev => {
                    const exists = prev.find(r => r._id === data.room._id);
                    if (exists) return prev;
                    return [data.room, ...prev];
                });
                handleSelectRoom(data.room);
            }
        } catch (err) { console.error(err); }
    }, [handleSelectRoom]);

    // ── Create group
    const handleCreateGroup = useCallback(async (name, participantIds) => {
        const token = getToken();
        try {
            const res = await fetch(`${API_URL}/api/chat/rooms/group`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ name, participantIds })
            });
            const data = await res.json();
            if (data.success) {
                setRooms(prev => [data.room, ...prev]);
                handleSelectRoom(data.room);
            }
        } catch (err) { console.error(err); }
    }, [handleSelectRoom]);

    // ── Send message via Socket.IO
    const handleSend = useCallback((content, type = 'text') => {
        if (!activeRoom || !me) return;
        socketRef.current?.emit('send-message', {
            roomId: activeRoom._id,
            senderId: me._id,
            senderName: me.name,
            content,
            type
        });
        // Stop typing
        socketRef.current?.emit('stop-typing', { roomId: activeRoom._id });
    }, [activeRoom, me]);

    return (
        <div className="h-full flex flex-col min-h-0">
            <h1 className={`text-2xl font-bold text-black dark:text-white font-['Inter'] mb-4 ${activeView !== 'list' ? 'hidden lg:block' : ''}`}>Chat</h1>

            <div className="flex flex-1 min-h-0 rounded-xl border border-gray-200 dark:border-[#2E3440] shadow-sm overflow-hidden bg-white dark:bg-[#1A1D23] relative">
                <ConversationList
                    rooms={rooms}
                    players={players}
                    onSelectRoom={handleSelectRoom}
                    activeRoomId={activeRoom?._id}
                    onStartDirect={handleStartDirect}
                    onOpenGroupModal={() => setShowGroupModal(true)}
                    onlineUsers={onlineUsers}
                    me={me}
                    className={`${activeView === 'list' ? 'flex' : 'hidden lg:flex'}`}
                />
                <MessageArea
                    room={activeRoom}
                    messages={messages}
                    onSend={handleSend}
                    me={me}
                    typingUser={typingUser}
                    onlineUsers={onlineUsers}
                    onBack={() => setActiveView('list')}
                    onShowTransactions={() => setActiveView('transactions')}
                    className={`${activeView === 'chat' ? 'flex' : 'hidden lg:flex'}`}
                />
                <div className={`${activeView === 'transactions' ? 'fixed inset-0 z-40 bg-white dark:bg-[#1A1D23] lg:relative lg:inset-auto lg:z-0 lg:flex' : 'hidden lg:flex'}`}>
                    <TransactionPanel 
                        socket={socketRef.current} 
                        me={me} 
                        onBack={() => setActiveView('chat')}
                    />
                </div>
            </div>

            {showGroupModal && (
                <CreateGroupModal
                    players={players}
                    onClose={() => setShowGroupModal(false)}
                    onCreate={handleCreateGroup}
                />
            )}
        </div>
    );
}
