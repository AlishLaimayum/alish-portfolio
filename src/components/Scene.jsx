import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, Sparkles } from '@react-three/drei';

const SpaceEnvironment = () => {
  const groupRef = useRef();
  const starsRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;

    // Subtle parallax on mouse
    const targetX = (state.mouse.x * Math.PI) / 18;
    const targetY = (state.mouse.y * Math.PI) / 18;

    groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.04;
    groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.04;

    if (starsRef.current) {
      starsRef.current.rotation.y += 0.00018;
      starsRef.current.rotation.z += 0.00008;
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={starsRef}>
        <Stars radius={100} depth={60} count={2500} factor={3} saturation={0} fade speed={0.6} />
        <Stars radius={130} depth={60} count={1200} factor={5} saturation={0.3} fade speed={0.8} />

        {/* Atmospheric dust — very subtle */}
        <Sparkles count={500} scale={35} size={1.5} speed={0.2} opacity={0.06} color="#ffaa44" />
        <Sparkles count={500} scale={45} size={2}   speed={0.15} opacity={0.04} color="#ffffff" />
      </group>
    </group>
  );
};

const Scene = () => {
  return (
    <>
      <fog attach="fog" args={['#010002', 15, 50]} />
      <ambientLight intensity={0.1} color="#ffffff" />
      <SpaceEnvironment />
    </>
  );
};

export default Scene;
