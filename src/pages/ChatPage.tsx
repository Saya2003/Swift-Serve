// src/pages/ChatPage.tsx

import React, { useState, useEffect } from 'react';

interface Message {
  text: string;
  sender: 'user' | 'ai';
}

export const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');

  // Generate session ID on mount
  useEffect(() => {
    const newSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    setSessionId(newSessionId);
  }, []);

  const sendMessage = async () => {
    if (input.trim() === '') return;

    const userMessage: Message = { text: input, sender: 'user' };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // ✅ CHANGED: Use /api/chat/message instead of /api/ai/chat
      const response = await fetch('/api/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: input.trim(),
          sessionId: sessionId // ✅ ADDED: Include session ID
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorText = data.error || "Sorry, the AI service is currently unavailable.";
        setMessages(prev => [...prev, { text: errorText, sender: 'ai' }]);
      } else {
        // ✅ CHANGED: Use data.response instead of data.response
        const aiMessage: Message = { text: data.response, sender: 'ai' };
        setMessages(prev => [...prev, aiMessage]);
      }

    } catch (e) {
      setMessages(prev => [...prev, { text: "Network error. Could not connect to the server.", sender: 'ai' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isLoading) {
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto border shadow-lg bg-gray-50">
      <h1 className="text-2xl p-4 bg-white border-b sticky top-0">AI Chatbot Support 🤖</h1>
      
      {/* Chat Messages Area */}
      <div className="flex-grow p-4 overflow-y-auto space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            <p>👋 Hi! I'm your SwiftServe AI assistant.</p>
            <p className="text-sm mt-2">How can I help you today?</p>
          </div>
        )}
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs p-3 rounded-lg shadow-md ${
                msg.sender === 'user' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white text-gray-800'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-xs p-3 rounded-lg shadow-md bg-white text-gray-800">
              <span className="animate-pulse">Typing...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t sticky bottom-0 flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={isLoading ? "AI is typing..." : "Type your support question..."}
          disabled={isLoading}
          className="flex-grow p-3 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={sendMessage}
          disabled={isLoading || input.trim() === ''}
          className={`p-3 rounded-r-lg text-white font-semibold ${
            isLoading || input.trim() === ''
              ? 'bg-gray-400'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
};