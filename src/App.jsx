import React, { useState } from 'react';
import PhoneFrame from './components/PhoneFrame';
import HomeView from './views/HomeView';
import WeeklyHistoryView from './views/WeeklyHistoryView';
import CameraView from './views/CameraView';
import ResultsView from './views/ResultsView';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [isProcessing, setIsProcessing] = useState(false);

  // --- 全域狀態管理 ---
  const [meals, setMeals] = useState([
    { title: '酪梨蛋吐司', cal: 420, img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=200&auto=format&fit=crop' },
    { title: '藜麥沙拉碗', cal: 540, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=200&auto=format&fit=crop' },
    { title: '野莓果昔碗', cal: 299, img: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=200&auto=format&fit=crop' }
  ]);
  
  const [progress, setProgress] = useState(60);

  const handleCapture = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentView('results');
    }, 2000);
  };

  const handleAddMeal = (newMeal) => {
    // 1. 更新紀錄清單
    setMeals(prev => [...prev, newMeal]);
    
    // 2. 計算新進度 (假設每日目標 2100 大卡)
    const mealProgress = Math.round((newMeal.cal / 2100) * 100);
    setProgress(prev => Math.min(100, prev + mealProgress));
    
    // 3. 返回首頁
    setCurrentView('home');
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="animate-in fade-in duration-500 h-full">
            <HomeView 
              meals={meals}
              progress={progress}
              onStartCamera={() => setCurrentView('camera')} 
              onNavigateHistory={() => setCurrentView('weekly-history')}
            />
          </div>
        );
      case 'weekly-history':
        return (
          <div className="animate-in fade-in duration-500 h-full">
            <WeeklyHistoryView 
              onNavigateHome={() => setCurrentView('home')} 
              onStartCamera={() => setCurrentView('camera')}
            />
          </div>
        );
      case 'camera':
        return (
          <div className="animate-in fade-in zoom-in-95 duration-300 h-full">
            <CameraView 
              onCapture={handleCapture} 
              onClose={() => setCurrentView('home')}
            />
          </div>
        );
      case 'results':
        return (
          <div className="animate-in slide-in-from-bottom-10 duration-500 h-full">
            <ResultsView 
              onBack={() => setCurrentView('camera')} 
              onAdd={handleAddMeal}
              onBackToHome={() => setCurrentView('home')}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f0] flex flex-col items-center justify-center p-4">
      {/* Demo Description */}
      <div className="absolute top-8 left-8 max-w-xs hidden lg:block">
        <h2 className="text-primary font-bold tracking-widest uppercase text-xs mb-2">AI 飲食管理系統</h2>
        <p className="text-on-surface/60 text-sm leading-relaxed">
          高端植物風格熱量追蹤體驗，專注於正念飲食與質感美學。
        </p>
      </div>

      <PhoneFrame>
        {isProcessing && (
          <div className="absolute inset-0 z-[60] glass-overlay flex flex-col items-center justify-center gap-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary">正在分析中...</span>
          </div>
        )}
        {renderView()}
      </PhoneFrame>

      <div className="mt-8 text-[10px] font-medium text-on-surface/30 tracking-widest uppercase">
        Botanical Archivist Design System • v1.0
      </div>
    </div>
  );
}

export default App;
