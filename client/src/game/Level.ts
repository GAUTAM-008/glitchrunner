export interface PlatformData {
  position: [number, number, number];
  size: [number, number, number];
  isFlickering?: boolean;
  isMoving?: boolean;
  movePattern?: 'horizontal' | 'vertical' | 'circular';
}

export interface EnemyData {
  position: [number, number, number];
  type: 'spiker' | 'jumper' | 'glitchbot';
  patrolPath?: [number, number, number][];
}

export interface LevelData {
  name: string;
  description: string;
  playerStart: [number, number, number];
  portalPosition: [number, number, number];
  platforms: PlatformData[];
  enemies: EnemyData[];
  backgroundMusic?: string;
  glitchIntensity: number;
  timeLimit?: number;
}

export const levels: Record<string, LevelData> = {
  tutorial: {
    name: 'Tutorial - First Glitch',
    description: 'Learn the basics of movement and glitch survival',
    playerStart: [-12, 1, 0],
    portalPosition: [15, 12, 0],
    platforms: [
      { position: [-10, 0, 0], size: [4, 0.5, 2] },
      { position: [-5, 2, 0], size: [3, 0.5, 2] },
      { position: [0, 4, 0], size: [3, 0.5, 2], isFlickering: true },
      { position: [5, 6, 0], size: [3, 0.5, 2] },
      { position: [10, 8, 0], size: [4, 0.5, 2] },
      { position: [15, 10, 0], size: [6, 0.5, 2] },
    ],
    enemies: [],
    glitchIntensity: 0.3,
    timeLimit: 120
  },
  
  story1: {
    name: 'Corruption Begins',
    description: 'The glitches are spreading...',
    playerStart: [-15, 1, 0],
    portalPosition: [20, 15, 0],
    platforms: [
      { position: [-12, 0, 0], size: [6, 0.5, 2] },
      { position: [-6, 3, 0], size: [4, 0.5, 2], isFlickering: true },
      { position: [0, 6, 0], size: [3, 0.5, 2] },
      { position: [6, 4, 0], size: [4, 0.5, 2], isMoving: true, movePattern: 'horizontal' },
      { position: [12, 8, 0], size: [3, 0.5, 2], isFlickering: true },
      { position: [18, 12, 0], size: [5, 0.5, 2] },
      { position: [20, 14, 0], size: [4, 0.5, 2] },
    ],
    enemies: [
      { position: [6, 5, 0], type: 'spiker' },
      { position: [12, 9, 0], type: 'jumper' },
    ],
    glitchIntensity: 0.6,
    timeLimit: 180
  },

  endless: {
    name: 'Endless Corruption',
    description: 'Survive as long as possible!',
    playerStart: [0, 1, 0],
    portalPosition: [0, 0, 0], // No portal in endless mode
    platforms: [
      { position: [0, 0, 0], size: [20, 0.5, 2] },
      // Platforms will be generated procedurally
    ],
    enemies: [],
    glitchIntensity: 0.8,
  },

  speedrun: {
    name: 'Speed Challenge',
    description: 'Beat it as fast as you can!',
    playerStart: [-20, 1, 0],
    portalPosition: [25, 20, 0],
    platforms: [
      { position: [-18, 0, 0], size: [4, 0.5, 2] },
      { position: [-12, 4, 0], size: [3, 0.5, 2] },
      { position: [-6, 8, 0], size: [2, 0.5, 2], isFlickering: true },
      { position: [0, 12, 0], size: [3, 0.5, 2] },
      { position: [8, 10, 0], size: [4, 0.5, 2], isMoving: true, movePattern: 'vertical' },
      { position: [15, 16, 0], size: [3, 0.5, 2], isFlickering: true },
      { position: [22, 18, 0], size: [6, 0.5, 2] },
    ],
    enemies: [
      { position: [0, 13, 0], type: 'glitchbot' },
      { position: [15, 17, 0], type: 'spiker' },
    ],
    glitchIntensity: 1.0,
    timeLimit: 60
  }
};

export class Level {
  data: LevelData;
  startTime: number = 0;
  isCompleted: boolean = false;

  constructor(levelKey: string) {
    this.data = levels[levelKey] || levels.tutorial;
  }

  start(): void {
    this.startTime = Date.now();
    this.isCompleted = false;
  }

  complete(): void {
    this.isCompleted = true;
  }

  getElapsedTime(): number {
    return Math.floor((Date.now() - this.startTime) / 1000);
  }

  getRemainingTime(): number {
    if (!this.data.timeLimit) return -1;
    return Math.max(0, this.data.timeLimit - this.getElapsedTime());
  }

  isTimeUp(): boolean {
    if (!this.data.timeLimit) return false;
    return this.getElapsedTime() >= this.data.timeLimit;
  }
}
