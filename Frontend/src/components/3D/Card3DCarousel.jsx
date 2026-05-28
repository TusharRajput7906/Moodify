import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Image as ImageImpl } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const CardModel = ({ position, rotation, image, title, onClick }) => {
  const meshRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current && hovered) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation} onClick={onClick}>
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <boxGeometry args={[2, 3, 0.1]} />
        <meshStandardMaterial
          color={hovered ? '#a78bfa' : '#7c3aed'}
          metalness={0.4}
          roughness={0.3}
          emissive={hovered ? '#6d28d9' : '#3d1c8c'}
          emissiveIntensity={hovered ? 0.5 : 0.1}
        />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[1.9, 2.9]} />
        <meshBasicMaterial color={0x08080f} />
      </mesh>
    </group>
  );
};

const Card3DCarousel = ({ songs = [] }) => {
  const groupRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
    }
  });

  const displaySongs = songs.length > 0 ? songs : [
    { id: 1, title: 'Happy Song', posterUrl: 'https://via.placeholder.com/200x300?text=Happy' },
    { id: 2, title: 'Sad Song', posterUrl: 'https://via.placeholder.com/200x300?text=Sad' },
    { id: 3, title: 'Energetic', posterUrl: 'https://via.placeholder.com/200x300?text=Energy' },
  ];

  return (
    <group ref={groupRef}>
      {displaySongs.map((song, index) => {
        const angle = (index / displaySongs.length) * Math.PI * 2;
        const x = Math.cos(angle) * 4;
        const z = Math.sin(angle) * 4;
        return (
          <CardModel
            key={song.id}
            position={[x, 0, z]}
            rotation={[0, -angle, 0]}
            image={song.posterUrl}
            title={song.title}
            onClick={() => setSelectedIndex(index)}
          />
        );
      })}
    </group>
  );
};

export default function Card3DCarousel({ songs = [] }) {
  return (
    <div style={{ width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 10]} intensity={1} color={0x7c3aed} />
        <pointLight position={[-5, -5, -10]} intensity={0.5} color={0xa78bfa} />
        <Card3DCarousel songs={songs} />
        <OrbitControls enableZoom={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
