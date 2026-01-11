
import React from 'react';
import ChatDemo from './ChatDemo';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-[#00d2ff]/10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wider text-[#00d2ff] uppercase">
            <Sparkles size={14} /> Available for New Projects
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold font-sora leading-tight">
            Architect of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-emerald-400">
              Intelligent Conversations
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
            Building custom AI Chatbots that automate workflows, engage customers 24/7, and scale business operations through cutting-edge LLM integration.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#contact"
              className="px-8 py-4 bg-[#00d2ff] text-[#121212] font-bold rounded-xl flex items-center justify-center gap-2 group transition-all transform hover:scale-105 hover:shadow-[0_0_20px_rgba(0,210,255,0.4)]"
            >
              Schedule a Consultation
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#portfolio"
              className="px-8 py-4 glass text-white font-bold rounded-xl flex items-center justify-center hover:bg-white/10 transition-all"
            >
              View My Work
            </a>
          </div>

          <div className="flex items-center gap-6 pt-8 grayscale opacity-50">
            <span className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Powered By</span>
            <div className="flex gap-4 items-center">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg" alt="OpenAI" className="h-6 invert" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg" alt="Gemini" className="h-6" />
            </div>
          </div>
        </div>

        <div className="relative animate-fade-in delay-200">
          <div className="absolute -inset-4 bg-gradient-to-br from-[#00d2ff]/20 to-emerald-500/20 blur-2xl rounded-[2rem]"></div>
          <ChatDemo />
        </div>
      </div>
    </section>
  );
};

export default Hero;
