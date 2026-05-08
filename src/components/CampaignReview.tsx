import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Edit2, Globe, Tag, DollarSign, ArrowLeft, ArrowRight, Share2, Sparkles } from 'lucide-react';
import { AIProcessingResult } from '../types';
import { cn } from '../lib/utils';

export default function CampaignReview() {
  const location = useLocation();
  const navigate = useNavigate();
  const result: AIProcessingResult | undefined = location.state?.result;
  
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <p className="font-mono text-neon-cyan">ERROR: DATA_VOID_DETECTED</p>
        <button onClick={() => navigate('/seller')} className="mt-4 brutal-btn border-steel">
          RETURN_TO_STUDIO
        </button>
      </div>
    );
  }

  const handlePublish = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center"
      >
        <div className="w-24 h-24 border border-neon-cyan flex items-center justify-center text-neon-cyan mb-4">
          <Check size={48} />
        </div>
        <h2 className="text-4xl font-bold uppercase tracking-widest text-neon-cyan">DEPLOYMENT_COMPLETE</h2>
        <p className="font-mono text-xs tracking-[0.2em] text-white/40 max-w-sm">
          ASSET HAS BEEN BROADCASTED TO THE GLOBAL CURATED_VOID NETWORK.
        </p>
        <div className="flex gap-4 pt-8">
          <button onClick={() => navigate('/')} className="brutal-btn brutal-btn-primary">
            VIEW_MARKET
          </button>
          <button onClick={() => navigate('/seller')} className="brutal-btn border-steel">
            NEW_INGESTION
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-32">
      <header className="flex items-center justify-between border-b border-steel pb-6">
        <button onClick={() => navigate('/seller')} className="flex items-center gap-2 text-white/40 hover:text-white transition-colors uppercase text-[10px] font-mono">
          <ArrowLeft size={16} />
          [BACK_TO_SOURCE]
        </button>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono text-white/20">SEQ_ID: QM-90210</span>
          <span className="px-2 py-0.5 bg-neon-cyan text-noir text-[10px] font-bold">READY_TO_DEPLOY</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Enhanced Image Preview */}
        <section className="space-y-6">
          <div className="relative group">
            <div className="brutal-card p-2 bg-concrete border-steel group-hover:border-neon-cyan transition-colors">
              <img src={result.enhancedImageUrl} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" alt="Enhanced product" />
              
              <div className="absolute top-4 right-4 bg-noir border border-neon-cyan p-2">
                 <div className="text-neon-cyan text-[9px] font-mono font-bold tracking-widest">
                   NEURAL_UPSCALE_SINK
                 </div>
              </div>
            </div>
          </div>
          
          <div className="h-24 border border-steel bg-[#111] p-4 font-mono text-[9px] text-white/30 overflow-hidden relative">
            <div className="space-y-1">
              <div>&gt; VERIFYING_PIXEL_DENSITY... PASS</div>
              <div>&gt; RECONSTRUCTING_RGB_CHANNELS... OK</div>
              <div>&gt; APPLYING_STUDIO_LIGHTINGV3... DONE</div>
              <div>&gt; EXPORTING_AS_NEON_ASSET_1080P...</div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#111] to-transparent" />
          </div>
        </section>

        {/* Right: Campaign Details */}
        <section className="space-y-10">
          <div className="space-y-2">
            <div className="text-[10px] font-mono text-neon-cyan tracking-[0.3em] uppercase opacity-50">// GENERATED_IDENTIFIER</div>
            <h3 className="text-6xl font-black tracking-tight uppercase leading-none">
              {result.title}
            </h3>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-mono text-neon-cyan tracking-[0.3em] uppercase opacity-50">// MARKET_VALUE</div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-mono text-neon-cyan">$</span>
              <span className="text-6xl font-black">{result.suggestedPrice}</span>
              <span className="text-white/20 font-mono text-xs ml-2 tracking-widest">USD_ESTIMATE</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-mono text-neon-cyan tracking-[0.3em] uppercase opacity-50">// SEMANTIC_DATA</div>
            <p className="text-xs text-white/60 leading-relaxed font-sans italic border-l border-steel pl-4 py-1">
              {result.description}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {result.tags.map(tag => (
                <div key={tag} className="border border-steel px-3 py-1 text-[9px] font-mono uppercase bg-concrete/50">
                  {tag}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8">
            <button 
              onClick={handlePublish}
              disabled={isPublishing}
              className={cn(
                "w-full py-6 bg-neon-cyan text-noir flex items-center justify-center gap-4 text-sm font-black uppercase tracking-widest transition-all",
                "hover:bg-white active:scale-[0.98]",
                isPublishing && "opacity-50 cursor-not-allowed"
              )}
            >
              {isPublishing ? (
                <>
                  <div className="w-4 h-4 border-2 border-noir border-t-transparent animate-spin" />
                  <span>TRANSMITTING_TO_GRID...</span>
                </>
              ) : (
                <>
                  <Globe size={18} />
                  <span>Deploy_to_Curated_Void</span>
                </>
              )}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
