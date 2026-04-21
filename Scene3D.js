import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function DataOrb() {
  const mesh = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    mesh.current.rotation.x = t * 0.12;
    mesh.current.rotation.y = t * 0.18;
    ring1.current.rotation.z = t * 0.3;
    ring1.current.rotation.x = Math.PI / 3 + t * 0.05;
    ring2.current.rotation.y = t * -0.2;
    ring2.current.rotation.z = t * 0.1;
    ring3.current.rotation.x = t * 0.15;
    ring3.current.rotation.y = Math.PI / 4 + t * -0.08;
  });

  return (
    <group>
      <Float speed={1.5} floatIntensity={0.5}>
        <Sphere ref={mesh} args={[1.3, 128, 128]}>
          <MeshDistortMaterial
            color="#ff6b00"
            distort={0.4}
            speed={2.5}
            roughness={0.1}
            metalness={1}
            transparent
            opacity={0.9}
            envMapIntensity={3}
          />
        </Sphere>
      </Float>

      <mesh ref={ring1}>
        <torusGeometry args={[2.1, 0.006, 16, 200]} />
        <meshStandardMaterial color="#ff6b00" emissive="#ff6b00" emissiveIntensity={1.5} transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[2.6, 0.004, 16, 200]} />
        <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={1} transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[3.1, 0.003, 16, 200]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={0.8} transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function NodeParticles() {
  const count = 300;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const ref = useRef();
  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * 0.04;
    ref.current.rotation.x = clock.elapsedTime * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#ff6b00" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function Orbiter({ radius, speed, size, color, offset = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + offset;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 0.7) * radius * 0.3,
      Math.sin(t) * radius
    );
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} />
    </mesh>
  );
}

export default function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 55 }} gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
      <ambientLight intensity={0.2} />
      <pointLight position={[8, 8, 8]} intensity={2} color="#ff6b00" />
      <pointLight position={[-8, -8, -8]} intensity={1} color="#ffaa00" />
      <pointLight position={[0, 10, -5]} intensity={1.5} color="#ff4444" />

      <Stars radius={60} depth={60} count={4000} factor={2.5} saturation={0.3} fade speed={0.8} />
      <NodeParticles />
      <DataOrb />
      <Orbiter radius={2.3} speed={0.7} size={0.09} color="#ffaa00" offset={0} />
      <Orbiter radius={2.7} speed={-0.5} size={0.06} color="#ff4444" offset={2} />
      <Orbiter radius={3.3} speed={0.35} size={0.08} color="#ffffff" offset={4} />
    </Canvas>
  );
}
