export type AvatarType = 'bit-blazer' | 'glitch-witch' | 'byte-brawler' | 'neon-ninja' | 'bug-hunter' | 'retrobot-3000' | 'pixel-phantom';

export interface AvatarData {
  name: string;
  icon: string;
  description: string;
  superpower: string;
  cooldown: number;
  stats: {
    speed: number;
    jump: number;
    power: number;
  };
  color: string;
}

export const avatarData: Record<AvatarType, AvatarData> = {
  'bit-blazer': {
    name: 'Bit Blazer',
    icon: '🔥',
    description: 'Fast offense specialist',
    superpower: 'Dash Burst - High-speed offensive dash',
    cooldown: 3,
    stats: { speed: 5, jump: 3, power: 4 },
    color: '#ff4444'
  },
  'glitch-witch': {
    name: 'Glitch Witch',
    icon: '🌀',
    description: 'Platform manipulation expert',
    superpower: 'Stabilize - Fix flickering platforms temporarily',
    cooldown: 8,
    stats: { speed: 3, jump: 4, power: 5 },
    color: '#9944ff'
  },
  'byte-brawler': {
    name: 'Byte Brawler',
    icon: '🥊',
    description: 'Ground combat specialist',
    superpower: 'Ground Punch - Fix enemies or create safe blocks',
    cooldown: 5,
    stats: { speed: 2, jump: 3, power: 5 },
    color: '#44ff44'
  },
  'neon-ninja': {
    name: 'Neon Ninja',
    icon: '🗡️',
    description: 'Stealth and distraction master',
    superpower: 'Clone - Create decoy to distract enemies',
    cooldown: 10,
    stats: { speed: 4, jump: 5, power: 2 },
    color: '#44ffff'
  },
  'bug-hunter': {
    name: 'Bug Hunter',
    icon: '🐞',
    description: 'Glitch debugging specialist',
    superpower: 'Debug Shot - Freeze glitches temporarily',
    cooldown: 6,
    stats: { speed: 3, jump: 3, power: 4 },
    color: '#ffff44'
  },
  'retrobot-3000': {
    name: 'Retrobot 3000',
    icon: '🤖',
    description: 'Gravity-defying robot',
    superpower: 'Gravity Immunity - Immune to gravity flips',
    cooldown: 15,
    stats: { speed: 2, jump: 2, power: 5 },
    color: '#ff8844'
  },
  'pixel-phantom': {
    name: 'Pixel Phantom',
    icon: '👻',
    description: 'Ethereal phase walker',
    superpower: 'Phase Shift - Pass through enemies and hazards',
    cooldown: 12,
    stats: { speed: 4, jump: 4, power: 1 },
    color: '#8844ff'
  }
};

export class Avatar {
  type: AvatarType;
  data: AvatarData;
  lastSuperpowerUse: number = 0;

  constructor(type: AvatarType) {
    this.type = type;
    this.data = avatarData[type];
  }

  canUseSuperpowerr(): boolean {
    return (Date.now() - this.lastSuperpowerUse) >= (this.data.cooldown * 1000);
  }

  useSuperpower(): boolean {
    if (!this.canUseSuperpowerr()) return false;
    
    this.lastSuperpowerUse = Date.now();
    return true;
  }

  getSuperpowerCooldownRemaining(): number {
    const elapsed = (Date.now() - this.lastSuperpowerUse) / 1000;
    return Math.max(0, this.data.cooldown - elapsed);
  }
}
