import { useState, useEffect, useRef, useCallback } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: boolean;
  duration?: number;
  as?: 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'p';
}

export default function ScrambleText({
  text,
  className = '',
  trigger = true,
  duration = 1500,
  as: Component = 'span',
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [hasAnimated, setHasAnimated] = useState(false);
  const frameRef = useRef<number>(0);

  const scramble = useCallback(() => {
    const length = text.length;
    const startTime = Date.now();
    const endTime = startTime + duration;

    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);

      let result = '';
      for (let i = 0; i < length; i++) {
        if (text[i] === ' ') {
          result += ' ';
        } else if (i / length < progress) {
          result += text[i];
        } else {
          result += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplayText(result);

      if (now < endTime) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  }, [text, duration]);

  useEffect(() => {
    if (trigger && !hasAnimated) {
      setHasAnimated(true);
      scramble();
    }

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [trigger, hasAnimated, scramble]);

  return (
    <Component className={className}>
      {displayText}
    </Component>
  );
}

// Hook version for scroll-triggered scramble
export function useScrambleOnScroll(text: string, duration: number = 1500) {
  const [displayText, setDisplayText] = useState(text);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const length = text.length;
          const startTime = Date.now();
          const endTime = startTime + duration;

          const animate = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);

            let result = '';
            for (let i = 0; i < length; i++) {
              if (text[i] === ' ') {
                result += ' ';
              } else if (i / length < progress) {
                result += text[i];
              } else {
                result += CHARS[Math.floor(Math.random() * CHARS.length)];
              }
            }

            setDisplayText(result);

            if (now < endTime) {
              frameRef.current = requestAnimationFrame(animate);
            } else {
              setDisplayText(text);
            }
          };

          frameRef.current = requestAnimationFrame(animate);
          observer.unobserve(element);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [text, duration, hasAnimated]);

  return { ref, displayText };
}
