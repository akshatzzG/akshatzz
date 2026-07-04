import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { ChevronDown, Github, Linkedin, Twitter } from 'lucide-react';
import FluidBackground from '@/components/three/FluidBackground';
import { IcosahedronWireframe } from '@/components/three/HeroScene';
import { useMousePosition } from '@/hooks/useMousePosition';

const roles = [
  'AI Product Engineer',
  'MERN Developer',
  'Automation Builder',
  'Freelancer',
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const mousePosition = useMousePosition();
  const containerRef = useRef<HTMLDivElement>(null);

  // Typing effect for role rotation
  useEffect(() => {
    const role = roles[currentRole];
    let index = 0;
    let isDeleting = false;

    const typeInterval = setInterval(() => {
      if (!isDeleting) {
        setDisplayText(role.slice(0, index + 1));
        index++;
        if (index === role.length) {
          isDeleting = true;
          setTimeout(() => {}, 2000);
        }
      } else {
        setDisplayText(role.slice(0, index - 1));
        index--;
        if (index === 0) {
          isDeleting = false;
          setCurrentRole((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearInterval(typeInterval);
  }, [currentRole]);

  const scrollToNext = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 3D Background Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 60 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <FluidBackground />
          <IcosahedronWireframe
            mousePosition={{
              x: mousePosition.normalizedX,
              y: mousePosition.normalizedY,
            }}
          />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding w-full max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* Terminal Window */}
          <motion.div
            className="terminal-window w-full max-w-lg mb-8"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Window Header */}
            <div className="terminal-header">
              <div className="terminal-dot terminal-dot-red" />
              <div className="terminal-dot terminal-dot-yellow" />
              <div className="terminal-dot terminal-dot-green" />
              <span className="ml-2 text-xs font-mono text-white/50">initialize_portfolio.sh</span>
            </div>

            {/* Window Content */}
            <div className="p-6 sm:p-8">
              <div className="font-mono text-sm text-left space-y-3">
                <div className="text-white/50">
                  <span className="text-neon">$</span> whoami
                </div>
                <div className="text-white">
                  <span className="text-neon">&gt;</span> AI Product Engineer
                </div>
                <div className="text-white/50">
                  <span className="text-neon">$</span> cat role.txt
                </div>
                <div className="text-white min-h-[1.5em]">
                  <span className="text-neon">&gt;</span>{' '}
                  <span className="text-neon">{displayText}</span>
                  <span className="animate-blink border-r-2 border-neon ml-0.5" />
                </div>
                <div className="text-white/50 pt-2">
                  <span className="text-neon">$</span> npm run build-future
                </div>
                <div className="text-white/70">
                  <span className="text-green-500">✓</span> Initializing AI modules...
                  <br />
                  <span className="text-green-500">✓</span> Loading automation tools...
                  <br />
                  <span className="text-green-500">✓</span> Ready to ship.
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="heading-xl text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Building the{' '}
            <span className="text-neon neon-text">Future</span>
            <br />
            with Code
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="body-text max-w-xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            I engineer AI-powered products, automate business workflows, and ship
            full-stack MERN applications for startups and SMBs.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="
                px-6 py-3 font-mono text-sm
                bg-neon text-dark-deeper font-semibold
                hover:shadow-neon-lg hover:scale-105
                transition-all duration-300 rounded-lg
              "
            >
              ./view_projects.sh
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="
                px-6 py-3 font-mono text-sm
                border border-neon/50 text-neon
                hover:bg-neon/10 hover:shadow-neon
                transition-all duration-300 rounded-lg
              "
            >
              ./hire_me.sh
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            {[
              { icon: Github, label: 'GitHub', href: '#' },
              { icon: Linkedin, label: 'LinkedIn', href: '#' },
              { icon: Twitter, label: 'Twitter', href: '#' },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                className="
                  p-2.5 rounded-lg text-white/50
                  hover:text-neon hover:bg-neon-dim
                  transition-all duration-300
                "
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40 hover:text-neon transition-colors"
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-xs font-mono">[ SCROLL ]</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>

      {/* Gradient Overlay at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-deeper to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
