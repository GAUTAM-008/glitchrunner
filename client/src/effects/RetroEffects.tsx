import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../lib/stores/useGameStore';
import * as THREE from 'three';

const RetroEffects: React.FC = () => {
  const { gameEngine } = useGameStore();
  const scanlineRef = useRef<THREE.Mesh>(null);
  const glitchRef = useRef<THREE.Mesh>(null);
  const staticRef = useRef<THREE.Points>(null);

  // Create static particles
  const staticParticles = useMemo(() => {
    const count = 500;
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 50;
      positions[i + 1] = (Math.random() - 0.5) * 30;
      positions[i + 2] = (Math.random() - 0.5) * 20;
    }
    
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Update scanlines
    if (scanlineRef.current && scanlineRef.current.material) {
      (scanlineRef.current.material as any).opacity = 0.1 + Math.sin(time * 10) * 0.05;
    }

    // Update glitch effects based on active glitches
    if (glitchRef.current && gameEngine) {
      const hasScreenTear = gameEngine.state.glitchManager.hasActiveGlitch('screen-tear');
      const glitchIntensity = gameEngine.state.glitchManager.getGlitchEffect('screen-tear');
      
      if (hasScreenTear) {
        glitchRef.current.visible = true;
        if (glitchRef.current.material) {
          (glitchRef.current.material as any).opacity = glitchIntensity * 0.3;
        }
        glitchRef.current.position.x = Math.sin(time * 20) * glitchIntensity;
        glitchRef.current.scale.x = 1 + Math.random() * glitchIntensity * 0.1;
      } else {
        glitchRef.current.visible = false;
      }
    }

    // Update static
    if (staticRef.current && gameEngine) {
      const hasGlitches = gameEngine.state.glitchManager.activeGlitches.size > 0;
      
      if (hasGlitches) {
        staticRef.current.visible = true;
        if (staticRef.current.material) {
          (staticRef.current.material as any).opacity = 0.1 + Math.random() * 0.1;
        }
        
        // Randomize positions for static effect
        const positions = staticRef.current.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
          positions[i] += (Math.random() - 0.5) * 0.1;
          positions[i + 1] += (Math.random() - 0.5) * 0.1;
        }
        staticRef.current.geometry.attributes.position.needsUpdate = true;
      } else {
        staticRef.current.visible = false;
      }
    }
  });

  return (
    <group>
      {/* Scanline effect */}
      <mesh ref={scanlineRef} position={[0, 0, -5]}>
        <planeGeometry args={[100, 60]} />
        <meshBasicMaterial
          transparent
          opacity={0.1}
          color="#00ff00"
          map={useMemo(() => {
            const canvas = document.createElement('canvas');
            canvas.width = 256;
            canvas.height = 256;
            const ctx = canvas.getContext('2d')!;
            
            for (let i = 0; i < 256; i += 4) {
              ctx.fillStyle = i % 8 < 2 ? '#00ff00' : 'transparent';
              ctx.fillRect(0, i, 256, 2);
            }
            
            const texture = new THREE.CanvasTexture(canvas);
            texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
            texture.repeat.set(20, 10);
            return texture;
          }, [])}
        />
      </mesh>

      {/* Glitch overlay */}
      <mesh ref={glitchRef} position={[0, 0, -4]} visible={false}>
        <planeGeometry args={[100, 60]} />
        <meshBasicMaterial
          transparent
          opacity={0.2}
          color="#ff0000"
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Static particles */}
      <points ref={staticRef} visible={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={staticParticles.length / 3}
            array={staticParticles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color="#ffffff"
          transparent
          opacity={0.1}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Ambient retro lighting */}
      <ambientLight intensity={0.2} color="#002244" />
      
      {/* Colored fog for atmosphere */}
      <fog attach="fog" args={['#000022', 30, 100]} />
    </group>
  );
};

export default RetroEffects;
