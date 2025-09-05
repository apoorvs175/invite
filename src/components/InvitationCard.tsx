import React, { useState } from 'react';
import { Heart, Calendar, Clock, MapPin, Sparkles, Gift, Star } from 'lucide-react';

const InvitationCard: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleRSVP = () => {
    setIsClicked(true);
    // Add a romantic surprise effect
    setTimeout(() => setIsClicked(false), 2000);
  };

  return (
    <div 
      className="max-w-2xl mx-auto relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-rose-400/30 to-pink-400/30 rounded-3xl blur-xl transform scale-105 animate-pulse"></div>
      
      <div className={`relative bg-black/40 backdrop-blur-lg border-2 border-rose-300/30 rounded-3xl p-8 md:p-12 transform transition-all duration-500 ${isHovered ? 'scale-105' : 'scale-100'} shadow-2xl`}>
        
        {/* Congratulations Message */}
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-yellow-400 animate-pulse" size={24} />
            <Gift className="text-pink-400 animate-bounce" size={20} />
            <h3 className="text-2xl md:text-3xl font-playfair text-rose-200 font-semibold">
              🎉 Hey My Baby  🎉
            </h3>
            <Gift className="text-pink-400 animate-bounce" size={20} />
            <Sparkles className="text-yellow-400 animate-pulse" size={24} />
          </div>
          <p className="text-rose-300 font-dancing text-xl">
            💓I Love You my Baby! 💓
          </p>
        </div>

        {/* Main Invitation */}
        <div className="text-center mb-8">
          <h4 className="text-3xl md:text-4xl font-great-vibes text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-200 to-yellow-200 mb-4 animate-pulse">
            You're Invited to a
          </h4>
          <h5 className="text-5xl md:text-6xl font-great-vibes text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-rose-300 to-pink-400 mb-6 animate-bounce-slow">
            ✨ Magical Candlelight Dinner ✨
          </h5>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <Heart className="text-red-400 animate-pulse" size={20} fill="currentColor" />
            <Star className="text-yellow-400 animate-spin-slow" size={16} fill="currentColor" />
            <p className="text-rose-200 font-playfair italic text-xl">
              A magical evening crafted just for us two 💫
            </p>
            <Star className="text-yellow-400 animate-spin-slow" size={16} fill="currentColor" />
            <Heart className="text-red-400 animate-pulse" size={20} fill="currentColor" />
          </div>
        </div>

        {/* Event Details */}
        <div className="space-y-6 mb-8">
          <div className="flex items-center justify-center gap-3 text-rose-200 hover:text-rose-100 transition-colors duration-300">
            <Calendar className="text-yellow-400" size={20} />
            <span className="font-playfair text-xl">Upcomming Weekend 📅</span>
          </div>
          
          <div className="flex items-center justify-center gap-3 text-rose-200 hover:text-rose-100 transition-colors duration-300">
            <Clock className="text-yellow-400" size={20} />
            <span className="font-playfair text-xl">6:00 PM onwards ⏰</span>
          </div>
          
          <div className="flex items-center justify-center gap-3 text-rose-200 hover:text-rose-100 transition-colors duration-300">
            <MapPin className="text-yellow-400" size={20} />
            <span className="font-playfair text-xl">Our  One Special Place 🏠💕</span>
          </div>
        </div>

        {/* Romantic Message */}
        <div className="text-center mb-8 p-8 bg-gradient-to-r from-rose-500/30 to-pink-500/30 rounded-2xl border border-rose-300/30 shadow-inner">
         <p className="text-rose-200 font-dancing text-2xl md:text-3xl leading-relaxed mb-4">
  "Kabhi socha hi nahi tha ki meri zindagi itni khoobsurat ban jaayegi 🌸<br />
  tu meri muskaan hai, meri roshni hai, aur meri sabse badi dua bhi 💕<br />
  raat ki khamoshi mein bhi teri awaaz sunayi deti hai 💫<br />
  din ke shor mein bhi sirf tera chehra nazar aata hai 💖<br />
  tu aur main… ek kahani jo hamesha chalti rahegi ✨<br />
  ek safar jo kabhi khatam nahi hoga, bas pyaar hi pyaar hoga ❤️"
</p>

          <div className="flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-yellow-400 animate-pulse" size={12} fill="currentColor" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
        </div>

        {/* RSVP Button */}
        <div className="text-center">
          <button 
            onClick={handleRSVP}
            className={`group relative px-10 py-5 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white font-playfair text-xl font-semibold rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl hover:shadow-rose-500/50 ${isClicked ? 'animate-pulse scale-110' : ''}`}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isClicked ? '💖 Yes, Forever! 💖' : '💕 Say Yes to Love 💕'}
              <Heart size={20} className="group-hover:animate-pulse" fill="currentColor" />
            </span>
            
            {/* Button glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-rose-400 rounded-full blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
          </button>
          
          <p className="text-rose-300 font-dancing text-lg mt-4 opacity-90">
            Click to make my heart skip a beat and fill it with joy! 💓✨
          </p>
          
          {isClicked && (
            <div className="mt-4 animate-fade-in-up">
              <p className="text-yellow-300 font-dancing text-xl">
                🎉 Yay! I can't wait to spend this magical evening with you! 🎉
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvitationCard;