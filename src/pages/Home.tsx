import { motion } from 'motion/react';
import { Bird, ShieldCheck, Truck, Globe, ChevronRight, Award, BadgeCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

export default function Home() {
  return (
    <div className="flex flex-col bg-bg">
      {/* Hero Banner */}
      <section className="relative h-[100vh] flex flex-col justify-center px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?q=80&w=2073&auto=format&fit=crop" 
            alt="Premium Poultry" 
            className="w-full h-full object-cover shrink-0 grayscale brightness-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="flex flex-col gap-2 mb-12">
            <span className="mono-label !text-accent opacity-100">Establishment v2.4</span>
            <div className="w-12 h-[1px] bg-accent"></div>
          </div>

          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="huge-heading flex flex-col"
          >
            <span>Premium</span>
            <span className="ml-[10%] text-accent">Excellence</span>
          </motion.h1>

          <div className="mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[14px] md:text-[18px] leading-relaxed text-white/50 max-w-xl font-light"
            >
              Basotho Chickens Poultry (Pty) Ltd. Modern brand strategy meets agricultural precision. Delivering high-performance results across Gauteng and Western Cape.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4"
            >
              <Link to="/products" className="btn-primary">
                The Catalogue
              </Link>
              <Link to="/contact" className="btn-secondary">
                Request RFQ
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="absolute right-0 top-1/2 -translate-y-1/2 vertical-text opacity-10 hidden xl:block">
          PRM — 0492 — SOUTH AFRICA — 2026
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-white/5 bg-surface py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: 'Network', value: 'National' },
            { label: 'Origin', value: 'SA-Owned' },
            { label: 'Standard', value: 'Verified' },
            { label: 'Latency', value: '<24 Hours' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col gap-2">
              <span className="mono-label">{item.label}</span>
              <span className="mono-value text-accent">{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About Snapshot */}
      <section className="section-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <div className="relative order-2 lg:order-1">
             <div className="absolute -inset-4 border border-white/5 pointer-events-none"></div>
             <img 
               src="https://images.unsplash.com/photo-1516466723207-f2735d58fa39?q=80&w=2070&auto=format&fit=crop" 
               alt="Poultry Farm" 
               className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute bottom-12 -right-12 bg-bg border border-white/10 p-8 hidden md:block">
               <p className="mono-label mb-2">Metrics</p>
               <p className="text-4xl font-black text-accent">100%</p>
               <p className="text-[10px] tracking-widest font-bold opacity-30 mt-1 uppercase">Traceable Build</p>
             </div>
           </div>

          <motion.div {...fadeIn} className="space-y-12 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="mono-label !text-accent">The Philosophy</h2>
              <h3 className="text-5xl md:text-7xl font-black uppercase leading-[0.85] tracking-tighter">
                Rooted in <br />Heritage.
              </h3>
            </div>
            
            <p className="text-white/50 text-[16px] leading-relaxed font-light">
              We bridge the gap between large-scale commercial farming and personalized agricultural craftsmanship. Our hub delivers functional clarity and uncompromising quality.
            </p>
            
            <div className="pt-8 border-t border-white/5">
              <Link to="/about" className="btn-primary inline-block">
                View Heritage Archive
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="bg-surface py-32 border-y border-white/5 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-12">
            <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              The <span className="text-white/10">Selection</span>
            </h3>
            <div className="h-[1px] flex-1 bg-white/5 mx-12 hidden lg:block"></div>
            <Link to="/products" className="btn-secondary">View All Items</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-white/5 border border-white/5">
            {[
              { 
                ref: 'SYS-HATCH', 
                name: 'The Hatchery', 
                img: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?q=80&w=2070&auto=format&fit=crop'
              },
              { 
                ref: 'SYS-BROIL', 
                name: 'Premium Broilers', 
                img: 'https://images.unsplash.com/photo-1516466723207-f2735d58fa39?q=80&w=2070&auto=format&fit=crop'
              },
              { 
                ref: 'SYS-EGGS', 
                name: 'Egg Layers', 
                img: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee?q=80&w=2000&auto=format&fit=crop'
              },
            ].map((p, i) => (
              <div key={i} className="bg-bg p-12 group overflow-hidden">
                <div className="flex justify-between items-start mb-12">
                  <span className="mono-label">REF.{p.ref}</span>
                  <Award className="text-accent opacity-20 group-hover:opacity-100 transition-opacity" size={20} />
                </div>
                <div className="aspect-square mb-8 overflow-hidden bg-surface-light border border-white/5">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                </div>
                <h4 className="text-2xl font-black mb-6">{p.name}</h4>
                <Link to="/products" className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent hover:text-white transition-colors">
                  System Detail →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto border border-accent bg-accent/5 p-16 md:p-24 flex flex-col md:flex-row items-center justify-between gap-16 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 border border-accent/20 rotate-45 translate-x-32 -translate-y-32"></div>
          
          <div className="space-y-6 max-w-2xl relative z-10">
            <h3 className="text-4xl md:text-6xl font-black uppercase leading-[0.85] tracking-tighter">
              Massive Scale <br /><span className="text-accent underline decoration-2 underline-offset-8">Procurement.</span>
            </h3>
            <p className="text-white/40 font-light text-sm tracking-widest uppercase">Request bulk institutional quotes via encrypted RFQ portal.</p>
          </div>
          
          <Link to="/contact" className="btn-primary !bg-accent !text-bg !border-accent relative z-10 px-12 py-6">
            Enter Portal
          </Link>
        </div>
      </section>
    </div>
  );
}
