import React from 'react';

const RoseAnimation: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Animated Rose Petals */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-fall opacity-60"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 4}s`
          }}
        >
          <div 
            className="w-3 h-3 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full transform rotate-45 shadow-lg"
            style={{
              clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
            }}
          />
        </div>
      ))}
      
      {/* Floating Rose Icons */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`rose-${i}`}
          className="absolute animate-float-gentle opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${8 + Math.random() * 4}s`
          }}
        >
          <div className="text-2xl">🌹</div>
        </div>
      ))}
    </div>
  );
};

export default RoseAnimation;