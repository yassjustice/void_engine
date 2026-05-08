import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Cpu, Zap, Search, Layers, Sparkles } from 'lucide-react';
import { generateCampaign, enhanceImage } from '../services/aiService';

export default function AIProcessor() {
  const location = useLocation();
  const navigate = useNavigate();
  const [status, setStatus] = useState('INITIALIZING_NEURAL_LINK');
  const [progress, setProgress] = useState(0);
  
  const originalImage = location.state?.image;

  useEffect(() => {
    if (!originalImage) {
      navigate('/seller');
      return;
    }

    const process = async () => {
      // Simulate phases
      const phases = [
        { msg: 'DECONSTRUCTING_IMAGE_LAYERS', delay: 1000, prog: 20 },
        { msg: 'UPSCALING_TEXTURE_MATRICES', delay: 1500, prog: 45 },
        { msg: 'SYNTHESIZING_STUDIO_LIGHTING', delay: 1500, prog: 70 },
        { msg: 'INJECTING_SEMANTIC_METADATA', delay: 1000, prog: 90 },
        { msg: 'FINALIZING_CAMPAIGN_DATA', delay: 800, prog: 100 }
      ];

      for (const phase of phases) {
        setStatus(phase.msg);
        setProgress(phase.prog);
        await new Promise(r => setTimeout(r, phase.delay));
      }

      try {
        const [enhancedImage, campaign] = await Promise.all([
          enhanceImage(originalImage),
          generateCampaign(originalImage)
        ]);

        navigate('/seller/review', { 
          state: { 
            result: {
              ...campaign,
              enhancedImageUrl: enhancedImage
            } 
          } 
        });
      } catch (error) {
        console.error(error);
        navigate('/seller');
      }
    };

    process();
  }, [originalImage, navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-12 max-w-2xl mx-auto">
      {/* Central Visualizer */}
      <div className="relative w-64 h-64">
        {/* Orbitals */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 border border-white/10 rounded-full"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-4 border border-neon-cyan/20 rounded-full"
        />
        
        {/* Core */}
        <div className="absolute inset-8 border border-neon-cyan flex items-center justify-center bg-noir">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Cpu size={48} className="text-neon-cyan shadow-[0_0_20px_rgba(0,255,255,0.5)]" />
          </motion.div>
        </div>

        {/* Pulsing Glitch Effect for original image */}
        <div className="absolute -inset-4 opacity-10 pointer-events-none overflow-hidden blur-sm">
           <img src={originalImage} className="w-full h-full object-cover" alt="" />
        </div>
      </div>

      {/* Status Indicators */}
      <div className="w-full space-y-6 font-mono">
        <div className="flex justify-between items-end text-xs tracking-widest">
          <div className="flex items-center gap-2">
            <Zap size={14} className="text-neon-cyan animate-pulse" />
            <span className="text-neon-cyan underline underline-offset-4">{status}</span>
          </div>
          <span className="text-white/40">{progress}%</span>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-steel w-full relative overflow-hidden">
          <motion.div 
            className="h-full bg-neon-cyan shadow-[0_0_10px_rgba(0,255,255,0.8)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>

        {/* Processing Logs */}
        <div className="brutal-card bg-noir border-steel p-4 h-32 overflow-hidden relative">
          <div className="space-y-1 text-[9px] text-white/40">
            <div>[INIT] LOADING_WEIGHTS: float16_v4</div>
            <div className="text-neon-cyan">[OK] NEURAL_BRIDGE_ESTABLISHED</div>
            <div>[PROC] BLUR_DETECTED: 0.1245 sigma</div>
            <div>[PROC] SEGMENTING_CLOTHING_INSTANCE...</div>
            <div className="text-neon-cyan opacity-70">[WARN] LIGHTING_INCONSISTENCY: NORMALIZING</div>
            <div>[SYNC] RETRIEVING_MARKET_TRENDS...</div>
            <motion.div 
              animate={{ opacity: [0, 1] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="inline-block w-1 h-3 bg-neon-cyan ml-1"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-noir to-transparent h-full pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
