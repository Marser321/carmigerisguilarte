import { motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';

const WORDS = ['ORDENAR', 'PLANIFICAR', 'DECIDIR', 'PROTEGER'];

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const completedRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const complete = useCallback(() => {
    if (completedRef.current) {
      return;
    }

    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const safetyTimer = window.setTimeout(complete, shouldReduceMotion ? 420 : 3200);
    return () => window.clearTimeout(safetyTimer);
  }, [complete, shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) {
      const timer = window.setTimeout(complete, 180);
      return () => window.clearTimeout(timer);
    }

    if (index === WORDS.length - 1) {
      const timer = window.setTimeout(complete, 800);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setIndex((currentIndex) => currentIndex + 1);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [complete, index, shouldReduceMotion]);

  return (
    <motion.div
      className="preloader"
      style={{ background: 'transparent' }}
      exit={{
        opacity: shouldReduceMotion ? 0 : 1,
        transition: { duration: 0.95 }
      }}
    >
      {/* Cinematic Split panels */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            className="preloader-panel preloader-panel-left"
            initial={{ x: 0 }}
            exit={{
              x: '-100%',
              transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
            }}
          />
          <motion.div
            className="preloader-panel preloader-panel-middle"
            initial={{ y: 0 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.05 }
            }}
          />
          <motion.div
            className="preloader-panel preloader-panel-right"
            initial={{ x: 0 }}
            exit={{
              x: '100%',
              transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
            }}
          />
        </>
      )}

      {/* Fallback for reduced motion */}
      {shouldReduceMotion && (
        <div className="preloader-fallback-bg" />
      )}

      <motion.div
        className="preloader-content-wrap"
        exit={{
          opacity: 0,
          scale: 0.94,
          transition: { duration: 0.38, ease: 'easeIn' }
        }}
      >
        <div className="preloader-word-wrap">
          <motion.h1
            key={WORDS[index]}
            initial={shouldReduceMotion ? false : { y: 42, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { y: -42, opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.215, 0.61, 0.355, 1] }}
          >
            {WORDS[index]}
          </motion.h1>
        </div>

        <div className="preloader-track" aria-hidden="true">
          <motion.div
            className="preloader-progress"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: (index + 1) / WORDS.length }}
            transition={{ duration: 0.42, ease: 'easeOut' }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Preloader;
