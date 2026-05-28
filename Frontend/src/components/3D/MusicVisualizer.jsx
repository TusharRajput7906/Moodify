import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const VisualizerBars = () => {
  const groupRef = useRef(null);
  const barsRef = useRef([]);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);

  useEffect(() => {
    // Create bars
    if (groupRef.current) {
      const numBars = 64;
      const barGeometry = new THREE.BoxGeometry(0.3, 1, 0.3);
      const barMaterial = new THREE.MeshPhongMaterial({
        color: new THREE.Color().setHSL(Math.random(), 1, 0.5),
        emissive: new THREE.Color().setHSL(Math.random(), 1, 0.3),
      });

      for (let i = 0; i < numBars; i++) {
        const bar = new THREE.Mesh(barGeometry, barMaterial.clone());
        const angle = (i / numBars) * Math.PI * 2;
        bar.position.x = Math.cos(angle) * 5;
        bar.position.z = Math.sin(angle) * 5;
        bar.rotation.order = 'YXZ';
        bar.lookAt(0, 0, 0);
        bar.scale.y = 0.2;
        groupRef.current.add(bar);
        barsRef.current.push(bar);
      }
    }
  }, []);

  useFrame(() => {
    if (barsRef.current.length === 0) return;

    barsRef.current.forEach((bar, index) => {
      const value = Math.random() * 2; // Simulated audio data
      bar.scale.y = Math.max(0.2, value);
      bar.material.emissive.setHSL(
        (index / barsRef.current.length + Date.now() / 5000) % 1,
        1,
        0.5
      );
    });

    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <torusGeometry args={[5.5, 0.2, 16, 100]} />
        <meshPhongMaterial
          color={0x7c3aed}
          emissive={0x6d28d9}
          wireframe={false}
        />
      </mesh>
    </group>
  );
};

export default function MusicVisualizer() {
  return (
    <div style={{ width: '100%', height: '300px', borderRadius: '12px', overflow: 'hidden' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <VisualizerBars />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
      </Canvas>
    </div>
  );
}
