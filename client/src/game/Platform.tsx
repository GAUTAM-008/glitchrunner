import React, { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface PlatformProps {
  position: [number, number, number];
  size: [number, number, number];
  isFlickering?: boolean;
  isMoving?: boolean;
  movePattern?: 'horizontal' | 'vertical' | 'circular';
}

const Platform: React.FC<PlatformProps> = ({ 
  position, 
  size, 
  isFlickering = false, 
  isMoving = false, 
  movePattern = 'horizontal' 
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const [visible, setVisible] = useState(true);
  const [moveOffset, setMoveOffset] = useState(0);
  
  // Use existing textures
  const texture = useTexture('/textures/wood.jpg');

  useEffect(() => {
    if (texture) {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(size[0], size[2]);
    }
  }, [texture, size]);

  useFrame((state) => {
    if (!meshRef.current || !materialRef.current) return;

    const time = state.clock.elapsedTime;

    // Handle flickering effect
    if (isFlickering) {
      const flickerSpeed = 5;
      const shouldBeVisible = Math.sin(time * flickerSpeed) > -0.3;
      
      if (shouldBeVisible !== visible) {
        setVisible(shouldBeVisible);
      }
      
      meshRef.current.visible = visible;
      materialRef.current.opacity = visible ? 1 : 0;
    }

    // Handle moving platforms
    if (isMoving) {
      switch (movePattern) {
        case 'horizontal':
          meshRef.current.position.x = position[0] + Math.sin(time) * 3;
          break;
        case 'vertical':
          meshRef.current.position.y = position[1] + Math.sin(time) * 2;
          break;
        case 'circular':
          meshRef.current.position.x = position[0] + Math.cos(time) * 2;
          meshRef.current.position.y = position[1] + Math.sin(time) * 1;
          break;
      }
    }

    // Glitch effects
    if (isFlickering) {
      // Add some visual corruption when flickering
      materialRef.current.emissiveIntensity = Math.random() * 0.1;
      if (Math.random() < 0.1) {
        materialRef.current.color.setHex(Math.random() * 0xffffff);
        setTimeout(() => {
          materialRef.current!.color.set('#888888');
        }, 50);
      }
    }
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      castShadow
      receiveShadow
    >
      <boxGeometry args={size} />
      <meshStandardMaterial
        ref={materialRef}
        map={texture}
        color="#888888"
        transparent={isFlickering}
        opacity={1}
        emissive="#001122"
        emissiveIntensity={0.1}
      />
      
      {/* Platform edge glow */}
      {!isFlickering && (
        <mesh position={[0, size[1] / 2 + 0.01, 0]}>
          <planeGeometry args={[size[0], size[2]]} />
          <meshBasicMaterial 
            color="#00ffff" 
            transparent 
            opacity={0.2}
          />
        </mesh>
      )}
    </mesh>
  );
};

export default Platform;
