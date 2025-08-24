import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { KeyboardControls, useKeyboardControls } from '@react-three/drei';
import { useGameStore } from '../lib/stores/useGameStore';
import { useAvatarStore } from '../lib/stores/useAvatarStore';
import { avatarData } from './Avatar';
import * as THREE from 'three';

enum Controls {
  left = 'left',
  right = 'right',
  jump = 'jump',
  dash = 'dash',
  superpower = 'superpower',
}

const Player: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { gameEngine, mobileControls } = useGameStore();
  const { selectedAvatar } = useAvatarStore();
  const [subscribe, getState] = useKeyboardControls<Controls>();

  useEffect(() => {
    // Subscribe to keyboard controls
    const unsubscribeLeft = subscribe(
      (state: any) => state.left,
      (pressed: boolean) => {
        if (pressed && gameEngine) {
          gameEngine.movePlayer('left');
        }
      }
    );

    const unsubscribeRight = subscribe(
      (state: any) => state.right,
      (pressed: boolean) => {
        if (pressed && gameEngine) {
          gameEngine.movePlayer('right');
        }
      }
    );

    const unsubscribeJump = subscribe(
      (state: any) => state.jump,
      (pressed: boolean) => {
        if (pressed && gameEngine) {
          gameEngine.jump();
        }
      }
    );

    const unsubscribeDash = subscribe(
      (state: any) => state.dash,
      (pressed: boolean) => {
        if (pressed && gameEngine) {
          gameEngine.dash();
        }
      }
    );

    const unsubscribeSuperpower = subscribe(
      (state: any) => state.superpower,
      (pressed: boolean) => {
        if (pressed && gameEngine) {
          gameEngine.useSuperpower();
        }
      }
    );

    return () => {
      unsubscribeLeft();
      unsubscribeRight();
      unsubscribeJump();
      unsubscribeDash();
      unsubscribeSuperpower();
    };
  }, [subscribe, gameEngine]);

  useFrame(() => {
    if (!meshRef.current || !gameEngine) return;

    // Update game engine
    gameEngine.update();

    // Handle mobile controls
    if (mobileControls.left) {
      gameEngine.movePlayer('left');
    }
    if (mobileControls.right) {
      gameEngine.movePlayer('right');
    }
    if (mobileControls.jump) {
      gameEngine.jump();
    }
    if (mobileControls.dash) {
      gameEngine.dash();
    }
    if (mobileControls.superpower) {
      gameEngine.useSuperpower();
    }

    // Update player mesh position
    const position = gameEngine.state.playerPosition;
    meshRef.current.position.set(position[0], position[1], position[2]);

    // Add some visual feedback for movement
    const velocity = gameEngine.state.playerVelocity;
    meshRef.current.rotation.z = -velocity[0] * 0.1; // Tilt when moving
  });

  const avatarColor = selectedAvatar ? avatarData[selectedAvatar].color : '#00ffff';

  return (
    <mesh ref={meshRef} position={[0, 1, 0]} castShadow receiveShadow>
      <boxGeometry args={[1, 2, 1]} />
      <meshStandardMaterial 
        color={avatarColor}
        emissive={avatarColor}
        emissiveIntensity={0.2}
      />
      
      {/* Player glow effect */}
      <pointLight 
        position={[0, 0, 0]} 
        intensity={0.5} 
        distance={5} 
        color={avatarColor} 
      />
    </mesh>
  );
};

export default Player;
