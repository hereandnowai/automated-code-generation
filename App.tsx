
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ChatInterface } from './components/ChatInterface';
import type { ChatMessage } from './types';
import { getAiResponseStream, resetChat } from './services/geminiService';

const GREETING_MESSAGE = `👋 Hello! I’m HDL Buddy – your personal HDL code generator and tutor.
Would you like to:
1️⃣ Learn HDL (Verilog/VHDL)
2️⃣ Generate HDL Code
3️⃣ Restart the conversation

Reply with 1, 2, or 3.`;


export default function App(): React.ReactNode {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Start with the greeting message on initial load
    setMessages([{ role: 'model', content: GREETING_MESSAGE }]);
  }, []);

  const handleRestart = useCallback(() => {
    resetChat();
    setMessages([{ role: 'model', content: GREETING_MESSAGE }]);
    setIsLoading(false);
    setError(null);
  }, []);


  const handleSendMessage = useCallback(async (content: string) => {
    const trimmedContent = content.trim().toLowerCase();
    if (trimmedContent === 'restart' || trimmedContent === '3') {
      handleRestart();
      return;
    }

    setIsLoading(true);
    setError(null);
    const userMessage: ChatMessage = { role: 'user', content };
    setMessages(prev => [...prev, userMessage]);

    try {
      const stream = getAiResponseStream([...messages, userMessage]);
      
      let firstChunk = true;
      for await (const chunk of stream) {
        if (firstChunk) {
          setMessages(prev => [...prev, { role: 'model', content: chunk }]);
          firstChunk = false;
        } else {
          setMessages(prev => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage && lastMessage.role === 'model') {
              return [
                ...prev.slice(0, -1),
                { ...lastMessage, content: lastMessage.content + chunk },
              ];
            }
            return [...prev, { role: 'model', content: chunk }]; // Fallback for safety
          });
        }
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      console.error(error);
      setError("Sorry, I encountered an error. Please try again.");
      setMessages(prev => [...prev, { role: 'model', content: `Error: ${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, handleRestart]);

  return (
    <div className="flex flex-col h-screen font-sans bg-brand-bg text-brand-text">
      <Header />
      <main className="flex-1 overflow-hidden flex flex-col">
        <ChatInterface
          messages={messages}
          isLoading={isLoading}
          error={error}
          onSendMessage={handleSendMessage}
        />
      </main>
      <Footer />
    </div>
  );
}
