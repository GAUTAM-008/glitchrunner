import React, { useState } from 'react';
import { useGameStore } from '../lib/stores/useGameStore';
import { useAvatarStore } from '../lib/stores/useAvatarStore';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { AvatarType, avatarData } from '../game/Avatar';

const AvatarSelection: React.FC = () => {
  const { setGameState, gameMode } = useGameStore();
  const { setSelectedAvatar } = useAvatarStore();
  const [selectedAvatarType, setSelectedAvatarType] = useState<AvatarType>('bit-blazer');

  const handleSelectAvatar = (avatarType: AvatarType) => {
    setSelectedAvatarType(avatarType);
  };

  const handleStartGame = () => {
    setSelectedAvatar(selectedAvatarType);
    setGameState((gameMode || 'tutorial') as any);
  };

  const handleBack = () => {
    setGameState('menu');
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-start bg-gradient-to-b from-black via-gray-950 to-black relative overflow-auto p-4 py-4">
      {/* Retro scanlines */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.1) 2px, rgba(0,255,0,0.1) 4px)',
        }} />
      </div>

      <div className="z-10 max-w-6xl w-full">
        <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 text-center mb-6" style={{fontFamily: 'Orbitron, monospace'}}>
          SELECT AVATAR
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 max-w-7xl">
          {(Object.entries(avatarData) as [AvatarType, typeof avatarData[AvatarType]][]).map(([avatarType, data]) => (
            <Card
              key={avatarType}
              className={`group p-6 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                selectedAvatarType === avatarType
                  ? 'bg-gradient-to-br from-cyan-900/80 via-black/90 to-cyan-800/60 border-2 border-cyan-400 shadow-2xl shadow-cyan-400/50 scale-105'
                  : 'bg-gradient-to-br from-gray-900/80 via-black/90 to-gray-800/60 border-2 border-gray-600 hover:border-cyan-600 hover:shadow-xl hover:shadow-cyan-400/20'
              } backdrop-blur-sm`}
              onClick={() => handleSelectAvatar(avatarType)}
            >
              <div className="text-center space-y-4">
                {/* Avatar Icon with glow */}
                <div className={`text-6xl ${selectedAvatarType === avatarType ? 'animate-pulse' : ''}`} style={{ filter: selectedAvatarType === avatarType ? 'drop-shadow(0 0 20px currentColor)' : '' }}>
                  {data.icon}
                </div>
                
                {/* Avatar Name */}
                <h3 className={`text-xl font-bold ${selectedAvatarType === avatarType ? 'text-cyan-300' : 'text-cyan-400'}`} style={{fontFamily: 'Orbitron, monospace'}}>
                  {data.name}
                </h3>
                
                {/* Avatar Description */}
                <p className="text-sm text-gray-300" style={{fontFamily: 'Space Mono, monospace'}}>
                  {data.description}
                </p>
                
                {/* Superpower */}
                <div className={`p-3 rounded border transition-colors ${
                  selectedAvatarType === avatarType 
                    ? 'bg-purple-900/60 border-purple-400' 
                    : 'bg-black/60 border-purple-500'
                }`}>
                  <h4 className="text-purple-400 text-sm font-bold mb-1" style={{fontFamily: 'Space Mono, monospace'}}>
                    SUPERPOWER:
                  </h4>
                  <p className="text-xs text-purple-300 font-mono">
                    {data.superpower}
                  </p>
                  <p className="text-xs text-gray-400 font-mono mt-1">
                    Cooldown: {data.cooldown}s
                  </p>
                </div>

                {/* Stats with neon bars */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-green-400">Speed:</span>
                    <div className="flex space-x-1">
                      {Array.from({length: 5}).map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded ${i < data.stats.speed ? 'bg-green-400 shadow-sm shadow-green-400' : 'bg-gray-600'}`} />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-blue-400">Jump:</span>
                    <div className="flex space-x-1">
                      {Array.from({length: 5}).map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded ${i < data.stats.jump ? 'bg-blue-400 shadow-sm shadow-blue-400' : 'bg-gray-600'}`} />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-red-400">Power:</span>
                    <div className="flex space-x-1">
                      {Array.from({length: 5}).map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded ${i < data.stats.power ? 'bg-red-400 shadow-sm shadow-red-400' : 'bg-gray-600'}`} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Selection indicator */}
                {selectedAvatarType === avatarType && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-black text-xs font-bold">✓</span>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-center space-x-6 pb-8">
          <Button
            onClick={handleBack}
            className="bg-gradient-to-br from-red-700 to-red-900 hover:from-red-600 hover:to-red-800 text-white px-8 py-3 border-2 border-red-400 transition-all hover:shadow-lg hover:shadow-red-400/50 transform hover:scale-105 font-bold"
            style={{fontFamily: 'Space Mono, monospace'}}
          >
            ← BACK TO MENU
          </Button>
          
          <Button
            onClick={handleStartGame}
            className="bg-gradient-to-br from-green-700 to-green-900 hover:from-green-600 hover:to-green-800 text-white px-8 py-3 border-2 border-green-400 transition-all hover:shadow-xl hover:shadow-green-400/50 transform hover:scale-105 animate-pulse font-bold"
            style={{fontFamily: 'Space Mono, monospace'}}
          >
            START GAME →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AvatarSelection;
