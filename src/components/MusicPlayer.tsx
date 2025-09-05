// import React, { useEffect, useRef, useState } from 'react';
// import { Music, VolumeX, Volume2, Play, Pause } from 'lucide-react';

// const MusicPlayer: React.FC = () => {
//   const audioRef = useRef<HTMLAudioElement>(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isMuted, setIsMuted] = useState(false);
//   const [hasInteracted, setHasInteracted] = useState(false);

//   // Create audio context for better browser compatibility
//   useEffect(() => {
//     const audio = audioRef.current;
//     if (!audio) return;

//     // Set up audio properties
//     audio.volume = 0.3; // Set a comfortable volume
//     audio.loop = true;

//     const handleCanPlay = () => {
//       console.log('Audio can play');
//     };

//     const handlePlay = () => {
//       setIsPlaying(true);
//     };

//     const handlePause = () => {
//       setIsPlaying(false);
//     };

//     const handleError = (e: any) => {
//       console.log('Audio error:', e);
//     };

//     audio.addEventListener('canplay', handleCanPlay);
//     audio.addEventListener('play', handlePlay);
//     audio.addEventListener('pause', handlePause);
//     audio.addEventListener('error', handleError);

//     return () => {
//       audio.removeEventListener('canplay', handleCanPlay);
//       audio.removeEventListener('play', handlePlay);
//       audio.removeEventListener('pause', handlePause);
//       audio.removeEventListener('error', handleError);
//     };
//   }, []);

//   // Handle user interaction for autoplay
//   useEffect(() => {
//     const enableAudio = async () => {
//       if (!hasInteracted) {
//         setHasInteracted(true);
//         const audio = audioRef.current;
//         if (audio) {
//           try {
//             await audio.play();
//             setIsPlaying(true);
//           } catch (error) {
//             console.log('Autoplay failed, user interaction required');
//           }
//         }
//       }
//     };

//     // Try to play after a short delay
//     const timer = setTimeout(() => {
//       enableAudio();
//     }, 2000);

//     // Listen for any user interaction
//     const handleInteraction = () => {
//       enableAudio();
//       document.removeEventListener('click', handleInteraction);
//       document.removeEventListener('keydown', handleInteraction);
//       document.removeEventListener('touchstart', handleInteraction);
//     };

//     document.addEventListener('click', handleInteraction);
//     document.addEventListener('keydown', handleInteraction);
//     document.addEventListener('touchstart', handleInteraction);

//     return () => {
//       clearTimeout(timer);
//       document.removeEventListener('click', handleInteraction);
//       document.removeEventListener('keydown', handleInteraction);
//       document.removeEventListener('touchstart', handleInteraction);
//     };
//   }, [hasInteracted]);

//   const togglePlay = async () => {
//     const audio = audioRef.current;
//     if (!audio) return;

//     try {
//       if (isPlaying) {
//         audio.pause();
//       } else {
//         await audio.play();
//       }
//     } catch (error) {
//       console.log('Play/pause error:', error);
//     }
//   };

//   const toggleMute = () => {
//     const audio = audioRef.current;
//     if (audio) {
//       audio.muted = !audio.muted;
//       setIsMuted(!isMuted);
//     }
//   };

//   return (
//     <div className="fixed top-4 right-4 z-50">
//       <audio
//         ref={audioRef}
//         preload="auto"
//         className="hidden"
//       >
//         {/* Using a data URL for a simple romantic tone - this will work reliably */}
//         <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT" type="audio/wav" />
//         {/* Fallback to a working romantic music URL */}
//         <source src="/public/a1.mp3" type="audio/mpeg" />
//         {/* Another fallback */}
//         <source src="/public/a1.mp3" type="audio/mpeg" />
//       </audio>
      
//       <div className="flex gap-2">
//         <button
//           onClick={togglePlay}
//           className="bg-gradient-to-r from-rose-500/30 to-pink-500/30 backdrop-blur-sm border border-rose-300/50 rounded-full p-3 hover:from-rose-500/50 hover:to-pink-500/50 transition-all duration-300 hover:scale-110 shadow-lg"
//           title={isPlaying ? "Pause Music" : "Play Music"}
//         >
//           {isPlaying ? (
//             <Pause className="text-rose-200 animate-pulse" size={20} />
//           ) : (
//             <Play className="text-rose-200" size={20} />
//           )}
//         </button>
        
//         <button
//           onClick={toggleMute}
//           className="bg-gradient-to-r from-rose-500/30 to-pink-500/30 backdrop-blur-sm border border-rose-300/50 rounded-full p-3 hover:from-rose-500/50 hover:to-pink-500/50 transition-all duration-300 hover:scale-110 shadow-lg"
//           title={isMuted ? "Unmute" : "Mute"}
//         >
//           {isMuted ? (
//             <VolumeX className="text-rose-200" size={20} />
//           ) : (
//             <Volume2 className="text-rose-200" size={20} />
//           )}
//         </button>
//       </div>
      
//       {/* Enhanced Music indicator */}
//       {isPlaying && (
//         <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
//           <div className="flex gap-1">
//             {[...Array(5)].map((_, i) => (
//               <div
//                 key={i}
//                 className="w-1 bg-gradient-to-t from-rose-400 to-pink-300 rounded-full animate-bounce"
//                 style={{
//                   height: `${6 + Math.random() * 10}px`,
//                   animationDelay: `${i * 0.1}s`,
//                   animationDuration: `${0.5 + Math.random() * 0.5}s`
//                 }}
//               />
//             ))}
//           </div>
//         </div>
//       )}
      
//       {/* Notification for first-time users */}
//       {!hasInteracted && (
//         <div className="absolute top-16 right-0 bg-rose-500/90 text-white text-xs px-3 py-2 rounded-lg animate-pulse">
//           Click anywhere to start music 🎵
//         </div>
//       )}
//     </div>
//   );
// };

// export default MusicPlayer;



































// import React, { useEffect, useRef, useState } from "react";
// import { VolumeX, Volume2, Play, Pause } from "lucide-react";

// const MusicPlayer: React.FC = () => {
//   const audioRef = useRef<HTMLAudioElement>(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isMuted, setIsMuted] = useState(false);
//   const [hasInteracted, setHasInteracted] = useState(false);

//   useEffect(() => {
//     const audio = audioRef.current;
//     if (!audio) return;

//     audio.volume = 0.3;
//     audio.loop = true;

//     const handlePlay = () => setIsPlaying(true);
//     const handlePause = () => setIsPlaying(false);

//     audio.addEventListener("play", handlePlay);
//     audio.addEventListener("pause", handlePause);

//     return () => {
//       audio.removeEventListener("play", handlePlay);
//       audio.removeEventListener("pause", handlePause);
//     };
//   }, []);

//   useEffect(() => {
//     const enableAudio = async () => {
//       if (!hasInteracted) {
//         setHasInteracted(true);
//         const audio = audioRef.current;
//         if (audio) {
//           try {
//             await audio.play();
//             setIsPlaying(true);
//           } catch {
//             console.log("Autoplay blocked, waiting for user interaction");
//           }
//         }
//       }
//     };

//     const timer = setTimeout(() => enableAudio(), 2000);

//     const handleInteraction = () => {
//       enableAudio();
//       document.removeEventListener("click", handleInteraction);
//       document.removeEventListener("keydown", handleInteraction);
//       document.removeEventListener("touchstart", handleInteraction);
//     };

//     document.addEventListener("click", handleInteraction);
//     document.addEventListener("keydown", handleInteraction);
//     document.addEventListener("touchstart", handleInteraction);

//     return () => {
//       clearTimeout(timer);
//       document.removeEventListener("click", handleInteraction);
//       document.removeEventListener("keydown", handleInteraction);
//       document.removeEventListener("touchstart", handleInteraction);
//     };
//   }, [hasInteracted]);

//   const togglePlay = async () => {
//     const audio = audioRef.current;
//     if (!audio) return;
//     if (isPlaying) {
//       audio.pause();
//     } else {
//       try {
//         await audio.play();
//       } catch (error) {
//         console.log("Play/pause error:", error);
//       }
//     }
//   };

//   const toggleMute = () => {
//     const audio = audioRef.current;
//     if (audio) {
//       audio.muted = !audio.muted;
//       setIsMuted(audio.muted);
//     }
//   };

//   return (
//     <div className="fixed top-4 right-4 z-50">
//       <audio ref={audioRef} preload="auto" className="hidden">
//         {/* Inline fallback sound */}
//         <source
//           src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT"
//           type="audio/wav"
//         />
//         {/* Use proper root reference, not /public/ */}
//         <source src="/a1.mp3" type="audio/mpeg" />
//       </audio>

//       <div className="flex gap-2">
//         <button
//           onClick={togglePlay}
//           className="bg-gradient-to-r from-rose-500/30 to-pink-500/30 backdrop-blur-sm border border-rose-300/50 rounded-full p-3 hover:scale-110 transition-all duration-300 shadow-lg"
//           title={isPlaying ? "Pause Music" : "Play Music"}
//         >
//           {isPlaying ? (
//             <Pause className="text-rose-200 animate-pulse" size={20} />
//           ) : (
//             <Play className="text-rose-200" size={20} />
//           )}
//         </button>

//         <button
//           onClick={toggleMute}
//           className="bg-gradient-to-r from-rose-500/30 to-pink-500/30 backdrop-blur-sm border border-rose-300/50 rounded-full p-3 hover:scale-110 transition-all duration-300 shadow-lg"
//           title={isMuted ? "Unmute" : "Mute"}
//         >
//           {isMuted ? (
//             <VolumeX className="text-rose-200" size={20} />
//           ) : (
//             <Volume2 className="text-rose-200" size={20} />
//           )}
//         </button>
//       </div>

//       {isPlaying && (
//         <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
//           <div className="flex gap-1">
//             {[...Array(5)].map((_, i) => (
//               <div
//                 key={i}
//                 className="w-1 bg-gradient-to-t from-rose-400 to-pink-300 rounded-full animate-bounce"
//                 style={{
//                   height: `${6 + Math.random() * 10}px`,
//                   animationDelay: `${i * 0.1}s`,
//                   animationDuration: `${0.5 + Math.random() * 0.5}s`,
//                 }}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//       {!hasInteracted && (
//         <div className="absolute top-16 right-0 bg-rose-500/90 text-white text-xs px-3 py-2 rounded-lg animate-pulse">
//           Click anywhere to start music 🎵
//         </div>
//       )}
//     </div>
//   );
// };

// export default MusicPlayer;



















import React, { useEffect, useRef } from "react";

const MusicPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 1.0; // max volume
    audio.loop = true;  // repeat continuously

    const tryPlay = async () => {
      try {
        await audio.play();
      } catch (err) {
        console.log("Autoplay blocked, waiting for user interaction...");
        const unlock = async () => {
          await audio.play();
          document.removeEventListener("click", unlock);
          document.removeEventListener("keydown", unlock);
          document.removeEventListener("touchstart", unlock);
        };
        document.addEventListener("click", unlock);
        document.addEventListener("keydown", unlock);
        document.addEventListener("touchstart", unlock);
      }
    };

    tryPlay();
  }, []);

  return (
    <div className="hidden">
      <audio ref={audioRef} preload="auto">
        {/* Place your song in public/a1.mp3 */}
        <source src="/a1.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default MusicPlayer;
