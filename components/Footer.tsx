
import React from 'react';
import { Bot, Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#00d2ff] rounded-lg flex items-center justify-center">
              <Bot size={20} className="text-[#121212]" />
            </div>
            <span className="text-xl font-bold font-sora">Muhammad Atim</span>
          </div>
          <p className="text-sm text-gray-500 max-w-xs text-center md:text-left">
            Building intelligent conversation architectures for the next generation of automated business.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-4">
            <a href="#" className="p-3 glass rounded-full hover:text-[#00d2ff] transition-colors"><Twitter size={20} /></a>
            <a href="#" className="p-3 glass rounded-full hover:text-[#00d2ff] transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="p-3 glass rounded-full hover:text-[#00d2ff] transition-colors"><Github size={20} /></a>
          </div>
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Muhammad Atim. All Rights Reserved.
          </p>
        </div>

        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-4 glass rounded-full hover:bg-[#00d2ff] hover:text-[#121212] transition-all group"
        >
          <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
