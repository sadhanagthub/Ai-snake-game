import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music2, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DUMMY_TRACKS } from '../constants';
import { Track } from '../types';

export const MusicPlayer = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p || 0);
    };

    const handleEnd = () => nextTrack();

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnd);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnd);
    };
  }, []);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="bg-black border-4 border-cyan-400 shadow-[8px_8px_0px_#ff00ff] p-6 relative overflow-hidden group">
      <audio ref={audioRef} src={currentTrack.audioUrl} />
      
      <div className="flex flex-col gap-6 relative z-10">
        <div className="flex gap-6 items-center">
          <motion.div 
            key={currentTrack.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-32 h-32 border-4 border-magenta-glow shadow-[4px_4px_0px_#00ffff] shrink-0 relative overflow-hidden grayscale contrast-150"
          >
            <img 
              src={currentTrack.coverUrl} 
              alt={currentTrack.title} 
              className="w-full h-full object-cover mix-blend-screen opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-magenta-glow/20 to-cyan-glow/20 pointer-events-none" />
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <motion.h3 
              key={`title-${currentTrack.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-text={currentTrack.title}
              className="text-xl font-bold text-white truncate glitch-text mb-1"
            >
              {currentTrack.title}
            </motion.h3>
            <motion.p 
              key={`artist-${currentTrack.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-magenta-glow text-xs uppercase tracking-tighter"
            >
              SIGNAL_SOURCE: {currentTrack.artist}
            </motion.p>
            
            <div className="mt-4 border-2 border-cyan-400 py-1 px-1 bg-black">
              <div className="h-4 bg-slate-900 relative">
                <motion.div 
                  className="h-full bg-cyan- glow shadow-[0_0_10px_#00ffff]"
                  style={{ 
                    width: `${progress}%`,
                    backgroundColor: '#00ffff',
                    boxShadow: '0 0 8px #00ffff'
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-10">
          <button 
            onClick={prevTrack}
            className="text-cyan-400 hover:text-white transition-colors"
          >
            <SkipBack size={32} />
          </button>
          
          <motion.button
            whileHover={{ scale: 1.1, skewX: -12 }}
            whileTap={{ scale: 0.9, skewX: 12 }}
            onClick={togglePlay}
            className="w-20 h-10 border-4 border-magenta-glow bg-black flex items-center justify-center text-magenta-glow shadow-[4px_4px_0px_#00ffff]"
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} />}
          </motion.button>
          
          <button 
            onClick={nextTrack}
            className="text-cyan-400 hover:text-white transition-colors"
          >
            <SkipForward size={32} />
          </button>
        </div>
      </div>
    </div>
  );
};
