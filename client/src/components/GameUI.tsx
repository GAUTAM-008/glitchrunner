import React from 'react';
import { useGameStore } from '../lib/stores/useGameStore';
import { useAvatarStore } from '../lib/stores/useAvatarStore';
import { avatarData } from '../game/Avatar';
import { Button } from './ui/button';
import { Card } from './ui/card';

const GameUI: React.FC = () => {
  const { gameState, setGameState, score, lives, timeElapsed } = useGameStore();
  const { selectedAvatar, superpowerCooldown } = useAvatarStore();

  const handlePause = () => {
    setGameState('menu');
  };

  const avatar = selectedAvatar ? avatarData[selectedAvatar] : null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-10 game-ui">
      {/* Top HUD */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-auto">
        {/* Left side - Avatar info */}
        {avatar && (
          <Card className="bg-gradient-to-br from-cyan-900/80 via-black/90 to-cyan-800/60 border-2 border-cyan-400 p-4 backdrop-blur-sm shadow-xl shadow-cyan-400/20">
            <div className="flex items-center space-x-3">
              <div className="text-2xl animate-pulse" style={{ filter: 'drop-shadow(0 0 10px currentColor)' }}>{avatar.icon}</div>
              <div>
                <h3 className="text-cyan-300 text-sm font-bold" style={{fontFamily: 'Orbitron, monospace'}}>
                  {avatar.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-purple-400" style={{fontFamily: 'Space Mono, monospace'}}>PWR:</span>
                  <div className="w-16 h-2 bg-gray-700 rounded border border-purple-500">
                    <div
                      className="h-full bg-gradient-to-r from-purple-400 to-purple-300 rounded transition-all duration-300 shadow-sm shadow-purple-400"
                      style={{
                        width: `${Math.max(0, 100 - (superpowerCooldown / avatar.cooldown) * 100)}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Right side - Game stats */}
        <Card className="bg-gradient-to-br from-green-900/80 via-black/90 to-green-800/60 border-2 border-green-400 p-4 backdrop-blur-sm shadow-xl shadow-green-400/20">
          <div className="space-y-1 text-right">
            <div className="text-green-400 text-sm font-bold" style={{fontFamily: 'Space Mono, monospace'}}>
              SCORE: <span className="text-cyan-300 animate-pulse">{score.toString().padStart(6, '0')}</span>
            </div>
            <div className="text-red-400 text-sm font-bold" style={{fontFamily: 'Space Mono, monospace'}}>
              LIVES: <span className="text-red-300" style={{ filter: 'drop-shadow(0 0 5px currentColor)' }}>{'♥'.repeat(lives)}</span>
            </div>
            <div className="text-yellow-400 text-sm font-bold" style={{fontFamily: 'Space Mono, monospace'}}>
              TIME: <span className="text-yellow-300">{formatTime(timeElapsed)}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Pause button */}
      <div className="absolute top-4 right-1/2 transform translate-x-1/2 pointer-events-auto">
        <Button
          onClick={handlePause}
          className="bg-red-600/80 hover:bg-red-500/80 border-2 border-red-400 text-white font-mono px-4 py-2"
        >
          PAUSE
        </Button>
      </div>

      {/* Game mode indicator */}
      <div className="absolute bottom-4 left-4 pointer-events-none">
        <Card className="bg-black/60 border border-gray-500 p-2 backdrop-blur-sm">
          <span className="text-gray-400 font-mono text-xs uppercase">
            {gameState} Mode
          </span>
        </Card>
      </div>

      {/* Instructions */}
      {gameState === 'tutorial' && (
        <div className="absolute bottom-4 right-4 pointer-events-none">
          <Card className="bg-black/80 border-2 border-yellow-400 p-4 backdrop-blur-sm max-w-xs">
            <div className="space-y-2 text-yellow-400 font-mono text-xs">
              <p>• Use WASD/Arrows to move</p>
              <p>• SPACE to jump (double jump available)</p>
              <p>• SHIFT to dash</p>
              <p>• CTRL/E for superpower</p>
              <p>• Reach the portal to win!</p>
              <p>• Watch out for glitches!</p>
            </div>
          </Card>
        </div>
      )}

      {/* Retro scanlines overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.3) 2px, rgba(0,255,0,0.3) 4px)',
        }} />
      </div>
    </div>
  );
};

export default GameUI;
