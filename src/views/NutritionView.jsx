import React from 'react';
import { ArrowLeft, Share2 } from 'lucide-react';

const NutritionView = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-surface">
      {/* Navigation */}
      <div className="flex items-center justify-between p-6 pt-12">
        <button onClick={onBack} className="p-2 -ml-2 text-on-surface/70">
          <ArrowLeft size={24} />
        </button>
        <div className="text-[10px] font-bold tracking-widest uppercase">Nutrition Report</div>
        <button className="p-2 -mr-2 text-on-surface/70">
          <Share2 size={20} />
        </button>
      </div>

      <div className="flex-1 px-8 pb-12 overflow-y-auto">
        {/* Vitality Ring Section */}
        <div className="flex flex-col items-center justify-center my-8 relative">
           <svg className="w-64 h-64 -rotate-90">
                {/* Background Track */}
                <circle 
                    cx="128" cy="128" r="100" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="24"
                    className="text-surface-container-highest opacity-40"
                />
                {/* Vitality Ring Gradient */}
                <defs>
                    <linearGradient id="vitalityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#006a34" />
                        <stop offset="100%" stopColor="#69f6b8" />
                    </linearGradient>
                </defs>
                <circle 
                    cx="128" cy="128" r="100" 
                    fill="none" 
                    stroke="url(#vitalityGradient)" 
                    strokeWidth="24"
                    strokeDasharray="628"
                    strokeDashoffset="150"
                    strokeLinecap="round"
                />
           </svg>
           <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">76%</span>
                <span className="text-[10px] font-bold text-on-surface/50 tracking-widest uppercase mt-1">Daily Target</span>
           </div>
        </div>

        {/* Macro Breakdown */}
        <div className="grid grid-cols-3 gap-4 mb-12">
            {[
                { label: 'Protein', value: '24g', color: 'bg-primary' },
                { label: 'Carbs', value: '48g', color: 'bg-secondary' },
                { label: 'Fats', value: '12g', color: 'bg-primary-container' }
            ].map((macro) => (
                <div key={macro.label} className="bg-surface-container-low p-4 rounded-xl flex flex-col items-center shadow-sm">
                    <div className={`w-2 h-2 rounded-full ${macro.color} mb-2`} />
                    <span className="text-lg font-bold">{macro.value}</span>
                    <span className="text-[8px] font-bold text-on-surface/50 uppercase tracking-tighter">{macro.label}</span>
                </div>
            ))}
        </div>

        {/* The Macro-Wave (Simplified Area Chart) */}
        <div className="mb-12">
            <h3 className="text-sm font-bold tracking-widest uppercase mb-4 opacity-50">Calorie Trend</h3>
            <div className="bg-surface-container-low p-6 rounded-3xl h-32 relative overflow-hidden flex items-end">
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#6dfe9c" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#6dfe9c" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <path 
                        d="M0 128 C 40 100, 80 120, 120 80 C 160 40, 200 60, 240 40 C 280 20, 320 60, 360 30 C 400 0, 440 0, 480 0 V 128 H 0 Z" 
                        fill="url(#waveGradient)"
                        className="translate-y-4"
                    />
                    <path 
                        d="M0 128 C 40 100, 80 120, 120 80 C 160 40, 200 60, 240 40 C 280 20, 320 60, 360 30 C 400 0, 440 0, 480 0" 
                        fill="none" 
                        stroke="#006a34" 
                        strokeWidth="2"
                        className="translate-y-4"
                    />
                </svg>
                <div className="relative z-10 w-full flex justify-between text-[8px] font-bold opacity-30 uppercase tracking-tighter px-2">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
            </div>
        </div>

        {/* Editorial Insight */}
        <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10">
            <p className="text-xs italic leading-relaxed text-on-surface/80">
                "This harvest bowl provides a perfect balance of complex carbohydrates and healthy fats, essential for sustained vitality throughout your afternoon."
            </p>
        </div>
      </div>
    </div>
  );
};

export default NutritionView;
