import React, { useState, useRef, useEffect } from 'react';
import { Subject, Chapter, Message } from '../types';
import { createChatSession, sendMessage } from '../services/geminiService';
import { Chat } from '@google/genai';
import { Button } from './ui/Button';

interface ChatInterfaceProps {
  subject: Subject;
  chapter: Chapter;
  onBack: () => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ subject, chapter, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = async () => {
      if (!chapter.pdfData) {
        setError("Chapter data is missing.");
        setIsInitializing(false);
        return;
      }
      try {
        const chat = await createChatSession(chapter.pdfData);
        chatSessionRef.current = chat;
        
        // Add welcome message
        setMessages([
          {
            id: 'system-welcome',
            role: 'system',
            content: `I've studied the notes for "${chapter.title}" from ${subject.name}. What would you like to know?`,
            timestamp: Date.now()
          }
        ]);
      } catch (e) {
        console.error(e);
        setError("Failed to initialize AI tutor. Please check your API key or internet connection.");
      } finally {
        setIsInitializing(false);
      }
    };

    initChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading || !chatSessionRef.current) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessage(chatSessionRef.current, userMessage.content);
      
      const botMessage: Message = {
        id: crypto.randomUUID(),
        role: 'model',
        content: responseText,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'system',
        content: "Sorry, I encountered an error responding to that. Please try again.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (isInitializing) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4 bg-white/50 backdrop-blur-sm">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        <p className="text-gray-600 font-medium animate-pulse">Reading notes for {chapter.title}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4 text-center p-6 bg-white/50 backdrop-blur-sm">
        <div className="text-red-500 text-5xl mb-2">⚠️</div>
        <h3 className="text-xl font-bold text-gray-800">Something went wrong</h3>
        <p className="text-gray-600">{error}</p>
        <Button onClick={onBack} variant="secondary">Go Back</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full relative">
      {/* Header */}
      <div className="border-b border-white/30 px-6 py-4 flex items-center justify-between glass shadow-sm z-10">
        <div>
          <h2 className="text-lg font-bold text-gray-900">{subject.name}</h2>
          <p className="text-sm text-gray-600">{chapter.title}</p>
        </div>
        <Button variant="secondary" size="sm" onClick={onBack} className="bg-white/80 hover:bg-white">
          Change Chapter
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-5 py-3 shadow-sm backdrop-blur-sm ${
                msg.role === 'user'
                  ? 'bg-indigo-600/90 text-white rounded-br-none shadow-indigo-200'
                  : msg.role === 'system'
                  ? 'bg-yellow-100/90 text-yellow-800 border border-yellow-200'
                  : 'bg-white/85 text-gray-800 border border-white/50 rounded-bl-none shadow-sm'
              }`}
            >
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-2xl rounded-bl-none px-5 py-3 shadow-sm flex items-center space-x-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white/60 backdrop-blur-md border-t border-white/30">
        <form onSubmit={handleSend} className="relative flex items-center gap-2 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question from this chapter..."
            className="flex-1 rounded-full border border-gray-300/50 bg-white/80 px-6 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent pr-12 shadow-inner"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 bg-primary text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-primary transition-colors shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};