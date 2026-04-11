// src/components/marketing/ChatBot/MarketingChatBot.jsx
import React, { useState, useEffect, useRef } from 'react';
import './MarketingChatBot.css';

const MarketingChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Bonjour ! Je suis votre assistant marketing. Comment puis-je vous aider avec vos campagnes ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const throttleRef = useRef(false);

  const toggleChat = () => setIsOpen(o => !o);

  const scrollToBottom = () => {
    if (throttleRef.current) return;
    throttleRef.current = true;

    messagesEndRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' });

    setTimeout(() => {
      throttleRef.current = false;
    }, 200);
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
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/marketing-chatbot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });
  
      const data = await res.json();
      let botReply = data.reply || "Désolé, je n'ai pas de réponse.";
  
      // Remove markdown bold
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
      setMessages(prev => [...prev, { 
        from: 'bot', 
        text: "Erreur lors de la réponse du bot. Veuillez réessayer." 
      }]);
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <div className="chatbot-bubble" onClick={toggleChat} aria-label="Ouvrir le chat marketing">
        💬
      </div>

      <div className={`chatbot-window ${isOpen ? 'open' : ''}`} aria-live="polite">
        <div className="chatbot-header">
          <span>🎯 Assistant Marketing</span>
          <button className="close-btn" onClick={toggleChat} aria-label="Fermer">×</button>
        </div>

        <div className="chatbot-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-message ${msg.from}`}>
              {msg.text.split('\n').map((line, i) => {
                const cleanLine = line.replace(/\*\*/g, '');
                
                // Match: number + subtitle + text
                const match = cleanLine.match(/^(\d+[\.-])\s+([^:]+:\s*)(.*)$/);
                if (match) {
                  const number = match[1];
                  const subtitle = match[2];
                  const rest = match[3];
                  return (
                    <div key={i} className="chat-line">
                      <span className="chat-line-number">{number} </span>
                      <strong className="chat-line-subtitle">{subtitle}</strong>
                      <span className="chat-line-text">{rest}</span>
                    </div>
                  );
                }
                
                // Match: number + text (no subtitle)
                const matchSimple = cleanLine.match(/^(\d+[\.-])\s*(.*)$/);
                if (matchSimple) {
                  const number = matchSimple[1];
                  const rest = matchSimple[2];
                  return (
                    <div key={i} className="chat-line">
                      <strong className="chat-line-number">{number}</strong>
                      <span className="chat-line-text">{rest}</span>
                    </div>
                  );
                }
                
                // Simple line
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
            placeholder="Posez votre question marketing..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            aria-label="Votre question"
          />
          <button onClick={sendMessage} disabled={isLoading} aria-label="Envoyer">
            {isLoading ? '...' : 'Envoyer'}
          </button>
        </div>
      </div>
    </>
  );
};

export default MarketingChatBot;