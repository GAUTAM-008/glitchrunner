import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { KeyboardControls } from '@react-three/drei';
import Player from '../game/Player';
import Platform from '../game/Platform';
import Portal from '../game/Portal';
import RetroEffects from '../effects/RetroEffects';
import { useGameStore } from '../lib/stores/useGameStore';

// Define control mappings
enum Controls {
  left = 'left',
  right = 'right',
  jump = 'jump',
  dash = 'dash',
  superpower = 'superpower',
}

const keyMap = [
  { name: Controls.left, keys: ['ArrowLeft', 'KeyA'] },
  { name: Controls.right, keys: ['ArrowRight', 'KeyD'] },
  { name: Controls.jump, keys: ['Space', 'ArrowUp', 'KeyW'] },
  { name: Controls.dash, keys: ['ShiftLeft', 'ShiftRight'] },
  { name: Controls.superpower, keys: ['ControlLeft', 'ControlRight', 'KeyE'] },
];

const GameCanvas: React.FC = () => {
  const { gameState } = useGameStore();

  // Tutorial level platforms
  const platforms = [
    { position: [-10, 0, 0], size: [4, 0.5, 2] as [number, number, number] },
    { position: [-5, 2, 0], size: [3, 0.5, 2] as [number, number, number] },
    { position: [0, 4, 0], size: [3, 0.5, 2] as [number, number, number] },
    { position: [5, 6, 0], size: [3, 0.5, 2] as [number, number, number] },
    { position: [10, 8, 0], size: [4, 0.5, 2] as [number, number, number] },
    { position: [15, 10, 0], size: [6, 0.5, 2] as [number, number, number] }, // Platform with portal
  ];

  return (
    <KeyboardControls map={keyMap}>
      <Canvas
        shadows
        camera={{
          position: [0, 5, 15],
          fov: 75,
          near: 0.1,
          far: 1000,
          aspect: window.innerWidth / window.innerHeight
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance"
        }}
        style={{ width: '100vw', height: '100vh' }}
      >
        <color attach="background" args={["#000011"]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={0.8}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[0, 10, 0]} intensity={0.5} color="#00ffff" />

        <Suspense fallback={null}>
          {/* Player */}
          <Player />

          {/* Platforms */}
          {platforms.map((platform, index) => (
            <Platform
              key={index}
              position={platform.position as [number, number, number]}
              size={platform.size}
              isFlickering={index === 2} // Make the middle platform flicker
            />
          ))}

          {/* Exit Portal */}
          <Portal position={[15, 12, 0]} />

          {/* Retro Effects */}
          <RetroEffects />
        </Suspense>
      </Canvas>
    </KeyboardControls>
  );
};

export default GameCanvas;
