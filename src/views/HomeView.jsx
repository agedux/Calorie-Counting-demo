import React from 'react';
import { Menu, User, ChevronRight, Camera, Home, Calendar, Utensils } from 'lucide-react';

const HomeView = ({ onStartCamera, onNavigateHistory, meals, progress }) => {
  // 計算剩餘熱量 (假設每日目標 2100)
  const totalCal = meals.reduce((acc, curr) => acc + curr.cal, 0);
  const calLeft = Math.max(0, 2100 - totalCal);
  
  // 動態網格邏輯：
  // 1. 如果總數為偶數：全部 2x2
  // 2. 如果總數為奇數：最後一項 col-span-2 放大
  const isOdd = meals.length % 2 !== 0;
  const gridItems = isOdd ? meals.slice(0, -1) : meals;
  const featuredItem = isOdd ? meals[meals.length - 1] : null;

  return (
    <div className="flex flex-col h-full bg-surface-container-low overflow-hidden font-sans">
      {/* 1. Header */}
      <div className="flex items-center justify-between px-6 pt-12 pb-4 bg-white">
        <Menu size={24} className="text-primary" />
        <div className="flex-1" />
        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-primary/10">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-32 no-scrollbar">
        {/* 2. Today's Summary Card */}
        <div className="mx-4 mt-6 bg-white rounded-[3rem] p-8 shadow-sm relative overflow-hidden">
            <div className="flex justify-center mb-8">
                <div className="relative w-48 h-48 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90">
                        <circle cx="96" cy="96" r="80" fill="none" stroke="#f1f5f9" strokeWidth="16" />
                        <circle 
                            cx="96" cy="96" r="80" 
                            fill="none" 
                            stroke="#006a34" 
                            strokeWidth="16" 
                            strokeDasharray="502" 
                            strokeDashoffset={502 - (502 * progress / 100)}
                            strokeLinecap="round" 
                            className="transition-all duration-1000 ease-out"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-black text-on-surface leading-none transition-all">{calLeft.toLocaleString()}</span>
                        <span className="text-[10px] font-bold text-on-surface/40 uppercase tracking-widest">剩餘熱量</span>
                    </div>
                </div>
            </div>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-black text-on-surface mb-1">今日攝取概覽</h2>
                <p className="text-sm font-medium text-on-surface/40">已達成每日攝取目標的 {progress}%</p>
            </div>

            {/* Macros */}
            <div className="space-y-6">
                {[
                    { 
                        label: '碳水化合物', 
                        current: Math.round(173 * progress / 60), 
                        goal: 263, 
                        color: 'bg-primary' 
                    },
                    { 
                        label: '蛋白質', 
                        current: Math.round(63 * progress / 60), 
                        goal: 105, 
                        color: 'bg-primary' 
                    },
                    { 
                        label: '脂肪', 
                        current: Math.round(35 * progress / 60), 
                        goal: 70, 
                        color: 'bg-secondary' 
                    }
                ].map((macro) => {
                    const macroPct = Math.min(100, (macro.current / macro.goal) * 100);
                    return (
                        <div key={macro.label}>
                            <div className="flex justify-between text-[10px] font-black tracking-widest mb-2">
                                <span className="text-primary">{macro.label}</span>
                                <span className="text-on-surface">{macro.current}g / {macro.goal}g</span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div 
                                    className={`h-full ${macro.color} transition-all duration-1000 ease-out`} 
                                    style={{ width: `${macroPct}%` }} 
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>

        {/* 3. Recent Meals Section (Dynamic Grid) */}
        <div className="px-4 mt-10">
            <div className="flex justify-between items-center mb-6 px-2">
                <h3 className="text-xl font-black text-on-surface">近期飲食</h3>
                <button 
                  onClick={onNavigateHistory}
                  className="text-[10px] font-black text-primary uppercase tracking-[0.2em]"
                >
                  查看全部
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Regular Grid Items */}
                {gridItems.map((meal, idx) => (
                    <div key={idx} className="bg-white rounded-[2.5rem] p-4 shadow-sm flex flex-col animate-in fade-in zoom-in duration-500">
                        <div className="w-full aspect-square bg-slate-50 rounded-[2rem] mb-4 overflow-hidden shadow-inner">
                            <img src={meal.img} className="w-full h-full object-cover" alt={meal.title} />
                        </div>
                        <div className="flex-1 flex flex-col justify-between px-1">
                            <h4 className="font-bold text-sm text-on-surface leading-tight mb-2 line-clamp-2">{meal.title}</h4>
                            <div className="text-[10px] font-black text-primary uppercase">
                                {meal.cal} <span className="opacity-30">大卡</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Featured Large Item (Only if odd) */}
                {featuredItem && (
                    <div className="col-span-2 bg-white rounded-[2.5rem] p-4 shadow-sm flex items-center gap-5 animate-in slide-in-from-bottom-4 duration-500">
                        <div className="w-24 h-24 bg-slate-50 rounded-[2rem] overflow-hidden shadow-inner shrink-0">
                            <img src={featuredItem.img} className="w-full h-full object-cover" alt={featuredItem.title} />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                            <span className="text-[8px] font-black text-primary uppercase tracking-[0.2em] mb-1">最新加入</span>
                            <h4 className="font-black text-lg text-on-surface leading-tight mb-1">{featuredItem.title}</h4>
                            <div className="text-xl font-black text-primary leading-none">
                                {featuredItem.cal} <span className="text-[10px] opacity-30 uppercase font-black ml-1">大卡</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* 4. Insight Card */}
        <div className="mx-4 mt-8 bg-[#6dfe9c]/20 rounded-[3rem] p-8 border-l-[6px] border-primary mb-8">
            <h3 className="text-lg font-black text-primary mb-4 leading-tight">AI 營養師分析建議</h3>
            <p className="text-sm font-medium text-on-surface/70 leading-relaxed">
                您今天的蛋白質攝取量比平均高出 15%。這將顯著幫助您在傍晚散步後的肌肉修復。
            </p>
        </div>
      </div>

      {/* 5. Bottom Navigation Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-white border-t border-slate-100 flex items-center justify-around px-6 z-30">
            <div className="flex flex-col items-center gap-1">
                <div className="w-14 py-2 bg-[#6dfe9c]/30 rounded-full flex items-center justify-center text-primary">
                    <Home size={24} fill="currentColor" />
                </div>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">首頁</span>
            </div>

            <button 
                onClick={onStartCamera}
                className="w-16 h-16 bg-primary rounded-full shadow-lg shadow-primary/40 flex items-center justify-center text-white -mt-16 border-4 border-white transition-transform active:scale-90"
            >
                <Camera size={28} />
            </button>

            <button 
                onClick={onNavigateHistory}
                className="flex flex-col items-center gap-1 opacity-30 transition-opacity hover:opacity-100"
            >
                <Calendar size={24} />
                <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">歷史紀錄</span>
            </button>
      </div>
    </div>
  );
};

export default HomeView;
