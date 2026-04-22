import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  return (
    <div className="bg-black text-white font-terminal w-full min-h-screen overflow-hidden p-6 flex flex-col gap-4 relative selection:bg-sys-magenta selection:text-black">
      
      {/* Visual Static / Scanlines */}
      <div className="static-noise"></div>
      <div className="scanlines"></div>

      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center px-4 py-4 border-2 border-sys-cyan bg-black shadow-[4px_4px_0_theme(colors.sys-magenta)] gap-4 shrink-0 tear-box relative z-10 w-full max-w-5xl mx-auto mt-2">
        <div className="flex flex-col">
          <div className="text-sys-magenta text-xs mb-1">&gt;&gt; SYSTEM_CORE_v9.0.1_INITIALIZED</div>
          <h1 className="text-3xl md:text-5xl font-pixel text-sys-cyan uppercase glitch-text" data-text="CYBER_SNAKE">
            CYBER_SNAKE
          </h1>
        </div>
        <div className="flex gap-4 text-sm md:text-lg font-terminal uppercase text-white flex-col sm:flex-row md:flex-col md:text-right md:items-end">
          <div><span className="text-sys-magenta">CORE:</span> ONLINE</div>
          <div><span className="text-sys-cyan">DATA_CORRUPTION:</span> {(Math.random() * 20).toFixed(2)}%</div>
          <div className="glitch-text text-sys-magenta" data-text="SYS_ERR_90X">SYS_ERR_90X</div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-5xl mx-auto flex flex-col lg:flex-row gap-6 min-h-[500px] relative z-10 p-2 lg:p-0">
        
        {/* Left/Center - Game Interface */}
        <section className="flex-1 border-2 border-sys-magenta bg-black relative flex flex-col p-6 shadow-[-6px_6px_0_theme(colors.sys-cyan)] tear-box" style={{ animationDelay: '0.5s' }}>
          <div className="absolute top-0 left-0 bg-sys-magenta text-black px-2 py-1 text-xs md:text-sm font-pixel select-none">EXECUTE://SNAKE.EXE</div>
          
          <div className="flex-1 w-full flex items-center justify-center pt-8">
            <SnakeGame onScoreUpdate={setScore} isPlayingMusic={isPlayingMusic} />
          </div>
        </section>

        {/* Right - Terminal Output & Audio */}
        <section className="w-full lg:w-[400px] flex flex-col gap-6">
          <div className="border-2 border-sys-cyan p-6 bg-[linear-gradient(to_bottom,theme(colors.sys-cyan/5),black_10%)] shadow-[6px_6px_0_theme(colors.sys-magenta)] relative min-h-[150px] shrink-0 tear-box">
             <div className="absolute top-0 right-0 bg-sys-cyan text-black px-2 py-1 text-xs md:text-sm font-pixel select-none">SYS_CACHE</div>
             <p className="text-sm md:text-xl uppercase text-sys-cyan mb-2 border-b border-sys-cyan border-dashed pb-1 tracking-widest mt-4">Data_Extracted</p>
             <p className="text-5xl md:text-6xl font-pixel text-white glitch-text mt-4" data-text={score.toString().padStart(4, '0')}>
               {score.toString().padStart(4, '0')}
             </p>
             <p className="text-xs text-sys-magenta mt-6 animate-pulse">&gt; ALL_YOUR_BASE_ARE_BELONG_TO_US</p>
          </div>

          <div className="flex-1 border-2 border-sys-magenta p-6 bg-[linear-gradient(to_bottom,theme(colors.sys-magenta/5),black_10%)] relative tear-box shadow-[-6px_6px_0_theme(colors.sys-cyan)] flex flex-col" style={{ animationDelay: '1.2s' }}>
             <div className="absolute top-0 left-0 bg-sys-magenta text-black px-2 py-1 text-xs md:text-sm font-pixel select-none">AUDIO_INTERFACE</div>
             <div className="mt-8 size-full flex">
               <MusicPlayer onPlayingChange={setIsPlayingMusic} />
             </div>
          </div>
        </section>
        
      </main>
      
      {/* Footer Bar */}
      <footer className="text-[10px] md:text-sm flex flex-col md:flex-row justify-between px-4 pb-2 text-white/50 font-terminal mt-auto shrink-0 relative z-10 uppercase tracking-widest text-center md:text-left">
        <p>CAUTION: MINDSNAP RISK DETECTED</p>
        <p className="hidden md:block">HARDWARE_ACCELERATION: OVERRIDDEN // FRAME_RATE: UNSTABLE</p>
      </footer>

    </div>
  );
}
