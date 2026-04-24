import { motion } from 'motion/react';
import { Target, Leaf, Users, ShieldCheck, Truck, Factory, History, Search } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true }
};

export default function About() {
  return (
    <div className="flex flex-col bg-bg">
      {/* Header */}
      <section className="bg-surface pt-48 pb-32 text-center px-6 relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 opacity-5">
           <Bird size={400} className="absolute -top-20 -left-20" />
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <span className="mono-label !text-accent">Section 02</span>
          <h1 className="huge-heading">Heritage.</h1>
          <p className="mono-label mt-8 !text-white opacity-40">System Build // Premium Poultry Production</p>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <motion.div {...fadeIn} className="aspect-[4/5] bg-surface grayscale hover:grayscale-0 transition-all duration-700 order-2 lg:order-1 relative border border-white/5 p-4">
             <img 
              src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?q=80&w=2070&auto=format&fit=crop" 
              alt="Founding vision" 
              className="w-full h-full object-cover shrink-0"
            />
            <div className="absolute top-8 right-8 vertical-text opacity-10">EST. 2026 // CAPE TOWN</div>
          </motion.div>
          
          <motion.div {...fadeIn} className="space-y-12 order-1 lg:order-2">
            <div className="flex flex-col gap-4">
              <span className="mono-label !text-accent">The Concept</span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.85]">Our <br />Story.</h2>
            </div>
            
            <p className="text-white/50 text-[16px] leading-relaxed font-light tracking-widest uppercase italic border-l border-accent/40 pl-8">
              The story begins with agricultural precision. Basotho Chickens Poultry (Pty) Ltd was founded to disrupt the binary choice between industrial scale and small-scale inconsistency.
            </p>
            
            <p className="text-white/40 text-[14px] leading-relaxed font-light">
              We developed a "Full Business Hub" model that bridges Gauteng and George. Our supply chain is engineered for transparency, ensuring that every unit produced meets archival standards of quality.
            </p>

            <div className="pt-12 border-t border-white/5 flex gap-12">
               <div className="flex flex-col gap-2">
                 <span className="mono-label">Archive Ref</span>
                 <span className="mono-value">#BAS-26-01</span>
               </div>
               <div className="flex flex-col gap-2">
                 <span className="mono-label">Status</span>
                 <span className="mono-value text-accent">Active // Verified</span>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-surface py-48 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-4 mb-32">
            <span className="mono-label !text-accent">The Protocol</span>
            <h3 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">Mission <span className="text-white/5">Parameters</span></h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5">
            {[
              { title: 'Quality First', desc: 'Clinical health and safety standards integrated into the core architecture of our supply chain.' },
              { title: 'Network', desc: 'Investing in local infrastructure and national logistics to maintain 100% SA-owned equity.' },
              { title: 'Sustainability', desc: 'Resource management protocols that optimize environmental impact and animal welfare.' },
            ].map((value, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="p-16 bg-bg flex flex-col gap-8 group"
              >
                <div className="w-12 h-12 border border-accent rotate-45 flex items-center justify-center group-hover:bg-accent transition-all duration-300">
                  <div className="w-full h-[1px] bg-accent group-hover:bg-bg -rotate-45"></div>
                </div>
                <h4 className="text-3xl font-black uppercase">{value.title}</h4>
                <p className="text-white/40 font-light text-sm tracking-widest leading-relaxed uppercase">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div className="space-y-16">
            <h3 className="text-5xl font-black uppercase tracking-tighter leading-none">Functional <br />Clarity.</h3>
            
            <div className="space-y-12">
              {[
                { ref: '01', title: 'Rearing Protocol', desc: 'Climate-controlled habitats with bioluminescence monitoring.' },
                { ref: '02', title: 'Processing Logic', desc: 'Low-latency supply flow from facility to refrigerated storage.' },
                { ref: '03', title: 'Deployment', desc: 'Dedicated fleet delivery with constant temperature reporting.' },
              ].map((step, i) => (
                <div key={i} className="flex gap-12 group">
                  <span className="text-accent font-mono text-xl opacity-20 group-hover:opacity-100 transition-opacity">{step.ref}</span>
                  <div className="space-y-3">
                    <h4 className="text-xl font-black uppercase">{step.title}</h4>
                    <p className="text-white/40 text-xs tracking-widest uppercase font-light leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-surface border border-white/5 p-8 flex flex-col justify-end min-h-[500px] relative overflow-hidden grayscale">
             <img 
               src="https://images.unsplash.com/photo-1594145070006-258ba994ff3c?q=80&w=2071&auto=format&fit=crop" 
               className="absolute inset-0 w-full h-full object-cover opacity-20"
             />
             <div className="relative z-10 space-y-6">
                <span className="mono-label">System Visual v2.4</span>
                <p className="text-3xl font-black uppercase tracking-tighter leading-none">Operations <br />Center.</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
