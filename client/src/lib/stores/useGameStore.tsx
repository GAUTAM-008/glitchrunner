import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { GameEngine } from '../../game/GameEngine';

export type GameState = 'menu' | 'avatar-selection' | 'tutorial' | 'story' | 'endless' | 'speedrun' | 'paused' | 'game-over' | 'completed';

interface MobileControls {
  left: boolean;
  right: boolean;
  jump: boolean;
  dash: boolean;
  superpower: boolean;
}

interface GameStore {
  gameState: GameState;
  gameMode: string | null;
  score: number;
  lives: number;
  timeElapsed: number;
  gameEngine: GameEngine | null;
  mobileControls: MobileControls;
  
  // Actions
  setGameState: (state: GameState) => void;
  setGameMode: (mode: string) => void;
  initializeGameEngine: () => void;
  updateScore: (score: number) => void;
  updateLives: (lives: number) => void;
  updateTimeElapsed: (time: number) => void;
  setMobileControls: (controls: Partial<MobileControls>) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameStore>()(
  subscribeWithSelector((set, get) => ({
    gameState: 'menu',
    gameMode: null,
    score: 0,
    lives: 3,
    timeElapsed: 0,
    gameEngine: null,
    mobileControls: {
      left: false,
      right: false,
      jump: false,
      dash: false,
      superpower: false,
    },

    setGameState: (state) => {
      set({ gameState: state });
      
      // Initialize game engine when entering gameplay states
      if (['tutorial', 'story', 'endless', 'speedrun'].includes(state)) {
        const { gameEngine } = get();
        if (gameEngine) {
          const { selectedAvatar } = require('./useAvatarStore').useAvatarStore.getState();
          if (selectedAvatar) {
            const { Avatar } = require('../../game/Avatar');
            const avatar = new Avatar(selectedAvatar);
            gameEngine.startLevel(state, avatar);
          }
        }
      }
    },

    setGameMode: (mode) => set({ gameMode: mode }),

    initializeGameEngine: () => {
      const gameEngine = new GameEngine();
      set({ gameEngine });
      
      // Start update loop
      const updateLoop = () => {
        const { gameEngine: engine } = get();
        if (engine && engine.state.isPlaying) {
          engine.update();
          
          // Update store with engine state
          set({
            score: engine.state.score,
            lives: engine.state.lives,
            timeElapsed: engine.state.level.getElapsedTime(),
          });
          
          // Check game state
          if (engine.state.level.isCompleted) {
            set({ gameState: 'completed' });
          } else if (engine.state.lives <= 0) {
            set({ gameState: 'game-over' });
          }
        }
        
        requestAnimationFrame(updateLoop);
      };
      
      requestAnimationFrame(updateLoop);
    },

    updateScore: (score) => set({ score }),
    updateLives: (lives) => set({ lives }),
    updateTimeElapsed: (time) => set({ timeElapsed: time }),

    setMobileControls: (controls) => set((state) => ({
      mobileControls: { ...state.mobileControls, ...controls }
    })),

    resetGame: () => set({
      gameState: 'menu',
      gameMode: null,
      score: 0,
      lives: 3,
      timeElapsed: 0,
      mobileControls: {
        left: false,
        right: false,
        jump: false,
        dash: false,
        superpower: false,
      },
    }),
  }))
);

// Initialize game engine on store creation
useGameStore.getState().initializeGameEngine();
