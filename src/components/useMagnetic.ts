import { useRef, useEffect } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

export function useMagnetic(range = 64, strength = 0.38) {
  const ref = useRef<HTMLElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { type: 'spring', stiffness: 180, damping: 18, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    const currentElement = ref.current;

    const handleMouseMove = (e: MouseEvent) => {
      if (!currentElement) return;

      const rect = currentElement.getBoundingClientRect();
      const elementX = rect.left + rect.width / 2;
      const elementY = rect.top + rect.height / 2;

      const distanceX = e.clientX - elementX;
      const distanceY = e.clientY - elementY;
      const distance = Math.hypot(distanceX, distanceY);

      if (distance < range) {
        // Pull towards mouse coordinates with strength factor
        x.set(distanceX * strength);
        y.set(distanceY * strength);
      } else {
        // Snaps back to center
        x.set(0);
        y.set(0);
      }
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    if (currentElement) {
      currentElement.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (currentElement) {
        currentElement.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [range, strength, x, y]);

  return { ref, x: springX, y: springY };
}
