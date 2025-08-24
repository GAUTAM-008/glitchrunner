export type GlitchType = 'flickering-platform' | 'screen-tear' | 'reversed-controls' | 'gravity-flip' | 'enemy-duplication';

export interface GlitchData {
  name: string;
  description: string;
  duration: number;
  probability: number;
  intensity: number;
}

export const glitchData: Record<GlitchType, GlitchData> = {
  'flickering-platform': {
    name: 'Flickering Platform',
    description: 'Platforms randomly vanish and reappear',
    duration: 3000,
    probability: 0.3,
    intensity: 1
  },
  'screen-tear': {
    name: 'Screen Tear',
    description: 'Visual distortion with CRT static',
    duration: 2000,
    probability: 0.2,
    intensity: 2
  },
  'reversed-controls': {
    name: 'Reversed Controls',
    description: 'Movement controls are inverted',
    duration: 4000,
    probability: 0.15,
    intensity: 3
  },
  'gravity-flip': {
    name: 'Gravity Flip',
    description: 'Gravity direction changes',
    duration: 5000,
    probability: 0.1,
    intensity: 4
  },
  'enemy-duplication': {
    name: 'Enemy Duplication',
    description: 'Enemies split into multiple copies',
    duration: 6000,
    probability: 0.05,
    intensity: 5
  }
};

export class Glitch {
  type: GlitchType;
  data: GlitchData;
  isActive: boolean = false;
  startTime: number = 0;
  targetId?: string;

  constructor(type: GlitchType, targetId?: string) {
    this.type = type;
    this.data = glitchData[type];
    this.targetId = targetId;
  }

  activate(): void {
    this.isActive = true;
    this.startTime = Date.now();
  }

  deactivate(): void {
    this.isActive = false;
    this.startTime = 0;
  }

  update(): boolean {
    if (!this.isActive) return false;

    const elapsed = Date.now() - this.startTime;
    if (elapsed >= this.data.duration) {
      this.deactivate();
      return false;
    }

    return true;
  }

  getRemainingTime(): number {
    if (!this.isActive) return 0;
    const elapsed = Date.now() - this.startTime;
    return Math.max(0, this.data.duration - elapsed);
  }

  getIntensity(): number {
    if (!this.isActive) return 0;
    
    const elapsed = Date.now() - this.startTime;
    const progress = elapsed / this.data.duration;
    
    // Peak intensity in the middle, fade in/out
    return this.data.intensity * Math.sin(progress * Math.PI);
  }
}

export class GlitchManager {
  activeGlitches: Map<string, Glitch> = new Map();
  lastGlitchTime: number = 0;
  glitchInterval: number = 5000; // 5 seconds between glitches

  update(): void {
    // Update active glitches
    for (const [id, glitch] of Array.from(this.activeGlitches.entries())) {
      if (!glitch.update()) {
        this.activeGlitches.delete(id);
      }
    }

    // Spawn new glitches
    if (Date.now() - this.lastGlitchTime > this.glitchInterval) {
      this.spawnRandomGlitch();
      this.lastGlitchTime = Date.now();
    }
  }

  spawnRandomGlitch(): void {
    const glitchTypes = Object.keys(glitchData) as GlitchType[];
    const randomType = glitchTypes[Math.floor(Math.random() * glitchTypes.length)];
    const glitchInfo = glitchData[randomType];

    if (Math.random() < glitchInfo.probability) {
      const glitch = new Glitch(randomType);
      glitch.activate();
      this.activeGlitches.set(`${randomType}-${Date.now()}`, glitch);
    }
  }

  spawnGlitch(type: GlitchType, targetId?: string): string {
    const id = `${type}-${Date.now()}`;
    const glitch = new Glitch(type, targetId);
    glitch.activate();
    this.activeGlitches.set(id, glitch);
    return id;
  }

  removeGlitch(id: string): void {
    this.activeGlitches.delete(id);
  }

  hasActiveGlitch(type: GlitchType): boolean {
    for (const glitch of Array.from(this.activeGlitches.values())) {
      if (glitch.type === type && glitch.isActive) {
        return true;
      }
    }
    return false;
  }

  getGlitchEffect(type: GlitchType): number {
    for (const glitch of Array.from(this.activeGlitches.values())) {
      if (glitch.type === type && glitch.isActive) {
        return glitch.getIntensity();
      }
    }
    return 0;
  }
}
