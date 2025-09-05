import React from 'react';

const CandleFlame: React.FC = () => {
  return (
    <div className="relative">
      {/* Candle Stick */}
      <div className="w-6 h-20 bg-gradient-to-b from-amber-100 to-amber-200 rounded-full mx-auto relative">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1">
          {/* Wick */}
          <div className="w-0.5 h-2 bg-gray-800 rounded-full"></div>
          
          {/* Flame */}
          <div className="relative -top-1 left-1/2 transform -translate-x-1/2">
            <div className="w-3 h-5 bg-gradient-to-t from-red-500 via-orange-400 to-yellow-300 rounded-full animate-flicker">
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-orange-300 to-yellow-200 rounded-full animate-flicker-inner"></div>
            </div>
            
            {/* Glow Effect */}
            <div className="absolute inset-0 -m-2 bg-orange-300/30 rounded-full blur-sm animate-pulse"></div>
            <div className="absolute inset-0 -m-4 bg-yellow-200/20 rounded-full blur-md animate-pulse"></div>
          </div>
        </div>
      </div>
      
      {/* Candle Base */}
      <div className="w-8 h-3 bg-gradient-to-b from-amber-300 to-amber-400 rounded-full mx-auto mt-1"></div>
    </div>
  );
};

export default CandleFlame;