
import React from 'react';
import { Cpu, Headset, UserPlus, Mic } from 'lucide-react';

const services = [
  {
    title: 'Custom LLM Integration',
    description: 'Bespoke AI solutions utilizing OpenAI, Gemini, and Claude models tailored to your business logic and knowledge base.',
    icon: <Cpu className="text-[#00d2ff]" size={32} />,
    color: 'from-[#00d2ff]/20 to-blue-500/20',
  },
  {
    title: 'Support Automation',
    description: 'Intelligent customer support agents that handle complex queries, reduce ticket volume, and integrate with your CRM.',
    icon: <Headset className="text-emerald-400" size={32} />,
    color: 'from-emerald-400/20 to-teal-500/20',
  },
  {
    title: 'WhatsApp Automation',
    description: 'High-converting WhatsApp and social media bots for automated lead capture, scheduling, and direct sales.',
    icon: <UserPlus className="text-purple-400" size={32} />,
    color: 'from-purple-400/20 to-pink-500/20',
  },
  {
    title: 'Voice AI Assistants',
    description: 'Human-like voice assistants for your website or phone lines that can engage customers in real-time conversations.',
    icon: <Mic className="text-orange-400" size={32} />,
    color: 'from-orange-400/20 to-red-500/20',
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold font-sora">
            Premium <span className="text-[#00d2ff]">AI Solutions</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Leveraging state-of-the-art Large Language Models to build systems that think, learn, and grow with your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className="group relative p-8 rounded-3xl glass border border-white/10 hover:border-[#00d2ff]/30 transition-all duration-500 flex flex-col"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}></div>
              
              <div className="relative mb-6 p-4 bg-white/5 rounded-2xl inline-block w-fit">
                {service.icon}
              </div>
              
              <h3 className="relative text-xl font-bold font-sora mb-3 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              
              <p className="relative text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>

              <div className="relative mt-auto pt-6 flex items-center text-xs font-bold text-[#00d2ff] opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 uppercase tracking-widest">
                Explore Tech Stack &rarr;
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
