import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

const LoveQuotes: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  
  const quotes = [
    "You are my today and all of my tomorrows ❤️",
    "In a sea of people, my eyes will always search for you 💕",
    "You are my favorite notification 📱💖",
    "Every love story is beautiful, but ours is my favorite 📖✨",
    "You make my heart skip a beat and my soul dance 💃❤️",
    "With you, I am home 🏠💕"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-40 pointer-events-none">
      <div className="bg-gradient-to-r from-rose-500/20 to-pink-500/20 backdrop-blur-sm rounded-full px-6 py-3 border border-rose-300/30 shadow-lg">
        <div className="flex items-center gap-2 text-rose-200 text-sm font-dancing animate-fade-in-out">
          <Heart size={16} className="text-red-400 animate-pulse" fill="currentColor" />
          <span className="whitespace-nowrap">{quotes[currentQuote]}</span>
          <Heart size={16} className="text-red-400 animate-pulse" fill="currentColor" />
        </div>
      </div>
    </div>
  );
};

export default LoveQuotes;