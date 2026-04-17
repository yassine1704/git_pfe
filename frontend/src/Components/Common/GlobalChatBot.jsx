import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Send, X, MessageSquare, Sparkles } from 'lucide-react';
import './GlobalChatBot.css';

const GlobalChatBot = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Detect module based on URL
    const getModuleContext = () => {
        const path = location.pathname.toLowerCase();
        if (path.includes('banque') || path.includes('bilan') || path.includes('compteresultat') || path.includes('comptabilite') || path.includes('tresorerie')) return 'finance';
        if (path.includes('marketing') || path.includes('commercial')) return 'marketing';
        if (path.includes('rh') || path.includes('recrutement') || path.includes('generale')) return 'rh';
        if (path.includes('rnd') || path.includes('technologies')) return 'rd';
        if (path.includes('production')) return 'production';
        if (path.includes('achat')) return 'achat';
        if (path.includes('qualite')) return 'qualite';
        if (path.includes('logistique')) return 'logistique';
        return 'general';
    };

    const module = getModuleContext();

    const getModuleConfig = (mod) => {
        const configs = {
            finance: { title: 'Expert Finance', intro: 'Bonjour! Je suis votre assistant expert Finance. Comment puis-je vous aider avec votre Bilan ou votre Trésorerie ?', accent: '#3b82f6' },
            marketing: { title: 'Expert Marketing', intro: 'Salut! Je suis votre conseiller Marketing. Besoin d\'aide pour vos campagnes ou votre budget ?', accent: '#f59e0b' },
            rh: { title: 'Expert RH', intro: 'Bonjour! Je suis votre expert RH. Des questions sur le recrutement ou le climat social ?', accent: '#ec4899' },
            rd: { title: 'Expert R&D', intro: 'Bonjour! Des questions sur vos innovations ou vos technologies ?', accent: '#8b5cf6' },
            production: { title: 'Expert Production', intro: 'Bonjour! Je vous aide à optimiser vos ateliers et vos capacités machines.', accent: '#10b981' },
            achat: { title: 'Expert Achats', intro: 'Bonjour! Je vous assiste dans la gestion de vos fournisseurs et stocks.', accent: '#f97316' },
            qualite: { title: 'Expert Qualité', intro: 'Bonjour! Discutons de vos certifications et de l\'optimisation de vos processus.', accent: '#06b6d4' },
            logistique: { title: 'Expert Logistique', intro: 'Bonjour! Je vous aide à piloter votre flotte et vos livraisons.', accent: '#6366f1' },
            general: { title: 'Adjoint Stratégique', intro: 'Bonjour, je suis votre adjoint global. Comment puis-je vous aider aujourd\'hui ?', accent: '#64748b' }
        };
        return configs[mod] || configs.general;
    };

    const config = getModuleConfig(module);

    useEffect(() => {
        // Reset messages with new intro when module changes significantly
        setMessages([{ from: 'bot', text: config.intro }]);
    }, [module, config.intro]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isLoading, isOpen]);

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userText = input.trim();
        setMessages(prev => [...prev, { from: 'user', text: userText }]);
        setInput('');
        setIsLoading(true);

        try {
            const API_URL = import.meta.env.VITE_API_URL;
            const res = await fetch(`${API_URL}/api/chatbot/global`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userText, module }),
            });

            const data = await res.json();
            const botReply = data.reply || "Je m'excuse, je rencontre une difficulté technique.";

            setMessages(prev => [...prev, { from: 'bot', text: botReply }]);
        } catch (err) {
            console.error("Global Chatbot error:", err);
            setMessages(prev => [...prev, { from: 'bot', text: "Service indisponible pour le moment." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={`chatbot-container ${isOpen ? 'active' : ''}`}>
            <div className="chatbot-bubble shadow-2xl" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X size={28} className="text-white" /> : <MessageSquare size={28} className="text-white" />}
            </div>

            <div className={`chatbot-window ${isOpen ? 'open' : ''}`}>
                <div className="chatbot-header" style={{ background: `linear-gradient(135deg, ${config.accent} 0%, #0f172a 100%)` }}>
                    <div className="chatbot-header-info">
                        <h4>{config.title}</h4>
                        <p>Assistant Intelligent • {module}</p>
                    </div>
                    <button className="text-white/80 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>
                        <X size={20} />
                    </button>
                </div>

                <div className="chatbot-messages">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`chat-message ${msg.from}`}>
                            {msg.text}
                        </div>
                    ))}
                    {isLoading && (
                        <div className="chat-message bot">
                            <div className="loading-dots">
                                <span></span><span></span><span></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chatbot-input-container">
                    <div className="chatbot-input-wrapper">
                        <input
                            type="text"
                            placeholder="Posez votre question..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                            disabled={isLoading}
                        />
                        <button
                            className="send-btn"
                            onClick={sendMessage}
                            disabled={isLoading || !input.trim()}
                        >
                            <Send size={18} />
                        </button>
                    </div>
                    <div className="mt-2 text-[8px] text-gray-400 flex items-center justify-center gap-1 uppercase tracking-widest font-bold">
                        <Sparkles size={8} /> Powered by Antigravity AI
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlobalChatBot;
