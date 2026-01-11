
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, send to API
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#00d2ff]/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold font-sora">
            Let's Scale <span className="text-[#00d2ff]">Your Vision</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ready to integrate intelligence into your business? Reach out for a free consultation and project roadmap.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="space-y-8">
            <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#00d2ff]/10 rounded-2xl flex items-center justify-center text-[#00d2ff]">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-300 uppercase">Email</h4>
                  <p className="text-lg font-medium">hello@muhammadatim.ai</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-400/10 rounded-2xl flex items-center justify-center text-emerald-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-300 uppercase">WhatsApp</h4>
                  <p className="text-lg font-medium">+1 (555) AI-CHAT</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-400/10 rounded-2xl flex items-center justify-center text-purple-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-300 uppercase">Location</h4>
                  <p className="text-lg font-medium">Digital Nomad / Global</p>
                </div>
              </div>
            </div>

            <div className="p-8 glass rounded-3xl border border-[#00d2ff]/20 bg-[#00d2ff]/5">
              <h4 className="font-bold mb-2">Free Consultation</h4>
              <p className="text-sm text-gray-400 mb-4">Book a 30-min strategy session to discuss your bot's architecture.</p>
              <button className="w-full py-3 bg-[#00d2ff] text-[#121212] font-bold rounded-xl hover:scale-105 transition-transform">
                Book a Slot
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            {submitted ? (
              <div className="glass h-full rounded-[2.5rem] p-12 border border-[#00d2ff]/20 flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
                <div className="w-20 h-20 bg-emerald-400/10 rounded-full flex items-center justify-center text-emerald-400">
                  <CheckCircle size={48} />
                </div>
                <h3 className="text-3xl font-bold font-sora">Message Sent!</h3>
                <p className="text-gray-400 max-w-sm">
                  Thanks for reaching out. My AI assistant is already processing your request, and I'll personally get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 glass rounded-xl text-sm font-bold hover:bg-white/5"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-[2.5rem] p-10 border border-white/10 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#00d2ff]/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase ml-1">Business Email</label>
                    <input 
                      type="email" 
                      required
                      placeholder="john@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#00d2ff]/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Interested In</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#00d2ff]/50 transition-colors appearance-none">
                    <option className="bg-[#121212]">Customer Support Bot</option>
                    <option className="bg-[#121212]">Lead Gen / WhatsApp Automation</option>
                    <option className="bg-[#121212]">Voice AI Integration</option>
                    <option className="bg-[#121212]">Internal Knowledge Base AI</option>
                    <option className="bg-[#121212]">Other AI Solutions</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1">Message</label>
                  <textarea 
                    rows={5}
                    required
                    placeholder="Briefly describe your project goals..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-[#00d2ff]/50 transition-colors resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-[#00d2ff] text-[#121212] font-bold rounded-2xl flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(0,210,255,0.3)] transition-all"
                >
                  Send Message
                  <Send size={20} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
