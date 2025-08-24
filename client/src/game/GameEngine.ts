import { GlitchManager } from './Glitch';
import { Level } from './Level';
import { Avatar } from './Avatar';

export interface GameState {
  level: Level;
  avatar: Avatar | null;
  glitchManager: GlitchManager;
  score: number;
  lives: number;
  isPlaying: boolean;
  isPaused: boolean;
  playerPosition: [number, number, number];
  playerVelocity: [number, number, number];
  isGrounded: boolean;
  canDoubleJump: boolean;
  lastDashTime: number;
  dashCooldown: number;
}

export class GameEngine {
  state: GameState;
  private lastUpdateTime: number = 0;

  constructor() {
    this.state = {
      level: new Level('tutorial'),
      avatar: null,
      glitchManager: new GlitchManager(),
      score: 0,
      lives: 3,
      isPlaying: false,
      isPaused: false,
      playerPosition: [0, 1, 0],
      playerVelocity: [0, 0, 0],
      isGrounded: false,
      canDoubleJump: true,
      lastDashTime: 0,
      dashCooldown: 1000, // 1 second
    };
  }

  startLevel(levelKey: string, avatar: Avatar): void {
    this.state.level = new Level(levelKey);
    this.state.avatar = avatar;
    this.state.playerPosition = [...this.state.level.data.playerStart];
    this.state.playerVelocity = [0, 0, 0];
    this.state.isPlaying = true;
    this.state.isPaused = false;
    this.state.level.start();
    this.lastUpdateTime = Date.now();
  }

  update(): void {
    if (!this.state.isPlaying || this.state.isPaused) return;

    const currentTime = Date.now();
    const deltaTime = (currentTime - this.lastUpdateTime) / 1000;
    this.lastUpdateTime = currentTime;

    // Update glitch manager
    this.state.glitchManager.update();

    // Update physics
    this.updatePlayerPhysics(deltaTime);

    // Check collisions
    this.checkCollisions();

    // Update score based on time survived
    this.state.score += Math.floor(deltaTime * 10);

    // Check win/lose conditions
    this.checkGameState();
  }

  private updatePlayerPhysics(deltaTime: number): void {
    const gravity = this.state.glitchManager.hasActiveGlitch('gravity-flip') ? 15 : -15;
    
    // Apply gravity
    this.state.playerVelocity[1] += gravity * deltaTime;

    // Update position
    this.state.playerPosition[0] += this.state.playerVelocity[0] * deltaTime;
    this.state.playerPosition[1] += this.state.playerVelocity[1] * deltaTime;
    this.state.playerPosition[2] += this.state.playerVelocity[2] * deltaTime;

    // Apply friction
    this.state.playerVelocity[0] *= 0.9;
    this.state.playerVelocity[2] *= 0.9;

    // Prevent falling below ground
    if (this.state.playerPosition[1] < -10) {
      this.loseLife();
    }
  }

  private checkCollisions(): void {
    // Simple AABB collision with platforms
    const playerBox = {
      min: [
        this.state.playerPosition[0] - 0.5,
        this.state.playerPosition[1] - 1,
        this.state.playerPosition[2] - 0.5
      ],
      max: [
        this.state.playerPosition[0] + 0.5,
        this.state.playerPosition[1] + 1,
        this.state.playerPosition[2] + 0.5
      ]
    };

    this.state.isGrounded = false;

    for (const platform of this.state.level.data.platforms) {
      // Skip flickering platforms when they're invisible
      if (platform.isFlickering && this.state.glitchManager.hasActiveGlitch('flickering-platform')) {
        const intensity = this.state.glitchManager.getGlitchEffect('flickering-platform');
        if (Math.sin(Date.now() * 0.01) * intensity > 0.5) continue;
      }

      const platformBox = {
        min: [
          platform.position[0] - platform.size[0] / 2,
          platform.position[1] - platform.size[1] / 2,
          platform.position[2] - platform.size[2] / 2
        ],
        max: [
          platform.position[0] + platform.size[0] / 2,
          platform.position[1] + platform.size[1] / 2,
          platform.position[2] + platform.size[2] / 2
        ]
      };

      // Check collision
      if (this.boxCollision(playerBox, platformBox)) {
        // Landing on top of platform
        if (this.state.playerVelocity[1] <= 0 && 
            this.state.playerPosition[1] > platform.position[1]) {
          this.state.playerPosition[1] = platform.position[1] + platform.size[1] / 2 + 1;
          this.state.playerVelocity[1] = 0;
          this.state.isGrounded = true;
          this.state.canDoubleJump = true;
        }
      }
    }

    // Check portal collision
    const portalDistance = Math.sqrt(
      Math.pow(this.state.playerPosition[0] - this.state.level.data.portalPosition[0], 2) +
      Math.pow(this.state.playerPosition[1] - this.state.level.data.portalPosition[1], 2) +
      Math.pow(this.state.playerPosition[2] - this.state.level.data.portalPosition[2], 2)
    );

    if (portalDistance < 2) {
      this.completeLevel();
    }
  }

  private boxCollision(box1: any, box2: any): boolean {
    return (
      box1.min[0] < box2.max[0] && box1.max[0] > box2.min[0] &&
      box1.min[1] < box2.max[1] && box1.max[1] > box2.min[1] &&
      box1.min[2] < box2.max[2] && box1.max[2] > box2.min[2]
    );
  }

  movePlayer(direction: 'left' | 'right', intensity: number = 1): void {
    if (!this.state.isPlaying || this.state.isPaused) return;

    const speed = this.state.avatar ? this.state.avatar.data.stats.speed * 2 : 5;
    const reversedControls = this.state.glitchManager.hasActiveGlitch('reversed-controls');
    const moveDirection = reversedControls ? (direction === 'left' ? 1 : -1) : (direction === 'left' ? -1 : 1);
    
    this.state.playerVelocity[0] = moveDirection * speed * intensity;
  }

  jump(): void {
    if (!this.state.isPlaying || this.state.isPaused) return;

    const jumpPower = this.state.avatar ? this.state.avatar.data.stats.jump * 3 : 8;

    if (this.state.isGrounded) {
      this.state.playerVelocity[1] = jumpPower;
      this.state.isGrounded = false;
    } else if (this.state.canDoubleJump) {
      this.state.playerVelocity[1] = jumpPower * 0.8;
      this.state.canDoubleJump = false;
    }
  }

  dash(): void {
    if (!this.state.isPlaying || this.state.isPaused) return;
    
    const currentTime = Date.now();
    if (currentTime - this.state.lastDashTime < this.state.dashCooldown) return;

    const dashPower = 15;
    this.state.playerVelocity[0] = this.state.playerVelocity[0] > 0 ? dashPower : -dashPower;
    this.state.lastDashTime = currentTime;
  }

  useSuperpower(): void {
    if (!this.state.avatar || !this.state.isPlaying || this.state.isPaused) return;

    if (this.state.avatar.useSuperpower()) {
      // Handle different superpowers
      switch (this.state.avatar.type) {
        case 'bit-blazer':
          // Dash burst
          this.state.playerVelocity[0] *= 2;
          break;
        case 'glitch-witch':
          // Stabilize platforms
          this.state.glitchManager.removeGlitch('flickering-platform');
          break;
        case 'bug-hunter':
          // Debug shot - remove random glitch
          const activeGlitches = Array.from(this.state.glitchManager.activeGlitches.keys());
          if (activeGlitches.length > 0) {
            const randomGlitch = activeGlitches[Math.floor(Math.random() * activeGlitches.length)];
            this.state.glitchManager.removeGlitch(randomGlitch);
          }
          break;
        // Add other superpower implementations
      }
    }
  }

  private loseLife(): void {
    this.state.lives--;
    this.state.playerPosition = [...this.state.level.data.playerStart];
    this.state.playerVelocity = [0, 0, 0];

    if (this.state.lives <= 0) {
      this.gameOver();
    }
  }

  private completeLevel(): void {
    this.state.level.complete();
    this.state.isPlaying = false;
    // Add completion bonus to score
    this.state.score += 1000;
  }

  private gameOver(): void {
    this.state.isPlaying = false;
    this.state.isPaused = false;
  }

  private checkGameState(): void {
    // Check time limit
    if (this.state.level.isTimeUp()) {
      this.gameOver();
    }
  }

  pause(): void {
    this.state.isPaused = true;
  }

  resume(): void {
    this.state.isPaused = false;
    this.lastUpdateTime = Date.now();
  }

  restart(): void {
    if (this.state.avatar) {
      this.startLevel('tutorial', this.state.avatar);
    }
  }
}
