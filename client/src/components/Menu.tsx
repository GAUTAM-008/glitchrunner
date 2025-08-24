import React, { useEffect, useState } from 'react';
import { useGameStore } from '../lib/stores/useGameStore';
import { Button } from './ui/button';
import { Card } from './ui/card';
import MusicPlayer from './MusicPlayer';

const Menu: React.FC = () => {
  const { setGameState } = useGameStore();
  const [glitchEffect, setGlitchEffect] = useState(false);

  useEffect(() => {
    // Random glitch effects on the menu
    const interval = setInterval(() => {
      setGlitchEffect(true);
      setTimeout(() => setGlitchEffect(false), 200);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, []);

  const handleStartGame = (mode: string) => {
    if (mode === 'tutorial' || mode === 'story' || mode === 'endless' || mode === 'speedrun') {
      setGameState('avatar-selection' as any);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-indigo-950 via-gray-900 to-purple-950 relative overflow-auto py-8">
      {/* Retro scanlines effect */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.1) 2px, rgba(0,255,0,0.1) 4px)',
        }} />
      </div>

      {/* Glitch overlay */}
      {glitchEffect && (
        <div className="absolute inset-0 bg-red-500 opacity-10 animate-pulse pointer-events-none" />
      )}

      <div className="z-10 text-center space-y-8 p-8">
        {/* Title */}
        <div className={`mb-12 ${glitchEffect ? 'animate-pulse filter blur-sm' : ''}`}>
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-4 font-mono tracking-wider">
            GLITCH
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-cyan-400 to-purple-400 font-mono tracking-wider">
            ESCAPES
          </h2>
          <p className="text-green-400 text-xl font-mono mt-4 animate-pulse">
            &gt; RETRO SURVIVAL PLATFORMER_
          </p>
        </div>

        {/* Game Modes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
          <Card className="group bg-gradient-to-br from-green-900/80 via-black/90 to-green-800/60 border-2 border-green-400 p-6 backdrop-blur-sm hover:shadow-2xl hover:shadow-green-400/30 transition-all duration-300 cursor-pointer transform hover:scale-105"
                onClick={() => handleStartGame('tutorial')}>
            <div className="text-center space-y-3">
              <div className="text-4xl">🎓</div>
              <h3 className="text-xl font-mono text-green-400 font-bold">TUTORIAL MODE</h3>
              <p className="text-green-300 text-sm font-mono opacity-80">Learn the basics of glitch survival</p>
              <div className="w-full h-1 bg-green-800 rounded">
                <div className="w-3/4 h-full bg-green-400 rounded animate-pulse"></div>
              </div>
            </div>
          </Card>

          <Card className="group bg-gradient-to-br from-purple-900/80 via-black/90 to-purple-800/60 border-2 border-purple-400 p-6 backdrop-blur-sm hover:shadow-2xl hover:shadow-purple-400/30 transition-all duration-300 cursor-pointer transform hover:scale-105"
                onClick={() => handleStartGame('story')}>
            <div className="text-center space-y-3">
              <div className="text-4xl">🌟</div>
              <h3 className="text-xl font-mono text-purple-400 font-bold">STORY MODE</h3>
              <p className="text-purple-300 text-sm font-mono opacity-80">Face the corruption across levels</p>
              <div className="w-full h-1 bg-purple-800 rounded">
                <div className="w-2/3 h-full bg-purple-400 rounded animate-pulse"></div>
              </div>
            </div>
          </Card>

          <Card className="group bg-gradient-to-br from-red-900/80 via-black/90 to-red-800/60 border-2 border-red-400 p-6 backdrop-blur-sm hover:shadow-2xl hover:shadow-red-400/30 transition-all duration-300 cursor-pointer transform hover:scale-105"
                onClick={() => handleStartGame('endless')}>
            <div className="text-center space-y-3">
              <div className="text-4xl">🔥</div>
              <h3 className="text-xl font-mono text-red-400 font-bold">ENDLESS MODE</h3>
              <p className="text-red-300 text-sm font-mono opacity-80">Survive infinite glitch waves</p>
              <div className="w-full h-1 bg-red-800 rounded">
                <div className="w-full h-full bg-red-400 rounded animate-pulse"></div>
              </div>
            </div>
          </Card>

          <Card className="group bg-gradient-to-br from-yellow-900/80 via-black/90 to-yellow-800/60 border-2 border-yellow-400 p-6 backdrop-blur-sm hover:shadow-2xl hover:shadow-yellow-400/30 transition-all duration-300 cursor-pointer transform hover:scale-105"
                onClick={() => handleStartGame('speedrun')}>
            <div className="text-center space-y-3">
              <div className="text-4xl">⚡</div>
              <h3 className="text-xl font-mono text-yellow-400 font-bold">SPEEDRUN MODE</h3>
              <p className="text-yellow-300 text-sm font-mono opacity-80">Beat levels as fast as possible</p>
              <div className="w-full h-1 bg-yellow-800 rounded">
                <div className="w-1/2 h-full bg-yellow-400 rounded animate-pulse"></div>
              </div>
            </div>
          </Card>
        </div>

        {/* Controls Info */}
        <div className="text-green-400 font-mono text-sm opacity-70 text-center mt-8">
          <p>DESKTOP: WASD/ARROWS + SPACE + SHIFT</p>
          <p>MOBILE: TOUCH CONTROLS</p>
        </div>

        {/* Music Player */}
        <div className="flex justify-center mt-8">
          <MusicPlayer />
        </div>
      </div>

      {/* Particle effects */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 opacity-60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Menu;
