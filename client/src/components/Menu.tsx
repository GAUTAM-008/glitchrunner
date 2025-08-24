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
      setGameState('avatar-selection');
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-purple-900 via-black to-blue-900 relative overflow-hidden">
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
        <Card className="bg-black/60 border-2 border-cyan-400 p-8 backdrop-blur-sm">
          <div className="space-y-4">
            <h3 className="text-2xl font-mono text-cyan-400 mb-6">SELECT GAME MODE</h3>
            
            <Button
              onClick={() => handleStartGame('tutorial')}
              className="w-full bg-green-600 hover:bg-green-500 text-black font-mono text-lg py-6 border-2 border-green-400 transition-all hover:shadow-lg hover:shadow-green-400/50"
            >
              &gt; TUTORIAL MODE
            </Button>
            
            <Button
              onClick={() => handleStartGame('story')}
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-mono text-lg py-6 border-2 border-purple-400 transition-all hover:shadow-lg hover:shadow-purple-400/50"
            >
              &gt; STORY MODE
            </Button>
            
            <Button
              onClick={() => handleStartGame('endless')}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-mono text-lg py-6 border-2 border-red-400 transition-all hover:shadow-lg hover:shadow-red-400/50"
            >
              &gt; ENDLESS MODE
            </Button>
            
            <Button
              onClick={() => handleStartGame('speedrun')}
              className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-mono text-lg py-6 border-2 border-yellow-400 transition-all hover:shadow-lg hover:shadow-yellow-400/50"
            >
              &gt; SPEEDRUN MODE
            </Button>
          </div>
        </Card>

        {/* Music Player */}
        <MusicPlayer />

        {/* Controls Info */}
        <div className="text-green-400 font-mono text-sm opacity-70">
          <p>DESKTOP: WASD/ARROWS + SPACE + SHIFT</p>
          <p>MOBILE: TOUCH CONTROLS</p>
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
