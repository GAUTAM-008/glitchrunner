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
    <div className="absolute inset-0 pointer-events-none z-20">
      {/* Left side controls */}
      <div className="absolute bottom-8 left-8 pointer-events-auto">
        <div className="flex space-x-4">
          {/* Left button */}
          <Button
            onTouchStart={() => handleTouchStart('left')}
            onTouchEnd={() => handleTouchEnd('left')}
            onMouseDown={() => handleTouchStart('left')}
            onMouseUp={() => handleTouchEnd('left')}
            className="w-16 h-16 bg-blue-600/80 hover:bg-blue-500/80 border-2 border-blue-400 rounded-full text-white font-bold text-xl"
          >
            ←
          </Button>
          
          {/* Right button */}
          <Button
            onTouchStart={() => handleTouchStart('right')}
            onTouchEnd={() => handleTouchEnd('right')}
            onMouseDown={() => handleTouchStart('right')}
            onMouseUp={() => handleTouchEnd('right')}
            className="w-16 h-16 bg-blue-600/80 hover:bg-blue-500/80 border-2 border-blue-400 rounded-full text-white font-bold text-xl"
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
            className="w-16 h-16 bg-green-600/80 hover:bg-green-500/80 border-2 border-green-400 rounded-full text-white font-bold"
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
              className="w-14 h-14 bg-yellow-600/80 hover:bg-yellow-500/80 border-2 border-yellow-400 rounded-full text-white font-bold text-xs"
            >
              DASH
            </Button>
            
            {/* Superpower button */}
            <Button
              onTouchStart={() => handleTouchStart('superpower')}
              onTouchEnd={() => handleTouchEnd('superpower')}
              onMouseDown={() => handleTouchStart('superpower')}
              onMouseUp={() => handleTouchEnd('superpower')}
              className="w-14 h-14 bg-purple-600/80 hover:bg-purple-500/80 border-2 border-purple-400 rounded-full text-white font-bold text-xs"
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
