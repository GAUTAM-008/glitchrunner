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
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 via-black to-purple-900 relative overflow-hidden p-4">
      {/* Retro scanlines */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="w-full h-full" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.1) 2px, rgba(0,255,0,0.1) 4px)',
        }} />
      </div>

      <div className="z-10 max-w-6xl w-full">
        <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 text-center mb-8 font-mono">
          SELECT AVATAR
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {(Object.entries(avatarData) as [AvatarType, typeof avatarData[AvatarType]][]).map(([avatarType, data]) => (
            <Card
              key={avatarType}
              className={`p-6 cursor-pointer transition-all duration-300 ${
                selectedAvatarType === avatarType
                  ? 'bg-cyan-900/60 border-2 border-cyan-400 shadow-lg shadow-cyan-400/50'
                  : 'bg-black/40 border-2 border-gray-600 hover:border-cyan-600'
              } backdrop-blur-sm`}
              onClick={() => handleSelectAvatar(avatarType)}
            >
              <div className="text-center space-y-4">
                {/* Avatar Icon */}
                <div className="text-6xl">{data.icon}</div>
                
                {/* Avatar Name */}
                <h3 className="text-xl font-mono text-cyan-400 font-bold">
                  {data.name}
                </h3>
                
                {/* Avatar Description */}
                <p className="text-sm text-gray-300 font-mono">
                  {data.description}
                </p>
                
                {/* Superpower */}
                <div className="bg-black/50 p-3 rounded border border-purple-500">
                  <h4 className="text-purple-400 font-mono text-sm font-bold mb-1">
                    SUPERPOWER:
                  </h4>
                  <p className="text-xs text-purple-300 font-mono">
                    {data.superpower}
                  </p>
                  <p className="text-xs text-gray-400 font-mono mt-1">
                    Cooldown: {data.cooldown}s
                  </p>
                </div>

                {/* Stats */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-green-400">Speed:</span>
                    <span className="text-white">{'★'.repeat(data.stats.speed)}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-blue-400">Jump:</span>
                    <span className="text-white">{'★'.repeat(data.stats.jump)}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-red-400">Power:</span>
                    <span className="text-white">{'★'.repeat(data.stats.power)}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-center space-x-4">
          <Button
            onClick={handleBack}
            className="bg-gray-600 hover:bg-gray-500 text-white font-mono px-8 py-3 border-2 border-gray-400"
          >
            &lt; BACK
          </Button>
          
          <Button
            onClick={handleStartGame}
            className="bg-green-600 hover:bg-green-500 text-black font-mono px-8 py-3 border-2 border-green-400 transition-all hover:shadow-lg hover:shadow-green-400/50"
          >
            START GAME &gt;
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AvatarSelection;
