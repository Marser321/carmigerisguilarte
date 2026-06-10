import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WORDS = ["ORDENAR", "PLANIFICAR", "ADQUIRIR", "PROTEGER"];

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index === WORDS.length - 1) {
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 600);

    return () => clearTimeout(timer);
  }, [index, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 0 }}
        exit={{ 
          y: '-100vh',
          transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }
        }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: '#0c0f17',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          flexDirection: 'column',
          gap: '24px'
        }}
      >
        <div style={{ overflow: 'hidden', height: '60px', display: 'flex', alignItems: 'center' }}>
          <motion.h1
            key={WORDS[index]}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] }}
            style={{
              fontSize: '2.5rem',
              fontWeight: 400,
              letterSpacing: '0.15em',
              fontFamily: "var(--font-heading)",
              color: 'var(--accent-gold, #d4af37)',
              margin: 0
            }}
          >
            {WORDS[index]}
          </motion.h1>
        </div>

        {/* Barra de Progreso Sutil */}
        <div 
          style={{
            width: '180px',
            height: '1px',
            background: 'rgba(255, 255, 255, 0.1)',
            position: 'relative',
            borderRadius: '1px'
          }}
        >
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${((index + 1) / WORDS.length) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: 'var(--accent-gold, #d4af37)',
              position: 'absolute',
              left: 0,
              top: 0
            }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
export default Preloader;
