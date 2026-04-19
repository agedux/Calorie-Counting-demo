import React from 'react';

const PhoneFrame = ({ children }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-surface p-8">
      {/* iPhone 14-ish Frame */}
      <div className="relative w-[390px] h-[844px] bg-black rounded-[55px] shadow-2xl border-[8px] border-black overflow-hidden ring-4 ring-gray-200">
        {/* Notch / Dynamic Island */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-[20px] z-50 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-slate-800 ml-auto mr-4" />
        </div>
        
        {/* Screen Content */}
        <div className="w-full h-full bg-surface overflow-hidden relative">
          {children}
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[130px] h-[5px] bg-gray-300/50 rounded-full z-50" />
      </div>
    </div>
  );
};

export default PhoneFrame;
