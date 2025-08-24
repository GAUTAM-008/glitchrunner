import React, { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import Game from './components/Game';
import './index.css';

function App() {
  useEffect(() => {
    // Prevent default touch behaviors on mobile only for game canvas area
    const preventGameTouch = (e: TouchEvent) => {
      const target = e.target as HTMLElement;
      // Only prevent default if touching the game canvas or UI elements
      if (target.closest('canvas') || target.closest('.game-ui') || target.closest('.mobile-controls')) {
        e.preventDefault();
      }
    };
    
    document.addEventListener('touchmove', preventGameTouch, { passive: false });
    
    return () => {
      document.removeEventListener('touchmove', preventGameTouch);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="w-full min-h-screen bg-black">
        <Game />
      </div>
    </QueryClientProvider>
  );
}

export default App;
