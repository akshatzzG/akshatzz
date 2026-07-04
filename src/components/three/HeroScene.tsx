import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroSceneProps {
  mousePosition: { x: number; y: number };
}

export function IcosahedronWireframe({ mousePosition }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Create particles around the icosahedron
  const particleCount = 200;
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 2.5 + Math.random() * 2;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      // Smooth mouse parallax
      groupRef.current.rotation.y += (mousePosition.x * 0.3 - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-mousePosition.y * 0.2 - groupRef.current.rotation.x) * 0.05;
    }

    if (meshRef.current) {
      // Continuous rotation
      meshRef.current.rotation.y = time * 0.15;
      meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.2;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.05;
      particlesRef.current.rotation.x = time * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Icosahedron Wireframe */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 1]} />
        <meshBasicMaterial
          color="#00FF41"
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Inner solid icosahedron */}
      <mesh scale={0.7}>
        <icosahedronGeometry args={[2, 0]} />
        <meshBasicMaterial
          color="#00FF41"
          transparent
          opacity={0.1}
        />
      </mesh>

      {/* Outer wireframe sphere */}
      <mesh>
        <sphereGeometry args={[3.5, 16, 16]} />
        <meshBasicMaterial
          color="#00FF41"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00FF41"
          size={0.03}
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function FloatingNodes({ mousePosition }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const nodesCount = 12;

  const nodes = useMemo(() => {
    return Array.from({ length: nodesCount }, (_, i) => {
      const angle = (i / nodesCount) * Math.PI * 2;
      const radius = 3;
      return {
        position: [
          Math.cos(angle) * radius,
          Math.sin(angle) * radius * 0.5,
          Math.sin(angle) * radius,
        ] as [number, number, number],
        angle,
        speed: 0.5 + Math.random() * 0.5,
      };
    });
  }, []);

  const nodeRefs = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y += (mousePosition.x * 0.2 - groupRef.current.rotation.y) * 0.03;
      groupRef.current.rotation.x += (-mousePosition.y * 0.15 - groupRef.current.rotation.x) * 0.03;
    }

    nodeRefs.current.forEach((node, i) => {
      if (node) {
        const nodeData = nodes[i];
        const t = time * nodeData.speed + nodeData.angle;
        node.position.x = Math.cos(t) * 3;
        node.position.y = Math.sin(t * 1.3) * 1.5;
        node.position.z = Math.sin(t) * 3;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Central hub */}
      <mesh>
        <octahedronGeometry args={[0.5, 0]} />
        <meshBasicMaterial color="#00FF41" transparent opacity={0.8} />
      </mesh>

      {/* Orbiting nodes */}
      {nodes.map((node, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) nodeRefs.current[i] = el;
          }}
          position={node.position}
        >
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshBasicMaterial color="#00FF41" transparent opacity={0.7} />
        </mesh>
      ))}

      {/* Connection lines */}
      <lineSegments>
        <edgesGeometry args={[new THREE.IcosahedronGeometry(3, 1)]} />
        <lineBasicMaterial color="#00FF41" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}
