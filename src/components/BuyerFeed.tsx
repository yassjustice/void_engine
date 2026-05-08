import { motion } from 'motion/react';
import { ShoppingCart, Eye, Tag, ArrowUpRight } from 'lucide-react';
import { Product } from '../types';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'PULSE BREAKER JACKET',
    description: 'Neon-infused waterproof shell with integrated LED fibers.',
    price: 499,
    tags: ['outerwear', 'led', 'waterproof'],
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    isEnhanced: true,
    sellerId: 's1',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'VOID RUNNER V2',
    description: 'Reactive soul technology for urban terrain navigation.',
    price: 280,
    tags: ['footwear', 'reactive', 'carbon'],
    imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    isEnhanced: true,
    sellerId: 's2',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'CHROME CARGO OPS',
    description: 'Industrial-grade pants with modular storage modules.',
    price: 320,
    tags: ['pants', 'modular', 'industrial'],
    imageUrl: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&q=80&w=800',
    isEnhanced: true,
    sellerId: 's3',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'NEURAL LINK HOODIE',
    description: 'Soft-touch mesh with thermal-regulating graphene layers.',
    price: 150,
    tags: ['essentials', 'graphene', 'thermal'],
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    isEnhanced: true,
    sellerId: 's4',
    createdAt: new Date().toISOString(),
  }
];

export default function BuyerFeed() {
  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div className="flex flex-col">
          <div className="text-[10px] font-mono tracking-[0.4em] uppercase text-white/40 mb-2">Market_Feed // Global</div>
          <h1 className="text-8xl editorial-heading">theCuratedVoid</h1>
        </div>
        <div className="flex gap-4 font-mono text-[10px]">
          <button className="border border-steel px-4 py-1.5 bg-concrete hover:border-neon-cyan transition-colors">FILTER: ALL</button>
          <button className="border border-steel px-4 py-1.5 bg-concrete hover:border-neon-cyan transition-colors">SORT: NEWEST</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_PRODUCTS.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="group cursor-pointer border border-[#222] bg-concrete overflow-hidden relative flex flex-col h-full"
          >
            {/* Image Container */}
            <div className="aspect-[3/4] bg-[#1a1a1a] flex items-center justify-center relative overflow-hidden">
              <img 
                src={product.imageUrl} 
                alt={product.title}
                className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-105 group-hover:brightness-90 transition-all duration-700"
              />
              
              {/* Badge */}
              <div className="absolute top-2 right-2 px-2 py-1 bg-neon-cyan text-noir text-[9px] font-mono font-bold">
                AI_ENHANCED
              </div>

              {/* Grid Placeholder for aesthetic if image fails */}
              <div className="absolute inset-x-8 inset-y-12 border border-white/5 pointer-events-none" />
            </div>

            {/* Content Area */}
            <div className="p-6 flex flex-col flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] group-hover:text-neon-cyan transition-colors">
                  {product.title}
                </h3>
                <span className="text-neon-cyan font-mono text-xs">${product.price}.00</span>
              </div>
              
              <p className="text-[10px] text-gray-500 uppercase tracking-tighter leading-tight font-mono">
                {product.tags.join(' / ')}
              </p>

              <div className="flex gap-2 pt-2">
                <span className="px-2 py-1 border border-steel text-[9px] font-mono opacity-50">SZ_V1</span>
                <span className="px-2 py-1 border border-steel text-[9px] font-mono opacity-50">UNIT_001</span>
              </div>

              <div className="pt-4 mt-auto">
                <button className="w-full brutal-btn border-steel bg-[#111] hover:bg-neon-cyan hover:text-noir transition-all py-3 font-bold">
                  Acquire_Access
                </button>
              </div>
            </div>
            
            <div className="absolute top-0 right-0 w-px h-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>

      <div className="h-12 border-t border-[#222] mt-16 flex items-center justify-between font-mono text-[10px] text-[#555]">
        <span>SESSION_DURATION: 00:42:15</span>
        <div className="flex gap-8">
          <span>NODE_LATENCY: 12ms</span>
          <span>ENCRYPTED_ENDPOINT: VOID-SVR-NYC-01</span>
        </div>
      </div>
    </div>
  );
}
