import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Grid, ShoppingBag, Terminal, Sparkles, X, LayoutTemplate } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocation, Link, useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isSeller = location.pathname.startsWith('/seller');
  
  return (
    <div className={cn(
      "min-h-screen flex flex-col relative",
      isSeller ? "font-mono border-[12px] border-steel" : "font-sans bg-noir"
    )}>
      {/* Navigation Header */}
      <header className="h-16 border-b border-steel flex items-center justify-between px-8 bg-concrete sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-4 transition-opacity hover:opacity-80">
            <div className="w-8 h-8 bg-neon-cyan rounded-sm flex items-center justify-center">
              <div className="w-4 h-4 border-2 border-noir rotate-45"></div>
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase font-mono text-neon-cyan">VOID_ENGINE v4.2</span>
          </Link>
        </div>
        
        <nav className="flex gap-8 text-[10px] font-mono tracking-widest uppercase">
          <Link to="/" className={cn(
            "transition-all duration-200 border-b pb-1",
            !isSeller ? "text-neon-cyan border-neon-cyan" : "text-editorial-gray/50 border-transparent hover:text-editorial-gray"
          )}>[Marketplace]</Link>
          <Link to="/seller" className={cn(
            "transition-all duration-200 border-b pb-1",
            isSeller ? "text-neon-cyan border-neon-cyan" : "text-editorial-gray/50 border-transparent hover:text-editorial-gray"
          )}>[Studio]</Link>
          <span className="opacity-30 cursor-not-allowed">[Network]</span>
        </nav>

        <div className="hidden md:block text-[10px] font-mono opacity-50 tracking-tighter">
          UPLINK_ESTABLISHED: 0x82A1
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:flex-row h-full">
        {/* Secondary aside for Seller Studio if active */}
        {isSeller && (
           <aside className="w-full md:w-[380px] border-b md:border-b-0 md:border-r border-steel bg-concrete flex flex-col p-6 font-mono overflow-y-auto">
             <div className="mb-8">
               <div className="text-[10px] uppercase tracking-widest text-neon-cyan mb-2">// Seller_Studio_Active</div>
               <h2 className="text-2xl font-bold uppercase leading-none mb-4">AI_PROCESSING_HUB</h2>
               <div className="text-[11px] opacity-60 leading-relaxed italic">
                 Deploying high-fidelity neural architectures for selective market penetration.
               </div>
             </div>
             
             <div className="flex-1 space-y-4">
               <div className="border border-steel p-4 bg-[#080808]">
                 <div className="flex justify-between text-[10px] mb-2 uppercase tracking-tighter">
                   <span>ENHANCEMENT_LOG</span>
                   <span className="text-neon-cyan animate-pulse">RUNNING</span>
                 </div>
                 <div className="text-[10px] font-mono leading-tight opacity-40 h-32 overflow-hidden">
                   {`> ANALYZING_STRUCTURE...
> UPSCALE_X4_INITIATED...
> GEN_AI_TEXTURE_SYNTHESIS...
> CALCULATING_SEO_VECTORS...
> COLOR_BALANCE_STABILIZED.
> READY_FOR_REVIEW.`}
                 </div>
               </div>
             </div>
           </aside>
        )}

        {/* Dynamic Route Content */}
        <div className="flex-1 overflow-y-auto bg-noir relative px-2 py-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Marquee Footer */}
      <footer className="h-8 bg-neon-cyan text-noir flex items-center px-4 justify-between font-mono font-bold text-[9px] uppercase tracking-widest relative z-50">
        <div className="overflow-hidden flex-1 flex whitespace-nowrap">
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-12"
          >
            {[
              "SYSTEM_ALERT: HIGH_DEMAND_FOR_CORE_SHELL_SERIES",
              "NEW_LISTING_IN_STUDIO_BY_USER_092",
              "AI_STABILITY_100%",
              "NO_NETWORK_DROPS_DETECTED",
              "NEURAL_UPSCALING_ENGINE_ONLINE"
            ].map((msg, i) => (
              <span key={i}>// {msg}</span>
            ))}
          </motion.div>
        </div>
        <span className="pl-8 bg-neon-cyan z-10 sticky right-0">V.24.9.0</span>
      </footer>
      
      {isSeller && <div className="scanline" />}
    </div>
  );
}
