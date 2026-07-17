import React, { useState, useRef, useEffect } from 'react';
import { apiClient } from '../../services/apiClient';
import { Send, Map as MapIcon, Loader } from 'lucide-react';
import './GenAIChat.css';

const GenAIChat = () => {
  const [messages, setMessages] = useState([{
    id: '1',
    role: 'assistant',
    text: "Hi, I'm your GenAI Assistant. How can I help you today?"
  }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const responseText = await apiClient.sendChatMessage(userMessage.text);
    
    const assistantMessage = { 
      id: (Date.now() + 1).toString(), 
      role: 'assistant', 
      text: responseText,
      hasAction: responseText.includes('navigation') || responseText.includes('route')
    };
    
    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="chat-container glass-panel">
      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`message-wrapper ${msg.role}`}>
            <div className={`message bubble ${msg.role}`}>
              {msg.text}
              {msg.hasAction && (
                <div className="message-actions">
                  <button className="btn-primary action-btn">
                    <MapIcon size={16} /> Start Navigation
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message-wrapper assistant">
            <div className="message bubble assistant typing">
              <Loader className="spinner" size={16} /> Typing...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <form onSubmit={handleSend} className="chat-input-area">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything in any language..."
          className="chat-input"
        />
        <button type="submit" className="send-btn" disabled={!input.trim() || isLoading}>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default GenAIChat;
