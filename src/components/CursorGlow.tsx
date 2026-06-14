import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const glow = glowRef.current;

    if (!enabled || !glow) {
      return;
    }

    const xTo = gsap.quickTo(glow, 'x', { duration: 0.32, ease: 'power2.out' });
    const yTo = gsap.quickTo(glow, 'y', { duration: 0.32, ease: 'power2.out' });
    let visible = false;

    const handleMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);

      if (!visible) {
        visible = true;
        gsap.to(glow, { opacity: 1, duration: 0.36, overwrite: 'auto' });
      }
    };

    const handleLeave = () => {
      visible = false;
      gsap.to(glow, { opacity: 0, duration: 0.24, overwrite: 'auto' });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
      gsap.killTweensOf(glow);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
