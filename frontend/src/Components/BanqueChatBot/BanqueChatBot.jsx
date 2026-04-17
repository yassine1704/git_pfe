import React, { useState, useEffect, useRef } from 'react';
import './BanqueChatBot.css';

const BanqueChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Bonjour ! Je suis votre assistant expert Finance. Comment puis-je vous aider ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(o => !o);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
  
    const userText = input.trim();
    setMessages(prev => [...prev, { from: 'user', text: userText }]);
    setInput('');
    setIsLoading(true);
  
    const minLoadingTime = 800; 
    const startTime = Date.now();
  
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/api/banque-chatbot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });
  
      const data = await res.json();
      let botReply = data.reply || "Désolé, je n'ai pas de réponse.";
  
      botReply = botReply.replace(/\*\*/g, '');
  
      const elapsed = Date.now() - startTime;
      const remainingTime = minLoadingTime - elapsed;
  
      if (remainingTime > 0) {
        setTimeout(() => {
          setMessages(prev => [...prev, { from: 'bot', text: botReply }]);
          setIsLoading(false);
        }, remainingTime);
      } else {
        setMessages(prev => [...prev, { from: 'bot', text: botReply }]);
        setIsLoading(false);
      }
    } catch (err) {
      console.error("Chatbot error:", err);
      setMessages(prev => [...prev, { from: 'bot', text: "Erreur lors de la réponse du bot." }]);
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <>
      <div className="chatbot-bubble shadow-xl" onClick={toggleChat} aria-label="Ouvrir le chat">
        💬
      </div>

      <div className={`chatbot-window ${isOpen ? 'open' : ''}`} aria-live="polite">
        <div className="chatbot-header">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Expert Finance Support</span>
          </div>
          <button className="close-btn" onClick={toggleChat} aria-label="Fermer">×</button>
        </div>

        <div className="chatbot-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-message ${msg.from}`}>
              {msg.text.split('\n').map((line, i) => {
                const cleanLine = line.replace(/\*\*/g, '');
                const match = cleanLine.match(/^(\d+[\.-])\s+([^:]+:\s*)(.*)$/);
                if (match) {
                  return (
                    <div key={i} className="chat-line">
                      <span className="chat-line-number text-blue-500 font-bold">{match[1]} </span>
                      <strong className="chat-line-subtitle">{match[2]}</strong>
                      <span className="chat-line-text">{match[3]}</span>
                    </div>
                  );
                }
                return <div key={i} className="chat-line">{cleanLine}</div>;
              })}
            </div>
          ))}

          {isLoading && (
            <div className="chat-message bot loading-dots">
              <span>.</span><span>.</span><span>.</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-input">
          <input
            type="text"
            placeholder="Posez votre question sur la finance..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            aria-label="Votre question"
          />
          <button onClick={sendMessage} disabled={isLoading} className="bg-blue-600 text-white" aria-label="Envoyer">
             {isLoading ? '...' : '→'}
          </button>
        </div>
      </div>
    </>
  );
};

export default BanqueChatBot;
