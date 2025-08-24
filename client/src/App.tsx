import React, { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import Game from './components/Game';
import './index.css';

function App() {
  useEffect(() => {
    // Prevent default touch behaviors on mobile
    const preventDefault = (e: Event) => e.preventDefault();
    document.addEventListener('touchmove', preventDefault, { passive: false });
    document.addEventListener('touchstart', preventDefault, { passive: false });
    
    return () => {
      document.removeEventListener('touchmove', preventDefault);
      document.removeEventListener('touchstart', preventDefault);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="w-full h-full overflow-hidden bg-black">
        <Game />
      </div>
    </QueryClientProvider>
  );
}

export default App;
