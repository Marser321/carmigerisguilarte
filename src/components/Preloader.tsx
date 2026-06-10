import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

const WORDS = ['ORDENAR', 'PLANIFICAR', 'DECIDIR', 'PROTEGER'];

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const timer = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(timer);
    }

    if (index === WORDS.length - 1) {
      const timer = window.setTimeout(onComplete, 700);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setIndex((currentIndex) => currentIndex + 1);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [index, onComplete, shouldReduceMotion]);

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{
        y: shouldReduceMotion ? 0 : '-100vh',
        opacity: shouldReduceMotion ? 0 : 1,
        transition: {
          duration: shouldReduceMotion ? 0.16 : 0.72,
          ease: [0.76, 0, 0.24, 1],
        },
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
  );
}

export default Preloader;
