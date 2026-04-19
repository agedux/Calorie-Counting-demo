import React from 'react';
import { Menu, ChevronLeft, ChevronRight, Sun, Utensils, Coffee, Moon, Home, Camera, Calendar } from 'lucide-react';

const WeeklyHistoryView = ({ onNavigateHome, onStartCamera }) => {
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

      <div className="flex-1 overflow-y-auto pb-32">
        {/* 2. Title and Date Selector */}
        <div className="px-6 mt-6">
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">2023年 9月</span>
            <div className="flex items-center justify-between mt-2">
                <h2 className="text-4xl font-black text-on-surface">每週 <br /> 歷史紀錄</h2>
                <div className="flex gap-2">
                    <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                        <ChevronLeft size={20} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>

        {/* 3. Calendar Strip */}
        <div className="flex justify-between px-6 mt-8">
            {[
                { day: '一', date: '11' },
                { day: '二', date: '12' },
                { day: '三', date: '13', active: true },
                { day: '四', date: '14' },
                { day: '五', date: '15' },
                { day: '六', date: '16' },
                { day: '日', date: '17' },
            ].map((d) => (
                <div key={d.date} className="flex flex-col items-center gap-3">
                    <span className="text-[8px] font-black text-on-surface/30 uppercase">{d.day}</span>
                    <div className={`w-10 h-14 rounded-full flex items-center justify-center text-sm font-black ${d.active ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-transparent text-on-surface/40'}`}>
                        {d.date}
                    </div>
                    <div className={`w-1 h-1 rounded-full ${d.active ? 'bg-primary' : 'bg-slate-200'}`} />
                </div>
            ))}
        </div>

        {/* 4. Daily Summary Card (Green) */}
        <div className="mx-4 mt-8 bg-primary rounded-[3rem] p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-70">9月13日 星期三</span>
                <div className="mt-2 mb-8">
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-6xl font-black leading-none">1,642</span>
                        <span className="text-xl font-bold opacity-70">大卡</span>
                    </div>
                    <div className="text-[11px] font-medium opacity-60 mt-1">
                        每日目標：2,100 大卡
                    </div>
                </div>

                {/* Ring & Macro Pills */}
                <div className="flex items-center gap-8">
                    <div className="relative w-24 h-24 flex items-center justify-center">
                        <svg className="w-full h-full -rotate-90">
                            <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                            <circle 
                                cx="48" cy="48" r="40" 
                                fill="none" 
                                stroke="#6dfe9c" 
                                strokeWidth="8" 
                                strokeDasharray="251" 
                                strokeDashoffset="55" 
                                strokeLinecap="round" 
                            />
                        </svg>
                        <span className="absolute text-lg font-black">78%</span>
                    </div>

                    <div className="flex-1 grid grid-cols-1 gap-2">
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 flex flex-col">
                            <span className="text-[8px] font-black opacity-60 uppercase">碳水</span>
                            <span className="text-sm font-black text-[#6dfe9c]">188g</span>
                        </div>
                        <div className="flex gap-2">
                            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 flex flex-col">
                                <span className="text-[8px] font-black opacity-60 uppercase">蛋白質</span>
                                <span className="text-sm font-black text-[#6dfe9c]">92g</span>
                            </div>
                            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 flex flex-col">
                                <span className="text-[8px] font-black opacity-60 uppercase">脂肪</span>
                                <span className="text-sm font-black text-[#6dfe9c]">58g</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10" />
        </div>

        {/* 5. Logged Meals */}
        <div className="px-6 mt-10">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-on-surface">飲食紀錄</h3>
                <button className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">編輯日誌</button>
            </div>

            <div className="space-y-4">
                {[
                    { type: '早餐', title: '奇異果燕麥希臘優格', cal: '420', icon: <Sun size={20} />, color: 'bg-[#6dfe9c]/20 text-primary', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=200&auto=format&fit=crop' },
                    { type: '午餐', title: '酪梨藜麥佛陀碗', cal: '680', icon: <Utensils size={20} />, color: 'bg-[#6dfe9c]/20 text-primary', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=200&auto=format&fit=crop' },
                    { type: '下午茶', title: '青蘋果配杏仁醬', cal: '215', icon: <Coffee size={20} />, color: 'bg-blue-50 text-blue-600', img: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=200&auto=format&fit=crop' },
                    { type: '晚餐', title: '檸檬香草鮭魚配蘆筍', cal: '327', icon: <Moon size={20} />, color: 'bg-green-50 text-green-700', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=200&auto=format&fit=crop' }
                ].map((meal, idx) => (
                    <div key={idx} className="bg-white rounded-[2rem] p-4 flex items-center gap-4 shadow-sm border-l-[4px] border-primary">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-50">
                            <img src={meal.img} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`p-1 rounded-md ${meal.color}`}>{meal.icon}</span>
                                <span className="text-lg font-black text-on-surface tracking-tight">{meal.type}</span>
                            </div>
                            <p className="text-[10px] font-medium text-on-surface/40 leading-tight">{meal.title}</p>
                        </div>
                        <div className="text-right">
                            <span className="text-xl font-black text-on-surface">{meal.cal}</span>
                            <span className="block text-[8px] font-black opacity-30 uppercase">千卡</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* 6. Bottom Navigation Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-white border-t border-slate-100 flex items-center justify-around px-6 z-30">
            <button onClick={onNavigateHome} className="flex flex-col items-center gap-1 opacity-30">
                <Home size={24} />
                <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">首頁</span>
            </button>

            <button 
                onClick={onStartCamera}
                className="flex flex-col items-center gap-1 opacity-30"
            >
                <div className="w-14 h-10 flex items-center justify-center">
                    <Camera size={24} />
                </div>
                <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">相機</span>
            </button>

            <div className="flex flex-col items-center gap-1">
                <div className="w-14 py-2 bg-[#6dfe9c]/30 rounded-full flex items-center justify-center text-primary">
                    <Calendar size={24} fill="currentColor" />
                </div>
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">歷史紀錄</span>
            </div>
      </div>
    </div>
  );
};

export default WeeklyHistoryView;
