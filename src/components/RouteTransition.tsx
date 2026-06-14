import type { CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { RouteId } from '../content/siteContent';
import BrandSymbol from './BrandSymbol';

export type RouteTransitionPhase = 'closing' | 'opening';

interface RouteTransitionProps {
  label: string;
  routeName: string;
  routeId: RouteId | null;
  phase: RouteTransitionPhase | null;
}

const doorAccents: Record<RouteId, { accent: string; glow: string }> = {
  home: { accent: 'rgba(244, 229, 188, 0.78)', glow: 'rgba(244, 229, 188, 0.16)' },
  finanzas: { accent: 'rgba(244, 229, 188, 0.82)', glow: 'rgba(244, 229, 188, 0.18)' },
  realEstate: { accent: 'rgba(181, 128, 84, 0.85)', glow: 'rgba(181, 128, 84, 0.2)' },
  seguros: { accent: 'rgba(20, 184, 166, 0.78)', glow: 'rgba(20, 184, 166, 0.18)' },
  contigoPlus: { accent: 'rgba(20, 184, 166, 0.9)', glow: 'rgba(20, 184, 166, 0.22)' },
};

const closeEase = [0.25, 1, 0.5, 1] as const;
const openEase = [0.22, 1, 0.36, 1] as const;

export function RouteTransition({ label, routeName, routeId, phase }: RouteTransitionProps) {
  const shouldReduceMotion = useReducedMotion();
  const tone = doorAccents[routeId ?? 'home'];
  const closing = phase === 'closing';

  return (
    <AnimatePresence>
      {phase ? (
        <motion.div
          aria-live="polite"
          aria-label={label}
          className={`route-transition route-transition-${phase}${
            shouldReduceMotion ? ' route-transition-reduced' : ''
          }`}
          style={{ '--door-accent': tone.accent, '--door-glow': tone.glow } as CSSProperties}
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.12 : 0.14 }}
        >
          {shouldReduceMotion ? (
            <motion.span
              className="route-transition-soft-fade"
              initial={{ opacity: 0 }}
              animate={{ opacity: closing ? 0.72 : 0 }}
              transition={{ duration: 0.12 }}
            />
          ) : (
            <div className="route-transition-doors" aria-hidden="true">
              <motion.span
                className="door-leaf door-leaf-left"
                style={{ willChange: 'transform' }}
                initial={{ x: closing ? '-101%' : '0%', opacity: closing ? 0.96 : 1 }}
                animate={{ x: closing ? '0%' : '-101%', opacity: closing ? 1 : 0.96 }}
                transition={{
                  duration: closing ? 0.28 : 0.36,
                  ease: closing ? closeEase : openEase,
                  delay: closing ? 0 : 0.02,
                }}
              >
                <span className="door-arch-half" />
              </motion.span>
              <motion.span
                className="door-leaf door-leaf-right"
                style={{ willChange: 'transform' }}
                initial={{ x: closing ? '101%' : '0%', opacity: closing ? 0.96 : 1 }}
                animate={{ x: closing ? '0%' : '101%', opacity: closing ? 1 : 0.96 }}
                transition={{
                  duration: closing ? 0.28 : 0.36,
                  ease: closing ? closeEase : openEase,
                  delay: closing ? 0 : 0.02,
                }}
              >
                <span className="door-arch-half" />
              </motion.span>
              <motion.span
                className="door-seam"
                initial={{ opacity: closing ? 0 : 1 }}
                animate={{ opacity: closing ? 1 : 0 }}
                transition={
                  closing
                    ? { delay: 0.18, duration: 0.1, ease: 'easeOut' }
                    : { duration: 0.14, ease: 'easeIn' }
                }
              />
              <span className="door-grain" />
            </div>
          )}

          <motion.div
            className="route-transition-center"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10, scale: shouldReduceMotion ? 1 : 0.98 }}
            animate={{
              opacity: closing ? 1 : 0,
              scale: closing ? 1 : 0.99,
              y: closing || shouldReduceMotion ? 0 : -8,
            }}
            transition={{
              duration: shouldReduceMotion ? 0.1 : closing ? 0.16 : 0.12,
              delay: shouldReduceMotion || !closing ? 0 : 0.05,
              ease: 'easeOut',
            }}
          >
            <BrandSymbol variant="transition" />
            {routeName ? <span className="route-transition-route">{routeName}</span> : null}
            <span className="route-transition-word">{label}</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default RouteTransition;
