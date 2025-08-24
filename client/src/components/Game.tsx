import React from 'react';
import { useGameStore } from '../lib/stores/useGameStore';
import Menu from './Menu';
import AvatarSelection from './AvatarSelection';
import GameCanvas from './GameCanvas';
import GameUI from './GameUI';
import MobileControls from './MobileControls';
import { useIsMobile } from '../hooks/use-is-mobile';

const Game: React.FC = () => {
  const { gameState } = useGameStore();
  const isMobile = useIsMobile();

  return (
    <div className="w-full h-full relative">
      {gameState === 'menu' && <Menu />}
      {gameState === 'avatar-selection' && <AvatarSelection />}
      {(gameState === 'tutorial' || gameState === 'story' || gameState === 'endless' || gameState === 'speedrun') && (
        <>
          <GameCanvas />
          <GameUI />
          {isMobile && <MobileControls />}
        </>
      )}
    </div>
  );
};

export default Game;
