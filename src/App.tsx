/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { motion } from 'motion/react';
import { Music, Gamepad2, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-glow font-sans crt-overlay overflow-x-hidden p-4 md:p-10">
      <div className="max-w-7xl mx-auto border-8 border-cyan-glow shadow-[12px_12px_0px_#ff00ff] bg-black relative">
        
        {/* Header Section */}
        <header className="border-b-8 border-cyan-glow p-6 flex flex-col md:flex-row justify-between items-center bg-magenta-glow/5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-cyan-glow flex items-center justify-center animate-glitch overflow-hidden">
              <Zap className="text-black fill-current" size={40} />
            </div>
            <div>
              <h1 className="text-3xl font-bold uppercase tracking-tighter glitch-text" data-text="RHYTHM_SNAKE">
                RHYTHM_SNAKE
              </h1>
              <p className="text-[10px] font-mono text-magenta-glow tracking-widest mt-1">
                SYSTEM_STATUS: [STABLE_UNSAFE]
              </p>
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 text-right font-mono text-[10px] space-y-1">
            <p className="text-cyan-glow">{'>'} LOC: ASIA_EAST1.RUN</p>
            <p className="text-magenta-glow">{'>'} BUILD: v1.0.4r2-GLITCH</p>
            <p className="animate-pulse">{'>'} UPTIME: 00:42:13:99</p>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Game Interface */}
          <section className="lg:col-span-7 p-8 flex flex-col items-center justify-center border-b-8 lg:border-b-0 lg:border-r-8 border-cyan-glow bg-black">
            <div className="w-full flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Gamepad2 className="text-magenta-glow animate-pulse" size={24} />
                <span className="text-xs font-bold uppercase tracking-widest">Neural_Sim_v8.4</span>
              </div>
              <div className="h-1 flex-1 mx-4 bg-magenta-glow/20" />
            </div>
            <SnakeGame />
          </section>

          {/* Audio Interface */}
          <aside className="lg:col-span-5 p-8 flex flex-col gap-10 bg-magenta-glow/5">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Music className="text-cyan-glow" size={24} />
                <span className="text-xs font-bold uppercase tracking-widest">Signal_Parser</span>
              </div>
              <MusicPlayer />
            </div>

            {/* Diagnostic Logs */}
            <div className="bg-black border-4 border-magenta-glow p-4 font-mono text-[10px] leading-relaxed relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1 bg-magenta-glow text-black">LOG_V</div>
              <div className="opacity-70 space-y-1">
                <p className="text-cyan-glow">[INFO] SYNC_TARGET: AUDIO_FRAME_204</p>
                <p className="text-magenta-glow">[WARN] CHROMATIC_ABERRATION_THRESHOLD_EXCEEDED</p>
                <p>[DEBUG] MEMORY_ADVISORY: 4096MB_LEAKING</p>
                <p className="text-white bg-red-600 px-1 inline-block animate-pulse">CRITICAL: SCREEN_TEARING_DETECTED</p>
                <p className="opacity-30">0x004F: HELLO_WORLD</p>
                <p className="opacity-30">0x0050: CONNECTION_TIMEOUT_REFUSED</p>
              </div>
            </div>
          </aside>
        </main>

        {/* Footer Area */}
        <footer className="border-t-8 border-cyan-glow p-4 flex justify-between items-center text-[10px] font-mono bg-black">
          <div className="flex gap-4">
            <span className="text-magenta-glow">[UN_LICENSED]</span>
            <span className="hidden md:inline">ENCRYPTION: 128-BIT_LO-FI</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:line-through transition-all">DEBUG</a>
            <a href="#" className="hover:line-through transition-all text-magenta-glow">DUMP_CORE</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
