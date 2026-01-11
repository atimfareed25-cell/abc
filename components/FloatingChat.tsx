
import React, { useState } from 'react';
import { Bot, X, MessageSquare } from 'lucide-react';
import ChatDemo from './ChatDemo';

const FloatingChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="absolute bottom-16 right-0 w-[380px] sm:w-[400px] animate-fade-in">
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute -top-12 right-0 p-2 bg-white/10 glass rounded-full hover:bg-red-500/20 hover:text-red-400 transition-all border border-white/10"
          >
            <X size={20} />
          </button>
          <ChatDemo />
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-[#00d2ff] rounded-full flex items-center justify-center shadow-2xl shadow-[#00d2ff]/30 hover:scale-110 transition-all animate-bounce"
        >
          <MessageSquare className="text-[#121212]" size={32} />
        </button>
      )}
    </div>
  );
};

export default FloatingChat;
