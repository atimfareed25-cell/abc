
import React from 'react';

const skills = [
  { name: 'Python & FastAPI', level: 95 },
  { name: 'LangChain / LlamaIndex', level: 90 },
  { name: 'React / Next.js', level: 85 },
  { name: 'Supabase / PostgreSQL', level: 80 },
  { name: 'LLM Orchestration', level: 92 },
  { name: 'API Integrations', level: 88 },
];

const technologies = [
  'OpenAI', 'Gemini', 'Anthropic', 'Pinecone', 'VectorDB', 'Docker', 'AWS', 'Vercel', 'Stripe', 'Twilio'
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-extrabold font-sora">
              Expertise & <span className="text-[#00d2ff]">Core Stack</span>
            </h2>
            <p className="text-gray-400">
              I specialize in the intersection of generative AI and traditional full-stack development. My workflow focuses on scalability, security, and low-latency responses.
            </p>
            
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-gray-200">{skill.name}</span>
                    <span className="text-[#00d2ff]">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#00d2ff] to-emerald-400 transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-10 rounded-[2.5rem] flex flex-col justify-center border border-white/5">
            <h3 className="text-xl font-bold font-sora mb-8 text-center uppercase tracking-widest text-gray-500 text-sm">
              Technologies I Master
            </h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {technologies.map((tech) => (
                <div 
                  key={tech}
                  className="px-6 py-3 glass border border-white/10 rounded-2xl text-sm font-medium hover:border-[#00d2ff]/50 hover:text-[#00d2ff] transition-all cursor-default"
                >
                  {tech}
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 text-center italic text-gray-400 text-sm">
              "Building custom AI pipelines isn't just about the LLM; it's about how you engineer the data, the memory, and the context."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
