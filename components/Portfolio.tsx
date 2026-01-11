
import React from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    name: 'Nexus Support Bot',
    industry: 'SaaS / Enterprise',
    description: 'A 24/7 autonomous support agent capable of resolving 70% of tickets without human intervention.',
    imageUrl: 'https://picsum.photos/seed/nexus/800/600',
    tags: ['GPT-4o', 'LangChain', 'Pinecone'],
  },
  {
    name: 'Echo Voice Assistant',
    industry: 'Hospitality',
    description: 'Web-based voice interface for hotel booking systems with multilingual support and real-time processing.',
    imageUrl: 'https://picsum.photos/seed/echo/800/600',
    tags: ['Gemini 2.5', 'Python', 'WebRTC'],
  },
  {
    name: 'LeadGen WhatsApp Pro',
    industry: 'Real Estate',
    description: 'Automated property matching and lead scoring bot deployed on WhatsApp and Telegram.',
    imageUrl: 'https://picsum.photos/seed/leadgen/800/600',
    tags: ['Node.js', 'Supabase', 'Twilio'],
  },
  {
    name: 'Insight Analytica',
    industry: 'Financial Services',
    description: 'A knowledge retrieval bot that analyzes thousands of internal documents for rapid executive reporting.',
    imageUrl: 'https://picsum.photos/seed/insight/800/600',
    tags: ['RAG', 'VectorDB', 'Anthropic'],
  },
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold font-sora">
              Recent <span className="text-emerald-400">Deployments</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              Showcasing production-ready AI agents that solve real-world business challenges through intelligent automation.
            </p>
          </div>
          <button className="px-6 py-3 border border-white/10 rounded-full text-sm font-semibold hover:bg-white/5 transition-colors">
            View All Projects
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="group relative glass rounded-[2rem] overflow-hidden border border-white/5 hover:border-[#00d2ff]/20 transition-all"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                />
              </div>
              
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#00d2ff] block mb-1">
                      {project.industry}
                    </span>
                    <h3 className="text-2xl font-bold font-sora">{project.name}</h3>
                  </div>
                  <button className="p-3 bg-white/5 rounded-full hover:bg-[#00d2ff] hover:text-[#121212] transition-all">
                    <ExternalLink size={20} />
                  </button>
                </div>
                
                <p className="text-gray-400 leading-relaxed text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-medium text-gray-300 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4">
                  <button className="w-full py-3 glass rounded-xl text-sm font-bold hover:bg-[#00d2ff] hover:text-[#121212] transition-all">
                    View Case Study
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
