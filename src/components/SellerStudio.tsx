import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, Camera, Terminal, AlertTriangle, Cpu, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

export default function SellerStudio() {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files[0]);
    }
  };

  const handleFiles = (file: File) => {
    setUploading(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      const base64data = reader.result as string;
      navigate('/seller/processing', { state: { image: base64data } });
    };
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 h-full pb-20">
      <header className="space-y-4">
        <div className="flex items-center gap-2 text-neon-cyan">
          <Terminal size={14} />
          <span className="text-[10px] font-mono uppercase tracking-[0.4em]">SOURCE_INGESTION_v2</span>
        </div>
        <h2 className="text-7xl font-black tracking-tighter uppercase leading-none">
          ASSET_UPLOAD
        </h2>
      </header>

      {/* Main Upload Zone */}
      <div 
        className={cn(
          "relative border border-steel aspect-square md:aspect-video flex flex-col items-center justify-center transition-all duration-500",
          dragActive ? "border-neon-cyan bg-neon-cyan/5" : "bg-concrete",
          "cursor-pointer group overflow-hidden"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          ref={fileInputRef}
          type="file" 
          className="hidden" 
          accept="image/*"
          onChange={handleChange}
        />

        <div className="z-10 flex flex-col items-center gap-6 text-center">
          <div className="w-16 h-16 border border-steel flex items-center justify-center group-hover:border-neon-cyan transition-colors">
            <div className="w-0.5 h-6 bg-neon-cyan animate-pulse absolute" />
            <div className="h-0.5 w-6 bg-neon-cyan animate-pulse absolute" />
            <Upload size={24} className="opacity-20 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <div className="space-y-1">
            <p className="text-xs font-mono tracking-widest uppercase">
              {dragActive ? "RELEASE_RAW" : "DROP_PRODUCT_SOURCE.JPG"}
            </p>
            <p className="text-[9px] text-white/30 uppercase tracking-widest">
              UPSCALE_PIPELINE: ACTIVE
            </p>
          </div>

          <button className="mt-4 brutal-btn brutal-btn-primary">
            Upload_Raw_Asset
          </button>
        </div>

        {/* Ambient background effect */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,#00F0FF_0%,transparent_70%)]" />
      </div>

      {/* Footer Info Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="brutal-card bg-neon-cyan/5 border-neon-cyan/20">
          <h4 className="text-[10px] font-bold text-neon-cyan uppercase mb-2">NEURAL_STABILITY_PROTOCOL</h4>
          <p className="text-[11px] leading-relaxed opacity-60">
            System automatically adjusts exposure and synthesizes missing texture data using VOID_ENGINE v4.2 architecture.
          </p>
        </div>
        <div className="brutal-card">
          <h4 className="text-[10px] font-bold uppercase mb-2">ENCRYPTION_LAYER</h4>
          <p className="text-[11px] leading-relaxed opacity-60">
            All ingested data is tunneled through secure endpoints. Source metadata is stripped before market deployment.
          </p>
        </div>
      </div>
    </div>
  );
}
