import React, { useState, useEffect, useRef } from 'react';
import './ModuleChatbot.css';

const ModuleChatbot = ({ title = "Expert Support", moduleName = "general", accentColor = "#3b82f6", greeting = "Bonjour ! Comment puis-je vous aider ?" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: greeting }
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
  }, [messages, isLoading, isOpen]);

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
      const res = await fetch(`${API_URL}/api/chatbot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, module: moduleName }),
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
      console.error(`Chatbot error (${moduleName}):`, err);
      setMessages(prev => [...prev, { from: 'bot', text: "Erreur lors de la réponse du bot." }]);
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') sendMessage();
  };

  return (
    <div style={{ '--accent-color': accentColor }}>
      <div className="module-chatbot-bubble" onClick={toggleChat} aria-label="Ouvrir le chat">
        💬
      </div>

      <div className={`module-chatbot-window ${isOpen ? 'open' : ''}`} aria-live="polite">
        <div className="module-chatbot-header" style={{ backgroundColor: accentColor }}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <span>{title}</span>
          </div>
          <button className="module-chatbot-close" onClick={toggleChat} aria-label="Fermer">×</button>
        </div>

        <div className="module-chatbot-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`module-chat-msg ${msg.from === 'user' ? 'user' : 'bot'}`} style={msg.from === 'user' ? { backgroundColor: accentColor } : {}}>
              {msg.text.split('\n').map((line, i) => {
                const cleanLine = line.replace(/\*\*/g, '');
                return <div key={i} className="mb-1">{cleanLine}</div>;
              })}
            </div>
          ))}

          {isLoading && (
            <div className="module-chat-msg bot module-loading-dots">
              <span>.</span><span>.</span><span>.</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="module-chatbot-input">
          <input
            type="text"
            placeholder="Posez votre question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            aria-label="Votre question"
          />
          <button onClick={sendMessage} disabled={isLoading} style={{ backgroundColor: accentColor }} aria-label="Envoyer">
            {isLoading ? '...' : '→'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModuleChatbot;
