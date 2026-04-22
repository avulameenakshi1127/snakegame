import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc3 } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Drift (AI Generated)',
    artist: 'CyberSyn AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12'
  },
  {
    id: 2,
    title: 'Synthetic Dreams',
    artist: 'Neural Network 9',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05'
  },
  {
    id: 3,
    title: 'Digital Horizon',
    artist: 'GPT-Music-Bot',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44'
  }
];

interface MusicPlayerProps {
  onPlayingChange: (isPlaying: boolean) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ onPlayingChange }) => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(console.error);
      } else {
        audioRef.current.pause();
      }
      onPlayingChange(isPlaying);
    }
  }, [isPlaying, currentTrackIndex, onPlayingChange]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };
  
  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full text-sys-cyan font-terminal flex flex-col gap-4 self-center max-w-[400px]">
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      {/* Current Track Info */}
      <div className="border border-dashed border-sys-cyan p-4 relative bg-black/50">
        <div className="absolute -top-3 left-2 bg-black px-1 text-sys-magenta text-xs tracking-widest uppercase">
          &gt;&gt; CURRENT_PROCESS
        </div>
        <div className="overflow-hidden space-y-2 mt-2">
          <p className="text-xl md:text-2xl font-pixel uppercase truncate glitch-text text-white" data-text={currentTrack.title.replace(' (AI Generated)', '')}>
            {currentTrack.title.replace(' (AI Generated)', '')}
          </p>
          <div className="flex justify-between items-end border-b border-white/20 pb-1">
             <p className="text-sm tracking-widest text-sys-magenta/80">SRC: {currentTrack.artist}</p>
             <div className={`text-sys-cyan ${isPlaying ? 'animate-pulse' : 'opacity-30'}`}>
                <Disc3 size={16} />
             </div>
          </div>
        </div>
      </div>

      {/* Main Controls & Progress */}
      <div className="flex flex-col gap-4 w-full">

        <div className="flex items-center gap-2 text-sm mt-2">
          <span className="w-10 text-right shrink-0">
            {audioRef.current ? 
              `${Math.floor(audioRef.current.currentTime / 60)}:${Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0')}` 
              : '0:00'}
          </span>
          
          <div className="flex-grow h-6 border-2 border-sys-magenta relative bg-black/40 overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-sys-magenta transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            >
              {/* Scanline pattern over the progress bar */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:4px_100%]"></div>
            </div>
          </div>
          
          <span className="w-12 shrink-0 text-sys-magenta">{currentTrack.duration}</span>
        </div>

        <div className="flex justify-between items-center mt-2 group">
           <button 
             onClick={() => setIsMuted(!isMuted)}
             className="px-2 py-1 border-2 border-sys-cyan text-sys-cyan hover:bg-sys-cyan hover:text-black transition-colors"
             title="MUTE_TOGGLE"
           >
             {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
           </button>

           <div className="flex gap-4">
             <button 
               onClick={handlePrev}
               className="px-3 py-1 border-2 border-sys-magenta text-sys-magenta hover:bg-sys-magenta hover:text-black hover:shadow-[0_0_15px_theme(colors.sys-magenta)] transition-all uppercase font-pixel text-xs active:scale-90"
             >
               {'<<'}
             </button>
             
             <button 
               onClick={togglePlay}
               className="px-6 py-2 border-2 border-sys-cyan text-sys-cyan hover:bg-sys-cyan hover:text-black hover:shadow-[0_0_15px_theme(colors.sys-cyan)] transition-all font-pixel text-xs drop-shadow-[0_0_8px_theme(colors.sys-cyan/30)] active:scale-90"
             >
               {isPlaying ? 'HALT' : 'EXEC'}
             </button>
             
             <button 
               onClick={handleNext}
               className="px-3 py-1 border-2 border-sys-magenta text-sys-magenta hover:bg-sys-magenta hover:text-black hover:shadow-[0_0_15px_theme(colors.sys-magenta)] transition-all uppercase font-pixel text-xs active:scale-90"
             >
               {'>>'}
             </button>
           </div>
        </div>

      </div>
    </div>
  );
};
