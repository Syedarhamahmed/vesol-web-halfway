import { useRef } from 'react';
import { useFrame, Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Float } from '@react-three/drei';
import * as THREE from 'three';

// Social Media Icons as 3D shapes
const SocialIcon = ({ position, color, speed = 1 }: { position: [number, number, number], color: string, speed?: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed) * 0.3;
      meshRef.current.rotation.y += 0.01 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial 
          color={color}
          metalness={0.8}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
};

// Network connections visualization
const NetworkNode = ({ position }: { position: [number, number, number] }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.1);
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial 
        color="hsl(var(--primary))"
        emissive="hsl(var(--primary))"
        emissiveIntensity={0.5}
      />
    </mesh>
  );
};

// Connection lines between nodes
const ConnectionLine = ({ start, end }: { start: [number, number, number], end: [number, number, number] }) => {
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  
  return (
    <line>
      <bufferGeometry attach="geometry" {...geometry} />
      <lineBasicMaterial attach="material" color="#3b82f6" opacity={0.4} transparent />
    </line>
  );
};

// Main animation scene
const Scene = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  const socialColors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];
  const nodePositions: [number, number, number][] = [
    [0, 0, 0],
    [2, 1, -1],
    [-2, -1, 1],
    [1, -2, 0],
    [-1, 2, -1],
  ];

  return (
    <group ref={groupRef}>
      {/* Ambient lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="hsl(var(--primary))" />
      
      {/* Social media icons */}
      {socialColors.map((color, index) => (
        <SocialIcon
          key={index}
          position={[
            Math.cos(index * (Math.PI * 2) / 5) * 3,
            Math.sin(index * (Math.PI * 2) / 5) * 2,
            Math.sin(index) * 1.5
          ]}
          color={color}
          speed={1 + index * 0.2}
        />
      ))}
      
      {/* Network nodes */}
      {nodePositions.map((pos, index) => (
        <NetworkNode key={index} position={pos} />
      ))}
      
      {/* Connection lines */}
      {/* <ConnectionLine start={[0, 0, 0]} end={[2, 1, -1]} />
      <ConnectionLine start={[0, 0, 0]} end={[-2, -1, 1]} />
      <ConnectionLine start={[2, 1, -1]} end={[1, -2, 0]} />
      <ConnectionLine start={[-2, -1, 1]} end={[-1, 2, -1]} /> */}
      
      {/* Central glowing sphere */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.8}>
        <Sphere args={[0.5, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="hsl(var(--primary))"
            emissive="hsl(var(--primary))"
            emissiveIntensity={0.3}
            metalness={0.9}
            roughness={0.1}
          />
        </Sphere>
      </Float>
    </group>
  );
};

const SocialMediaAnimation = () => {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
        <Scene />
      </Canvas>
    </div>
  );
};

export default SocialMediaAnimation;