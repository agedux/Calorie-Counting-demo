import React from 'react';
import { X, Zap, Utensils, RotateCcw, Image as ImageIcon } from 'lucide-react';

const CameraView = ({ onCapture, onClose }) => {
  return (
    <div className="flex flex-col h-full bg-black relative font-sans text-white overflow-hidden">
      {/* 1. Background Camera Preview */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop" 
          alt="Camera Preview" 
          className="w-full h-full object-cover brightness-[0.85]"
        />
      </div>

      {/* 2. Top Header */}
      <div className="relative z-10 flex justify-between items-center px-6 pt-12">
        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center transition-transform active:scale-90"
        >
          <X size={20} />
        </button>
        
        <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase">即時分析中</span>
        </div>

        <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
          <Zap size={20} fill="white" />
        </button>
      </div>

      {/* 3. Viewfinder & Identification Overlay */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-6">
        {/* Instruction Hint */}
        <div className="mb-6 bg-primary/20 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-primary/30 animate-in fade-in zoom-in duration-500">
            <p className="text-[11px] font-bold text-primary tracking-wide text-center leading-relaxed">
                請將碗對準中心進行掃描
            </p>
        </div>

        {/* The Viewfinder Box */}
        <div className="w-full aspect-square border-4 border-primary/60 rounded-[3rem] relative shadow-[0_0_30px_rgba(110,254,156,0.2)]">
          
          {/* Corner Brackets */}
          <div className="absolute top-[-4px] left-[-4px] w-12 h-12 border-t-8 border-l-8 border-primary rounded-tl-[3rem]" />
          <div className="absolute top-[-4px] right-[-4px] w-12 h-12 border-t-8 border-r-8 border-primary rounded-tr-[3rem]" />
          <div className="absolute bottom-[-4px] left-[-4px] w-12 h-12 border-b-8 border-l-8 border-primary rounded-bl-[3rem]" />
          <div className="absolute bottom-[-4px] right-[-4px] w-12 h-12 border-b-8 border-r-8 border-primary rounded-br-[3rem]" />

          {/* Bowl Silhouette Placeholder (Visual Guide) */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
            <div className="w-48 h-32 border-4 border-dashed border-white rounded-[50%_50%_80%_80%]" />
          </div>

          {/* Scanning Line */}
          <div className="absolute top-1/2 left-0 w-full h-[3px] bg-primary shadow-[0_0_20px_rgba(110,254,156,1)] animate-[scan_2.5s_infinite]" />
          
          {/* Identification Bubble */}
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[90%] bg-primary-container text-primary p-5 rounded-[2.5rem] shadow-2xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 border-2 border-primary/20">
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/30">
              <Utensils size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold leading-tight opacity-70">辨識結果：蔬食沙拉</span>
              <span className="text-xl font-black leading-tight mt-0.5">約 350 克</span>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-[9px] font-black uppercase tracking-[0.2em]">掃描分析完成</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Controls Container */}
      <div className="relative z-10 pb-12 flex flex-col items-center gap-8">
        
        {/* Shutter Row */}
        <div className="w-full px-10 flex items-center justify-between">
          {/* Gallery Preview */}
          <div className="w-14 h-14 rounded-full border-2 border-white/20 overflow-hidden bg-black/40 p-1">
             <img 
               src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=200&auto=format&fit=crop" 
               className="w-full h-full object-cover rounded-full"
               alt="Gallery"
             />
          </div>

          {/* Large Shutter Button */}
          <button 
            onClick={onCapture}
            className="w-24 h-24 rounded-full border-[6px] border-white/20 p-1.5 transition-transform active:scale-90"
          >
            <div className="w-full h-full rounded-full bg-white shadow-inner" />
          </button>

          {/* Camera Flip */}
          <button className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10">
            <RotateCcw size={24} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% { top: 10%; opacity: 0; }
          50% { top: 90%; opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default CameraView;
