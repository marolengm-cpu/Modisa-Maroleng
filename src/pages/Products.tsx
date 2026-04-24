import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Info, Truck, Scale, ChevronRight, Filter, Bird } from 'lucide-react';
import { cn } from '../lib/utils';

const categories = ['All', 'Hatchery', 'Broiler Chickens', 'Egg Layers', 'Abattoir'];

const products = [
  { 
    id: 1, 
    name: 'Day-Old Chick Hatchery', 
    category: 'Hatchery', 
    weight: 'Vaccinated Units', 
    price: 'Request Price', 
    img: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?q=80&w=2070&auto=format&fit=crop',
    featured: true
  },
  { 
    id: 2, 
    name: 'Premium Broilers', 
    category: 'Broiler Chickens', 
    weight: '1.2kg - 2.5kg', 
    price: 'Bulk RFQ', 
    img: 'https://images.unsplash.com/photo-1516466723207-f2735d58fa39?q=80&w=2070&auto=format&fit=crop',
    featured: true
  },
  { 
    id: 3, 
    name: 'Prime Egg Layers', 
    category: 'Egg Layers', 
    weight: 'Selected Pullets', 
    price: 'Volume Pricing', 
    img: 'https://images.unsplash.com/photo-1587334274328-64186a80aeee?q=80&w=2000&auto=format&fit=crop',
    featured: false
  },
  { 
    id: 4, 
    name: 'Certified Abattoir Services', 
    category: 'Abattoir', 
    weight: 'Processing Units', 
    price: 'Service Quote', 
    img: 'https://images.unsplash.com/photo-1594145070006-258ba994ff3c?q=80&w=2071&auto=format&fit=crop',
    featured: true
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col bg-bg">
      {/* Header */}
      <section className="bg-surface pt-48 pb-32 relative overflow-hidden border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col gap-6">
            <span className="mono-label !text-accent">Archive 2026</span>
            <h1 className="huge-heading">Catalogue.</h1>
            <p className="text-white/40 text-[14px] md:text-[16px] max-w-xl font-light leading-relaxed tracking-widest uppercase">
              Premium poultry cuts. Engineered for high-volume procurement and direct retail excellence. High-performance nutrition.
            </p>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 opacity-[0.03] pointer-events-none">
          <Bird size={600} />
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[80px] z-30 bg-bg/80 backdrop-blur-xl border-b border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12 items-start lg:items-center justify-between">
          <div className="flex flex-wrap items-center gap-4">
            {['All', 'Hatchery', 'Broiler Chickens', 'Egg Layers', 'Abattoir'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all border",
                  activeCategory === cat 
                    ? "bg-accent border-accent text-bg" 
                    : "bg-transparent border-white/10 text-white/40 hover:border-white/30"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full lg:w-96 border-b border-white/20 focus-within:border-accent transition-colors">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-white/20" size={16} />
            <input 
              type="text" 
              placeholder="Query Inventory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-4 py-4 bg-transparent text-[11px] font-mono tracking-widest uppercase focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="section-container min-h-[60vh] !pt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-bg p-10 group flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                   <span className="mono-label"># {product.id.toString().padStart(4, '0')}</span>
                   <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">TYPE // {product.category}</span>
                </div>

                <div className="aspect-[4/5] overflow-hidden mb-10 grayscale group-hover:grayscale-0 transition-all duration-700 bg-surface-light border border-white/5">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 shrink-0" />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <h3 className="text-2xl font-black mb-12 flex-1">{product.name}</h3>
                  
                  <div className="grid grid-cols-2 gap-8 mb-12 border-t border-white/5 pt-8">
                    <div className="space-y-1">
                      <p className="mono-label">Mass</p>
                      <p className="mono-value">{product.weight}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="mono-label">Price</p>
                      <p className="mono-value text-accent">{product.price}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    {product.category === 'Bulk/Wholesale' ? (
                      <button className="btn-secondary w-full">Request Quote</button>
                    ) : (
                      <button className="btn-primary w-full">Commit to Order</button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-48 border border-white/5 bg-surface/30">
            <Search className="mx-auto text-white/5 mb-8" size={120} />
            <h3 className="text-4xl font-black uppercase mb-4">No Match Found</h3>
            <p className="mono-label">Reset Query Parameters</p>
          </div>
        )}
      </section>

      {/* Tech Specifications */}
      <section className="border-t border-white/5 py-48 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-32">
          <div className="lg:w-1/3 space-y-12">
            <h2 className="text-6xl font-black uppercase leading-none tracking-tighter">System <br />Integrity.</h2>
            <p className="text-white/40 text-sm font-light leading-relaxed tracking-widest uppercase">Our processing facility adheres to strict archival standards. Each batch is verified for thermal performance and biological purity.</p>
          </div>
          
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-24">
             <div className="flex flex-col gap-8">
               <div className="w-24 h-[1px] bg-accent"></div>
               <div className="space-y-4">
                 <h4 className="mono-label !text-white">Thermal Control</h4>
                 <p className="text-xs text-white/50 leading-relaxed font-light uppercase tracking-widest italic">Core temperatures maintained at constant 4°C through precision-engineered sensor network. Zero threshold deviation.</p>
               </div>
             </div>
             <div className="flex flex-col gap-8">
               <div className="w-24 h-[1px] bg-accent"></div>
               <div className="space-y-4">
                 <h4 className="mono-label !text-white">Heritage Mapping</h4>
                 <p className="text-xs text-white/50 leading-relaxed font-light uppercase tracking-widest italic">100% genetic traceability across 14 points of reference. Authentic South African provenance verified by independent review.</p>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
