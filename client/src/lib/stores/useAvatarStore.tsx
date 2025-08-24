import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import { AvatarType } from '../../game/Avatar';

interface AvatarStore {
  selectedAvatar: AvatarType | null;
  superpowerCooldown: number;
  
  // Actions
  setSelectedAvatar: (avatar: AvatarType) => void;
  setSuperpowerCooldown: (cooldown: number) => void;
  updateSuperpowerCooldown: () => void;
}

export const useAvatarStore = create<AvatarStore>()(
  subscribeWithSelector((set, get) => ({
    selectedAvatar: null,
    superpowerCooldown: 0,

    setSelectedAvatar: (avatar) => set({ selectedAvatar: avatar }),
    
    setSuperpowerCooldown: (cooldown) => set({ superpowerCooldown: cooldown }),
    
    updateSuperpowerCooldown: () => {
      const { superpowerCooldown } = get();
      if (superpowerCooldown > 0) {
        set({ superpowerCooldown: Math.max(0, superpowerCooldown - 0.016) }); // Assuming 60fps
      }
    },
  }))
);

// Update cooldown every frame
setInterval(() => {
  useAvatarStore.getState().updateSuperpowerCooldown();
}, 16); // ~60fps
