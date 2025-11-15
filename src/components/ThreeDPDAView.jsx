import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function StateSphere({ position, color, label }) {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.2, 32, 32]} />
      <meshStandardMaterial color={color} />
      {/* Optional: add labels in 3D or overlay */}
    </mesh>
  );
}

export default function ThreeDPDAView({ states = [], transitions = [] }) {
  // Simple position calculation if not provided
  const positions = states.length
    ? states.map((s, i) => s.position || [i * 1.5, 0, 0])
    : [];

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <OrbitControls />

      {states.map((state, i) => (
        <StateSphere
          key={state.id || i}
          position={positions[i]}
          color={state.color || 'skyblue'}
          label={state.id}
        />
      ))}

      {/* Future: Render transition lines with react-three-fiber line components */}
      {/* Example handling transitions will be added here */}
    </Canvas>
  );
}
