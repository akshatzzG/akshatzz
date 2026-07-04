import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface Skill {
  name: string;
  icon: string;
  category: string;
}

const skills: Skill[] = [
  { name: 'React', icon: '⚛', category: 'Frontend' },
  { name: 'Node.js', icon: '⬢', category: 'Backend' },
  { name: 'MongoDB', icon: '🍃', category: 'Database' },
  { name: 'Express', icon: '◆', category: 'Backend' },
  { name: 'TypeScript', icon: '◈', category: 'Frontend' },
  { name: 'Python', icon: '🐍', category: 'AI/ML' },
  { name: 'OpenAI', icon: '◇', category: 'AI/ML' },
  { name: 'n8n', icon: '◎', category: 'Automation' },
  { name: 'Tailwind', icon: '◎', category: 'Frontend' },
  { name: 'Next.js', icon: '▲', category: 'Frontend' },
  { name: 'Docker', icon: '🐳', category: 'DevOps' },
  { name: 'AWS', icon: '☁', category: 'DevOps' },
];

export default function SkillOrbit() {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useFrame((state) => {
    if (groupRef.current && !isPaused) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  const radius = 3.5;
  const skillsPerOrbit = skills.length;

  return (
    <group ref={groupRef}>
      {/* Orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.01, 16, 100]} />
        <meshBasicMaterial color="#00FF41" transparent opacity={0.2} />
      </mesh>

      {/* Second orbit ring (tilted) */}
      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[radius * 0.8, 0.008, 16, 100]} />
        <meshBasicMaterial color="#00FF41" transparent opacity={0.1} />
      </mesh>

      {/* Skill nodes */}
      {skills.map((skill, i) => {
        const angle = (i / skillsPerOrbit) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle * 1.5) * 0.8;
        const z = Math.sin(angle) * radius;

        const isHovered = hoveredIndex === i;

        return (
          <group
            key={skill.name}
            position={[x, y, z]}
            onPointerEnter={() => {
              setHoveredIndex(i);
              setIsPaused(true);
            }}
            onPointerLeave={() => {
              setHoveredIndex(null);
              setIsPaused(false);
            }}
          >
            {/* Glow sphere behind */}
            <mesh>
              <sphereGeometry args={[isHovered ? 0.35 : 0.25, 16, 16]} />
              <meshBasicMaterial
                color="#00FF41"
                transparent
                opacity={isHovered ? 0.3 : 0.15}
              />
            </mesh>

            {/* HTML Label */}
            <Html
              center
              distanceFactor={8}
              style={{
                transition: 'all 0.3s ease',
                transform: `scale(${isHovered ? 1.2 : 1})`,
              }}
            >
              <div
                className={`
                  flex flex-col items-center gap-1 px-3 py-2 rounded-lg
                  backdrop-blur-md border transition-all duration-300 cursor-pointer
                  ${isHovered
                    ? 'bg-neon-dim border-neon shadow-neon scale-110'
                    : 'bg-dark-card/80 border-dark-border/50'
                  }
                `}
              >
                <span className="text-lg">{skill.icon}</span>
                <span className={`
                  text-xs font-mono whitespace-nowrap
                  ${isHovered ? 'text-neon' : 'text-white/70'}
                `}>
                  {skill.name}
                </span>
                <span className="text-[10px] font-mono text-white/40">
                  {skill.category}
                </span>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
