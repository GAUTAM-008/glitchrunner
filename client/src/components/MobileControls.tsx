import React from 'react';
import { useGameStore } from '../lib/stores/useGameStore';
import { Button } from './ui/button';

const MobileControls: React.FC = () => {
  const { mobileControls, setMobileControls } = useGameStore();

  const handleTouchStart = (control: string) => {
    setMobileControls({ ...mobileControls, [control]: true });
  };

  const handleTouchEnd = (control: string) => {
    setMobileControls({ ...mobileControls, [control]: false });
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-20 mobile-controls">
      {/* Left side controls */}
      <div className="absolute bottom-8 left-8 pointer-events-auto">
        <div className="flex space-x-4">
          {/* Left button */}
          <Button
            onTouchStart={() => handleTouchStart('left')}
            onTouchEnd={() => handleTouchEnd('left')}
            onMouseDown={() => handleTouchStart('left')}
            onMouseUp={() => handleTouchEnd('left')}
            className="w-16 h-16 bg-gradient-to-br from-blue-700/90 to-blue-900/90 hover:from-blue-600/90 hover:to-blue-800/90 border-2 border-blue-400 rounded-full text-white font-bold text-xl shadow-2xl shadow-blue-400/30 backdrop-blur-sm"
            style={{ filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.5))' }}
          >
            ←
          </Button>
          
          {/* Right button */}
          <Button
            onTouchStart={() => handleTouchStart('right')}
            onTouchEnd={() => handleTouchEnd('right')}
            onMouseDown={() => handleTouchStart('right')}
            onMouseUp={() => handleTouchEnd('right')}
            className="w-16 h-16 bg-gradient-to-br from-blue-700/90 to-blue-900/90 hover:from-blue-600/90 hover:to-blue-800/90 border-2 border-blue-400 rounded-full text-white font-bold text-xl shadow-2xl shadow-blue-400/30 backdrop-blur-sm"
            style={{ filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.5))' }}
          >
            →
          </Button>
        </div>
      </div>

      {/* Right side controls */}
      <div className="absolute bottom-8 right-8 pointer-events-auto">
        <div className="flex flex-col space-y-4">
          {/* Jump button */}
          <Button
            onTouchStart={() => handleTouchStart('jump')}
            onTouchEnd={() => handleTouchEnd('jump')}
            onMouseDown={() => handleTouchStart('jump')}
            onMouseUp={() => handleTouchEnd('jump')}
            className="w-16 h-16 bg-gradient-to-br from-green-700/90 to-green-900/90 hover:from-green-600/90 hover:to-green-800/90 border-2 border-green-400 rounded-full text-white font-bold text-xs shadow-2xl shadow-green-400/30 backdrop-blur-sm"
            style={{ filter: 'drop-shadow(0 0 10px rgba(34, 197, 94, 0.5))' }}
          >
            JUMP
          </Button>
          
          <div className="flex space-x-2">
            {/* Dash button */}
            <Button
              onTouchStart={() => handleTouchStart('dash')}
              onTouchEnd={() => handleTouchEnd('dash')}
              onMouseDown={() => handleTouchStart('dash')}
              onMouseUp={() => handleTouchEnd('dash')}
              className="w-14 h-14 bg-gradient-to-br from-yellow-700/90 to-yellow-900/90 hover:from-yellow-600/90 hover:to-yellow-800/90 border-2 border-yellow-400 rounded-full text-white font-bold text-xs shadow-2xl shadow-yellow-400/30 backdrop-blur-sm"
              style={{ filter: 'drop-shadow(0 0 10px rgba(234, 179, 8, 0.5))' }}
            >
              DASH
            </Button>
            
            {/* Superpower button */}
            <Button
              onTouchStart={() => handleTouchStart('superpower')}
              onTouchEnd={() => handleTouchEnd('superpower')}
              onMouseDown={() => handleTouchStart('superpower')}
              onMouseUp={() => handleTouchEnd('superpower')}
              className="w-14 h-14 bg-gradient-to-br from-purple-700/90 to-purple-900/90 hover:from-purple-600/90 hover:to-purple-800/90 border-2 border-purple-400 rounded-full text-white font-bold text-xs shadow-2xl shadow-purple-400/30 backdrop-blur-sm animate-pulse"
              style={{ filter: 'drop-shadow(0 0 10px rgba(147, 51, 234, 0.5))' }}
            >
              PWR
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileControls;
