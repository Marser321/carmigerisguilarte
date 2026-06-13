import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (prefersReducedMotion) {
        return;
      }

      const lowPower =
        window.matchMedia('(pointer: coarse)').matches ||
        (navigator.hardwareConcurrency ?? 8) <= 4;

      if (lowPower) {
        return;
      }

      const lenis = new Lenis({
        duration: 0.72,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.15,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      const updatePhysics = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updatePhysics);

      return () => {
        lenis.off('scroll', ScrollTrigger.update);
        lenis.destroy();
        lenisRef.current = null;
        gsap.ticker.remove(updatePhysics);
        ScrollTrigger.refresh();
      };
    },
    { dependencies: [] },
  );

  return <>{children}</>;
}

export default SmoothScroll;
