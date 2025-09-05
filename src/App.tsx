import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, Music, Star } from 'lucide-react';
import FloatingHearts from './components/FloatingHearts';
import CandleFlame from './components/CandleFlame';
import MusicPlayer from './components/MusicPlayer';
import InvitationCard from './components/InvitationCard';
import AnimatedBackground from './components/AnimatedBackground';
import RoseAnimation from './components/RoseAnimation';
import LoveQuotes from './components/LoveQuotes';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);
    
    const surpriseTimer = setTimeout(() => {
      setShowSurprise(true);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-900 via-rose-900 via-red-800 to-pink-900">
      <AnimatedBackground />
      <FloatingHearts />
      <RoseAnimation />
      <MusicPlayer />
      
      {/* Enhanced Sparkles and Stars Animation */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          >
            {Math.random() > 0.5 ? (
              <Sparkles className="text-yellow-300 opacity-70" size={12 + Math.random() * 8} />
            ) : (
              <Star className="text-pink-300 opacity-60" size={8 + Math.random() * 6} fill="currentColor" />
            )}
          </div>
        ))}
      </div>

      {/* Love Quotes Component */}
      <LoveQuotes />

      <div className={`transition-all duration-2000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center relative z-10">
          
          {/* Header with Candles */}
          <div className="text-center mb-8 relative">
            <div className="flex items-center justify-center gap-8 mb-6">
              <CandleFlame />
              <CandleFlame />
              <div className="transform hover:scale-105 transition-transform duration-500">
                <h1 className="text-5xl md:text-7xl font-great-vibes text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-200 to-yellow-200 drop-shadow-2xl animate-pulse">
                  For My Dearest
                </h1>
                <h2 className="text-6xl md:text-8xl font-great-vibes text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-rose-200 to-pink-300 mt-2 drop-shadow-2xl animate-bounce-slow">
                  Kushu
                </h2>
              </div>
              <CandleFlame />
              <CandleFlame />
            </div>
            
            <div className="flex items-center justify-center gap-2 text-rose-200 animate-fade-in-up" style={{ animationDelay: '1s' }}>
              <Heart className="animate-pulse text-red-400" size={20} />
              <p className="text-lg font-playfair italic opacity-90 text-center">
                You light up my world brighter than a thousand stars ✨
              </p>
              <Heart className="animate-pulse text-red-400" size={20} />
            </div>
          </div>

          {/* Surprise Message */}
          {showSurprise && (
            <div className="mb-8 animate-fade-in-up">
              <div className="bg-gradient-to-r from-pink-500/20 to-rose-500/20 backdrop-blur-sm rounded-2xl p-6 border border-rose-300/30 text-center">
                <h3 className="text-2xl font-great-vibes text-yellow-300 mb-2">💕 Special Surprise! 💕</h3>
                <p className="text-rose-200 font-dancing text-lg">
                  Every moment with you feels like a fairytale come true!
                </p>
              </div>
            </div>
          )}

          {/* Main Invitation Card */}
          <InvitationCard />

          {/* Footer Message */}
          <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: '2s' }}>
            <div className="bg-gradient-to-r from-black/30 to-purple-900/30 backdrop-blur-sm rounded-2xl p-8 border border-rose-300/30 shadow-2xl">
              <p className="text-rose-200 font-playfair text-xl italic mb-4 leading-relaxed">
                "In your eyes, I found my home.<br />
                In your heart, I found my love.<br />
                In your soul, I found my forever."
              </p>
              <div className="flex items-center justify-center gap-2">
                <Heart className="text-red-400 animate-pulse" size={16} />
                <span className="text-lg text-rose-300 font-dancing">
                  With all my love, always and forever 💖
                </span>
                <Heart className="text-red-400 animate-pulse" size={16} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;