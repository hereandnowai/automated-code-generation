
import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { ChatBubble } from './ChatBubble';
import { PaperAirplaneIcon } from './Icons';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  onSendMessage: (content: string) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isLoading, error, onSendMessage }) => {
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-brand-bg">
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 m-4 rounded-lg bg-chatbot-response-bg shadow-inner">
        {messages.map((msg, index) => (
          <ChatBubble key={index} message={msg} />
        ))}
        {isLoading && messages.length > 0 && messages[messages.length-1].role === 'user' && (
           <div className="flex justify-start">
             <div className="animate-pulse flex space-x-2 p-4">
                <div className="w-2.5 h-2.5 bg-secondary rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                <div className="w-2.5 h-2.5 bg-secondary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2.5 h-2.5 bg-secondary rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
            </div>
           </div>
        )}
        <div ref={chatEndRef} />
      </div>
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mx-4 mb-4" role="alert">
          <p>{error}</p>
        </div>
      )}
      <div className="p-4 bg-brand-surface/50 border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex items-center space-x-4 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here..."
            className="flex-1 p-3 bg-brand-surface text-brand-text placeholder-brand-text-light border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-secondary text-white rounded-full p-3 hover:bg-opacity-90 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            aria-label="Send Message"
          >
            <PaperAirplaneIcon />
          </button>
        </form>
      </div>
    </div>
  );
};
