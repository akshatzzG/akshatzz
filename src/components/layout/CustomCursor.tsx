import { useEffect, useRef, useState } from 'react';
import { useReducedMotion, useIsMobile } from '@/hooks/useReducedMotion';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const trailPos = useRef(Array.from({ length: 5 }, () => ({ x: 0, y: 0 })));
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (prefersReducedMotion || isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (isHidden) setIsHidden(false);
    };

    const handleMouseEnter = () => setIsHidden(false);
    const handleMouseLeave = () => setIsHidden(true);

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]');
      setIsHovering(!!isInteractive);
    };

    const animate = () => {
      // Lerp cursor position
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.15;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.15;

      // Update main cursor
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${cursorPos.current.x - 6}px, ${cursorPos.current.y - 6}px)`;
      }

      // Update trail
      trailPos.current.forEach((pos, i) => {
        const prevPos = i === 0 ? cursorPos.current : trailPos.current[i - 1];
        pos.x += (prevPos.x - pos.x) * (0.1 - i * 0.015);
        pos.y += (prevPos.y - pos.y) * (0.1 - i * 0.015);

        if (trailRefs.current[i]) {
          trailRefs.current[i].style.transform = `translate(${pos.x - 3}px, ${pos.y - 3}px)`;
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleElementHover);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleElementHover);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReducedMotion, isMobile, isHidden]);

  if (prefersReducedMotion || isMobile) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Trail dots */}
      {trailPos.current.map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) trailRefs.current[i] = el;
          }}
          className={`
            absolute top-0 left-0 w-1.5 h-1.5 rounded-full bg-neon/30
            transition-opacity duration-200
            ${isHidden ? 'opacity-0' : 'opacity-100'}
          `}
        />
      ))}

      {/* Main cursor */}
      <div
        ref={cursorRef}
        className={`
          absolute top-0 left-0 w-3 h-3 rounded-full border border-neon
          transition-all duration-200 ease-out
          ${isHidden ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}
          ${isHovering ? 'scale-150 bg-neon/20' : 'bg-transparent'}
          mix-blend-difference
        `}
      />

      {/* Cursor glow */}
      <div
        className={`
          absolute w-8 h-8 rounded-full bg-neon/10 blur-md
          transition-all duration-300 ease-out
          ${isHidden ? 'opacity-0' : 'opacity-100'}
          ${isHovering ? 'scale-200' : 'scale-100'}
        `}
        style={{
          transform: `translate(${cursorPos.current.x - 16}px, ${cursorPos.current.y - 16}px) scale(${isHovering ? 2 : 1})`,
        }}
      />
    </div>
  );
}
