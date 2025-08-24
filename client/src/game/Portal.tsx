import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PortalProps {
  position: [number, number, number];
}

const Portal: React.FC<PortalProps> = ({ position }) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Create particles for portal effect
  const particleCount = 100;
  const particles = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount * 3; i += 3) {
    const radius = Math.random() * 2;
    const angle = Math.random() * Math.PI * 2;
    const height = (Math.random() - 0.5) * 4;
    
    particles[i] = Math.cos(angle) * radius;
    particles[i + 1] = height;
    particles[i + 2] = Math.sin(angle) * radius;
  }

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.5;
    }

    if (innerRingRef.current && innerRingRef.current.material) {
      innerRingRef.current.rotation.z = -time * 2;
      (innerRingRef.current.material as any).emissiveIntensity = 0.5 + Math.sin(time * 3) * 0.3;
    }

    if (outerRingRef.current && outerRingRef.current.material) {
      outerRingRef.current.rotation.z = time * 1.5;
      (outerRingRef.current.material as any).emissiveIntensity = 0.3 + Math.cos(time * 2) * 0.2;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Portal base */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 0.2, 16]} />
        <meshStandardMaterial 
          color="#222244" 
          emissive="#000044"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Outer ring */}
      <mesh ref={outerRingRef} position={[0, 0, 0]}>
        <torusGeometry args={[2, 0.3, 8, 32]} />
        <meshStandardMaterial 
          color="#4400ff" 
          emissive="#4400ff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Inner ring */}
      <mesh ref={innerRingRef} position={[0, 0, 0]}>
        <torusGeometry args={[1.2, 0.2, 8, 24]} />
        <meshStandardMaterial 
          color="#00ffff" 
          emissive="#00ffff"
          emissiveIntensity={1}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Portal center */}
      <mesh position={[0, 0, 0]}>
        <circleGeometry args={[1.5, 32]} />
        <meshBasicMaterial 
          color="#001144" 
          transparent 
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Particle system */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color="#00ffff"
          transparent
          opacity={0.8}
          sizeAttenuation={true}
        />
      </points>

      {/* Portal light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={2}
        distance={10}
        color="#00ffff"
      />
      
      {/* Secondary light */}
      <pointLight
        position={[0, 2, 0]}
        intensity={1}
        distance={8}
        color="#4400ff"
      />
    </group>
  );
};

export default Portal;
