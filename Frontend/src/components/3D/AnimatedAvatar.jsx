import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const AnimatedAvatar = ({ mood = 'neutral' }) => {
  const groupRef = useRef(null);
  const headRef = useRef(null);
  const eyesRef = useRef([]);
  const mouthRef = useRef(null);
  const [bobbing, setBobbing] = useState(true);

  const moodExpressions = {
    happy: { eyeScale: 1.2, mouthScale: 1.3, headRotation: 0.1 },
    sad: { eyeScale: 0.8, mouthScale: 0.6, headRotation: -0.1 },
    surprised: { eyeScale: 1.5, mouthScale: 1.5, headRotation: 0.2 },
    angry: { eyeScale: 1.1, mouthScale: 0.7, headRotation: -0.15 },
    neutral: { eyeScale: 1, mouthScale: 1, headRotation: 0 },
  };

  const expression = moodExpressions[mood] || moodExpressions.neutral;

  useFrame((state) => {
    if (groupRef.current && bobbing) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.3;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }

    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      headRef.current.rotation.x = expression.headRotation;
    }

    if (eyesRef.current.length > 0) {
      eyesRef.current.forEach((eye) => {
        eye.scale.y = expression.eyeScale * (0.8 + Math.sin(state.clock.elapsedTime * 2) * 0.2);
      });
    }

    if (mouthRef.current) {
      mouthRef.current.scale.y = expression.mouthScale;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Head */}
      <mesh ref={headRef}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshPhongMaterial color={0xfed7aa} emissive={0xfca5a5} />
      </mesh>

      {/* Eyes */}
      {[
        { position: [-0.5, 0.5, 1.45] },
        { position: [0.5, 0.5, 1.45] },
      ].map((eye, i) => (
        <mesh
          key={i}
          position={eye.position}
          ref={(el) => {
            if (el) eyesRef.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshPhongMaterial color={0x000000} emissive={0x333333} />
        </mesh>
      ))}

      {/* Mouth */}
      <mesh ref={mouthRef} position={[0, -0.3, 1.45]}>
        <boxGeometry args={[0.6, 0.2, 0.1]} />
        <meshPhongMaterial color={0xd4756d} emissive={0xc26560} />
      </mesh>

      {/* Blush */}
      {[
        { position: [-1.2, 0, 0.8] },
        { position: [1.2, 0, 0.8] },
      ].map((blush, i) => (
        <mesh key={`blush-${i}`} position={blush.position}>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshPhongMaterial color={0xfca5a5} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
};

const AvatarScene = ({ mood = 'neutral' }) => {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} intensity={0.3} />
      <AnimatedAvatar mood={mood} />
    </Canvas>
  );
};

export default function AnimatedAvatarComponent({ mood = 'neutral' }) {
  return (
    <motion.div
      style={{
        width: '100%',
        height: '300px',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '2px solid rgba(124, 58, 237, 0.3)',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <AvatarScene mood={mood} />
    </motion.div>
  );
}
