import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, MessageSquare, Clock, Globe, Send, CheckCircle2, ChevronRight, MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Contact() {
  const [formType, setFormType] = useState<'b2b' | 'consumer'>('b2b');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="flex flex-col bg-bg text-content">
      {/* Header */}
      <section className="bg-surface pt-48 pb-32 relative overflow-hidden border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col gap-6">
            <span className="mono-label !text-accent">Section 04</span>
            <h1 className="huge-heading">Connect.</h1>
            <p className="mono-label mt-8 !text-white opacity-40">System Access // Encrypted RFQ Portal</p>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
           <MapPin size={400} className="absolute -top-20 -left-20" />
        </div>
      </section>

      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-32">
          {/* Info Column */}
          <div className="lg:col-span-1 space-y-24">
            <div className="space-y-12">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Endpoints.</h2>
              <div className="space-y-12">
                <div className="flex items-start gap-8">
                  <div className="w-10 h-[1px] bg-accent mt-3"></div>
                  <div>
                    <p className="mono-label mb-2">Voice Channel</p>
                    <p className="text-xl font-black">+27 12 345 6789</p>
                    <p className="text-[10px] uppercase opacity-40 tracking-widest mt-1">01 Kingfisher Cres, Meyersdal, Alberton</p>
                  </div>
                </div>

                <div className="flex items-start gap-8">
                  <div className="w-10 h-[1px] bg-accent mt-3"></div>
                  <div>
                    <p className="mono-label mb-2">Data Stream</p>
                    <p className="text-xl font-black lowercase italic">info@basothochickens.co.za</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12 border border-white/5 bg-surface relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Clock size={120} />
              </div>
              <h3 className="mono-label !text-white mb-8 italic tracking-widest">Temporal Logistics</h3>
              <ul className="space-y-6 text-[10px] font-bold uppercase tracking-[0.3em]">
                <li className="flex justify-between border-b border-white/5 pb-4">
                  <span className="opacity-40">Mon — Fri</span>
                  <span className="text-accent">06:00 – 17:00</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-4">
                  <span className="opacity-40">Saturday</span>
                  <span className="text-accent">06:00 – 12:00</span>
                </li>
                <li className="flex justify-between">
                  <span className="opacity-40">Sunday</span>
                  <span className="opacity-10">Archival Only</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-2">
            <div className="border border-white/10 bg-surface/50 p-12 md:p-20 relative">
              <div className="absolute top-0 right-0 w-32 h-32 border-r border-t border-accent/20"></div>
              
              <div className="flex gap-12 mb-16 border-b border-white/5">
                <button
                  onClick={() => setFormType('b2b')}
                  className={cn(
                    "pb-6 text-[10px] font-bold uppercase tracking-[0.4em] transition-all",
                    formType === 'b2b' ? "text-accent border-b-2 border-accent" : "text-white/20"
                  )}
                >
                  B2B Portal
                </button>
                <button
                  onClick={() => setFormType('consumer')}
                  className={cn(
                    "pb-6 text-[10px] font-bold uppercase tracking-[0.4em] transition-all",
                    formType === 'consumer' ? "text-accent border-b-2 border-accent" : "text-white/20"
                  )}
                >
                  General Query
                </button>
              </div>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20"
                  >
                    <div className="w-16 h-16 border border-accent rotate-45 flex items-center justify-center mx-auto mb-12">
                      <div className="w-full h-[1px] bg-accent -rotate-45"></div>
                    </div>
                    <h3 className="text-4xl font-black uppercase mb-6 tracking-tighter">Entry Accepted.</h3>
                    <p className="mono-label !text-accent">Response Latency: 12-24 Hours</p>
                    <button onClick={() => setIsSubmitted(false)} className="mt-12 btn-primary">
                      Reset Interface
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key={formType}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-12"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-3">
                        <label className="mono-label">Identity</label>
                        <input required type="text" className="w-full bg-transparent border-b border-white/20 focus:border-accent py-4 text-[11px] font-mono tracking-widest uppercase outline-none transition-all placeholder:text-white/5" placeholder="Name // Entity" />
                      </div>
                      <div className="space-y-3">
                        <label className="mono-label">Channel</label>
                        <input required type="email" className="w-full bg-transparent border-b border-white/20 focus:border-accent py-4 text-[11px] font-mono tracking-widest uppercase outline-none transition-all placeholder:text-white/5" placeholder="Email@Network.Com" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="mono-label">Query Protocol</label>
                      <textarea rows={4} className="w-full bg-transparent border-b border-white/20 focus:border-accent py-4 text-[11px] font-mono tracking-widest uppercase outline-none transition-all resize-none placeholder:text-white/5" placeholder="Input detailed requirements for algorithmic review..." />
                    </div>
                    <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-8">
                       <p className="text-[9px] font-bold uppercase tracking-[0.5em] text-white/20">Archiving v2.4.1 // Stable</p>
                       <button type="submit" className="btn-primary w-full md:w-auto px-16">Execute Transmission</button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
