import React, { useState } from 'react';
import { ArrowLeft, MoreHorizontal, Timer, Utensils, Sparkles, CheckCircle2 } from 'lucide-react';

const ResultsView = ({ onBack, onAdd, onBackToHome }) => {
  // 1. 狀態管理：份量基準 (1.0)
  const [portion, setPortion] = useState(1.0);

  // 2. 基準數據 (當 portion 為 1.0 時)
  const baseCalories = 420;
  const basePrepTime = 12; // 基準備餐時間
  const baseMacros = {
    protein: 24,
    carbs: 58,
    fat: 14,
    fiber: 12
  };
  const currentDailyDone = 59; // 調整基準值，使 1.0 份量時進度為 79% (59 + 20)

  // 3. 計算連動數值
  const currentCalories = Math.round(baseCalories * portion);
  const currentPrepTime = Math.round(basePrepTime * portion);
  const dailyProgress = Math.min(100, currentDailyDone + Math.round((currentCalories / 2100) * 100));
  
  const macros = [
    { label: '蛋白質', value: Math.round(baseMacros.protein * portion) + 'g', bar: Math.min(100, 40 * portion) + '%', icon: '蛋', iconColor: 'bg-[#6dfe9c] text-primary' },
    { label: '碳水化合物', value: Math.round(baseMacros.carbs * portion) + 'g', bar: Math.min(100, 75 * portion) + '%', icon: '碳', iconColor: 'bg-[#69f6b8] text-primary' },
    { label: '脂肪', value: Math.round(baseMacros.fat * portion) + 'g', bar: Math.min(100, 30 * portion) + '%', icon: '脂', iconColor: 'bg-[#fee2e2] text-red-600' },
    { label: '纖維素', value: Math.round(baseMacros.fiber * portion) + 'g', bar: Math.min(100, 80 * portion) + '%', icon: '纖', iconColor: 'bg-[#e0f2fe] text-blue-600' }
  ];

  return (
    <div className="flex flex-col h-full bg-surface overflow-hidden font-sans">
      {/* 1. Sticky Header */}
      <div className="flex items-center justify-between px-6 pt-12 pb-4 bg-white/80 backdrop-blur-md z-20">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface/70">
          <ArrowLeft size={20} />
        </button>
        <span className="text-primary font-black tracking-tight">掃描結果</span>
        <button className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface/70">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-32">
        {/* 2. Text-Based Hero Card */}
        <div className="relative w-full rounded-[3rem] bg-primary/5 p-10 mt-4 border border-primary/10 shadow-sm">
          <div className="inline-block bg-primary px-3 py-1 rounded-md text-[10px] font-black text-white uppercase tracking-widest mb-6">
            分析認證
          </div>
          <h1 className="text-5xl font-black text-primary leading-[0.9] mb-6">
            地中海 <br /> 蔬食沙拉
          </h1>
          <div className="space-y-4">
            <p className="text-on-surface/80 text-sm font-bold tracking-tight">
              健康首選 • 高纖維 • 植物性蛋白
            </p>
            <p className="text-on-surface/60 text-xs leading-relaxed">
              這道沙拉結合了鮮採的鷹嘴豆、小黃瓜、櫻桃番茄與在地時蔬，並淋上特製的新鮮檸檬油醋。
            </p>
          </div>
          <div className="absolute top-10 right-8 opacity-10">
            <Utensils size={80} />
          </div>
        </div>

        {/* 3. Estimated Energy (Dynamic) */}
        <div className="bg-white rounded-[2.5rem] p-8 mt-6 shadow-sm border border-black/5">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface/40">預估熱量</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-7xl font-black text-primary leading-none transition-all duration-300">{currentCalories}</span>
            <span className="text-xl font-bold text-on-surface/80">大卡</span>
          </div>
          
          <div className="mt-6">
            <div className="w-full h-2 bg-primary-container/30 rounded-full overflow-hidden">
               <div className="h-full bg-primary rounded-full transition-all duration-500 ease-out" style={{ width: `${dailyProgress}%` }} />
            </div>
            <div className="flex justify-end mt-2">
                <span className="text-[10px] font-black text-primary uppercase tracking-tighter">
                    今日目標 {dailyProgress}%
                </span>
            </div>
          </div>
        </div>

        {/* 4. Stats Row */}
        <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-surface-container-low p-6 rounded-[2rem] flex flex-col items-center">
                <Timer size={24} className="text-primary mb-2" />
                <span className="text-[8px] font-black uppercase tracking-widest text-on-surface/30">建議備餐</span>
                <span className="text-xl font-black transition-all">{currentPrepTime}分</span>
            </div>
            <div className="bg-surface-container-low p-6 rounded-[2rem] flex flex-col items-center">
                <Utensils size={24} className="text-primary mb-2" />
                <span className="text-[8px] font-black uppercase tracking-widest text-on-surface/30">預估份量</span>
                <span className="text-xl font-black">{Math.round(350 * portion)}克</span>
            </div>
        </div>

        {/* 5. Portion Size Slider (Real Interactive) */}
        <div className="bg-surface-container-low rounded-[2.5rem] p-8 mt-4">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h3 className="text-xl font-black">份量調整</h3>
                    <p className="text-[10px] text-on-surface/40 font-medium leading-tight mt-1">
                        調整以符合您實際 <br /> 的攝取量
                    </p>
                </div>
                <div className="text-right">
                    <span className="text-4xl font-black text-primary transition-all">{portion.toFixed(1)}</span>
                    <span className="block text-[8px] font-black uppercase tracking-widest opacity-40">碗</span>
                </div>
            </div>
            
            <div className="relative px-2">
                <input 
                    type="range" 
                    min="0.5" 
                    max="2.0" 
                    step="0.1" 
                    value={portion} 
                    onChange={(e) => setPortion(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-black/10 rounded-full appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between mt-6 text-[8px] font-black uppercase tracking-widest opacity-30">
                    <span className={portion <= 0.8 ? 'text-primary opacity-100 scale-110 transition-all' : ''}>少量</span>
                    <span className={portion > 0.8 && portion < 1.3 ? 'text-primary opacity-100 scale-110 transition-all' : ''}>正常</span>
                    <span className={portion >= 1.3 ? 'text-primary opacity-100 scale-110 transition-all' : ''}>大量</span>
                </div>
            </div>
        </div>

        {/* 6. Nutritional Breakdown (Dynamic) */}
        <div className="bg-surface-container-low rounded-[2.5rem] p-4 mt-4">
            <h3 className="text-lg font-black px-4 py-4">營養成分細節</h3>
            <div className="bg-white rounded-[2rem] p-6 space-y-8 shadow-inner">
                {macros.map((macro) => (
                    <div key={macro.label} className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg ${macro.iconColor} shadow-sm`}>
                            {macro.icon}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-bold text-on-surface">{macro.label}</span>
                                <span className="text-sm font-black text-on-surface transition-all">{macro.value}</span>
                            </div>
                            <div className="w-full h-1 bg-surface-container-low rounded-full overflow-hidden">
                                <div 
                                    className={`h-full transition-all duration-500 ease-out ${macro.label === '脂肪' ? 'bg-red-600' : macro.label === '纖維素' ? 'bg-blue-600' : 'bg-primary'} rounded-full`} 
                                    style={{ width: macro.bar }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* 7. Vitality Insight */}
        <div className="bg-[#6dfe9c]/20 rounded-[2.5rem] p-8 mt-4 border-l-[6px] border-primary text-on-surface/80">
            <div className="flex items-center gap-2 text-primary font-black mb-4">
                <Sparkles size={18} />
                <span className="text-lg tracking-tight">AI 智慧營養分析</span>
            </div>
            <p className="text-xs font-medium leading-relaxed">
                這餐的膳食纖維含量極高，這將有助於維持您的能量水平直到晚餐。如果能搭配一些優質蛋白質（如烤雞胸肉或豆腐），能更進一步優化您今天的營養平衡。
            </p>
        </div>
      </div>

      {/* 8. Sticky Action Buttons */}
      <div className="absolute bottom-0 left-0 right-0 p-6 pt-10 bg-gradient-to-t from-surface via-surface/90 to-transparent flex flex-col gap-3">
        <button 
          onClick={() => onAdd({
            title: '地中海蔬食沙拉',
            cal: currentCalories,
            img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=200&auto=format&fit=crop'
          })}
          className="w-full py-5 rounded-full bg-primary text-white font-black text-lg flex items-center justify-center gap-3 shadow-2xl shadow-primary/40 active:scale-95 transition-transform"
        >
          加入今日飲食日誌
          <CheckCircle2 size={24} />
        </button>
        
        <button 
          onClick={onBackToHome}
          className="w-full py-3 rounded-full text-on-surface/40 font-bold text-sm hover:text-on-surface/60 transition-colors active:scale-95"
        >
          不記錄，返回首頁
        </button>
      </div>
    </div>
  );
};

export default ResultsView;
