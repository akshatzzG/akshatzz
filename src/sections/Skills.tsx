import { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useInView } from '@/hooks/useScrollProgress';
import SkillOrbit from '@/components/three/SkillOrbit';

const skillCategories = [
  {
    name: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Three.js', level: 75 },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', level: 93 },
      { name: 'Express.js', level: 90 },
      { name: 'MongoDB', level: 88 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'GraphQL', level: 78 },
    ],
  },
  {
    name: 'AI / Automation',
    skills: [
      { name: 'OpenAI API', level: 92 },
      { name: 'n8n', level: 90 },
      { name: 'LangChain', level: 82 },
      { name: 'Python', level: 85 },
      { name: 'WhatsApp API', level: 88 },
    ],
  },
  {
    name: 'DevOps / Tools',
    skills: [
      { name: 'Docker', level: 80 },
      { name: 'AWS', level: 75 },
      { name: 'Git', level: 92 },
      { name: 'Vercel', level: 90 },
      { name: 'Linux', level: 85 },
    ],
  },
];

export default function Skills() {
  const { ref: sectionRef, isInView } = useInView(0.15);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen py-24 lg:py-32 bg-dark-deeper overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-deeper via-dark to-dark-deeper" />

      <div className="relative z-10 section-padding max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            className="flex items-center justify-center gap-3 mb-6"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="h-px w-8 bg-neon" />
            <span className="text-neon font-mono text-sm">tech.stack</span>
            <div className="h-px w-8 bg-neon" />
          </motion.div>

          <motion.h2
            className="heading-lg text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Skills & <span className="text-neon">Tech Stack</span>
          </motion.h2>

          <motion.p
            className="body-text max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            The tools and technologies I use to build AI-powered products,
            automate workflows, and ship full-stack applications.
          </motion.p>
        </div>

        {/* 3D Orbit Ring - Desktop Only */}
        <motion.div
          className="hidden lg:block h-[400px] mb-16 relative"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Canvas
            camera={{ position: [0, 0, 8], fov: 50 }}
            dpr={[1, 1.5]}
          >
            <Suspense fallback={null}>
              <SkillOrbit />
            </Suspense>
          </Canvas>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid lg:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.name}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + catIndex * 0.1 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
                <h3 className="text-white font-heading font-semibold text-lg">
                  {category.name}
                </h3>
                <div className="flex-1 h-px bg-dark-border" />
                <span className="text-neon font-mono text-xs">
                  {String(catIndex + 1).padStart(2, '0')}/04
                </span>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-white/80 text-sm font-medium">
                        {skill.name}
                      </span>
                      <span className="text-neon font-mono text-xs">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-neon/50 to-neon rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{
                          duration: 1,
                          delay: 0.5 + catIndex * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Tags */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {[
            'React', 'Node.js', 'MongoDB', 'Express', 'TypeScript',
            'Python', 'OpenAI', 'n8n', 'Next.js', 'Tailwind',
            'Docker', 'AWS', 'Git', 'GraphQL', 'WhatsApp API',
            'LangChain', 'PostgreSQL', 'Three.js',
          ].map((tag) => (
            <span key={tag} className="code-tag">
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
