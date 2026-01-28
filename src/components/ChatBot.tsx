import React, { useState, useRef, useEffect } from 'react';
import { Send, X, User, Bot } from 'lucide-react';
import { MenuItem, menuData } from '../data/menu';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem) => void;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose, onAddToCart }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Mom's Kitchen assistant. How can I help you today? You can ask about our menu or place an order!",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simple bot logic
    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      }]);
    }, 1000);
  };

  const getBotResponse = (text: string): string => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('menu') || lowerText.includes('eat') || lowerText.includes('food')) {
      return "We have delicious Appetizers, Main Courses, and Desserts! Our signature dish is Mom's Special Curry. Would you like to see the full menu?";
    }
    
    if (lowerText.includes('curry')) {
      return "Mom's Special Curry is a fan favorite! It's made with fresh coconut milk and secret spices. Would you like me to add it to your cart?";
    }

    if (lowerText.includes('order') || lowerText.includes('buy')) {
      return "You can add items directly from the menu, or just tell me what you'd like and I'll help you out!";
    }

    if (lowerText.includes('hello') || lowerText.includes('hi')) {
      return "Hello! Ready to try some authentic home cooking?";
    }

    return "That sounds interesting! I'm still learning, but I can definitely help you with menu questions and ordering. Try asking about our 'Special Curry'!";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-8 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-stone-200 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <div className="bg-orange-600 p-4 text-white flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold">Mom's Assistant</h3>
            <p className="text-xs text-orange-100">Online & Ready to help</p>
          </div>
        </div>
        <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl ${
              msg.sender === 'user' 
                ? 'bg-orange-600 text-white rounded-tr-none' 
                : 'bg-white text-stone-800 shadow-sm border border-stone-100 rounded-tl-none'
            }`}>
              <p className="text-sm">{msg.text}</p>
              <p className={`text-[10px] mt-1 ${msg.sender === 'user' ? 'text-orange-100' : 'text-stone-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-stone-100">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about the menu..."
            className="flex-1 bg-stone-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-orange-600 outline-none"
          />
          <button 
            onClick={handleSend}
            className="bg-orange-600 text-white p-2 rounded-xl hover:bg-orange-700 transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
