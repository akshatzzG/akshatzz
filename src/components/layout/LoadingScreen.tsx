import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800);
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  const clampedProgress = Math.min(progress, 100);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-dark-deeper"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col items-center gap-8">
            {/* Terminal Window */}
            <motion.div
              className="terminal-window w-80 sm:w-96"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Window Header */}
              <div className="terminal-header">
                <div className="terminal-dot terminal-dot-red" />
                <div className="terminal-dot terminal-dot-yellow" />
                <div className="terminal-dot terminal-dot-green" />
                <span className="ml-2 text-xs font-mono text-white/50">sys.init</span>
              </div>

              {/* Window Content */}
              <div className="p-6 font-mono text-sm">
                <div className="text-white/50 mb-2">$ loading modules...</div>
                <div className="space-y-1">
                  {[
                    'core.system',
                    'three.js.renderer',
                    'gsap.animator',
                    'react.components',
                    'portfolio.assets',
                  ].map((module, i) => (
                    <motion.div
                      key={module}
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{
                        opacity: clampedProgress > (i + 1) * 18 ? 1 : 0.3,
                        x: 0,
                      }}
                    >
                      <span className="text-neon">
                        {clampedProgress > (i + 1) * 18 ? '✓' : '○'}
                      </span>
                      <span className={clampedProgress > (i + 1) * 18 ? 'text-white' : 'text-white/30'}>
                        {module}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-white/50 mb-1">
                    <span>progress</span>
                    <span className="text-neon">{Math.floor(clampedProgress)}%</span>
                  </div>
                  <div className="h-1 bg-dark-border rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-neon rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${clampedProgress}%` }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>
                </div>

                {/* Typing effect */}
                <motion.div
                  className="mt-4 text-neon"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  _
                </motion.div>
              </div>
            </motion.div>

            {/* Logo/Initials */}
            <motion.div
              className="text-6xl font-heading font-bold text-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              A<span className="text-neon">I</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
