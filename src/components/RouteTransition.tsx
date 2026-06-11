import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import BrandSymbol from './BrandSymbol';

export type RouteTransitionPhase = 'closing' | 'opening';

interface RouteTransitionProps {
  label: string;
  phase: RouteTransitionPhase | null;
}

const panelOffsets = [
  { className: 'route-transition-panel-left', hidden: { x: '-100%', scaleX: 1 }, origin: 'right center' },
  { className: 'route-transition-panel-middle', hidden: { x: '0%', scaleX: 0.05 }, origin: 'center center' },
  { className: 'route-transition-panel-right', hidden: { x: '100%', scaleX: 1 }, origin: 'left center' },
] as const;

export function RouteTransition({ label, phase }: RouteTransitionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {phase ? (
        <motion.div
          aria-live="polite"
          aria-label={label}
          className={`route-transition route-transition-${phase}${
            shouldReduceMotion ? ' route-transition-reduced' : ''
          }`}
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.12 : 0.18 }}
        >
          {shouldReduceMotion ? (
            <motion.span
              className="route-transition-soft-fade"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'closing' ? 0.72 : 0 }}
              transition={{ duration: 0.12 }}
            />
          ) : (
            <div className="route-transition-panels" aria-hidden="true">
              {panelOffsets.map((panel, index) => {
                const target = phase === 'closing' ? { x: '0%', scaleX: 1 } : panel.hidden;

                return (
                  <motion.span
                    key={panel.className}
                    className={`route-transition-panel ${panel.className}`}
                    initial={phase === 'closing' ? panel.hidden : { x: '0%', scaleX: 1 }}
                    animate={target}
                    style={{ transformOrigin: panel.origin }}
                    transition={{
                      duration: phase === 'closing' ? 0.46 : 0.62,
                      ease: [0.76, 0, 0.24, 1],
                      delay: phase === 'closing' ? index * 0.035 : (2 - index) * 0.035,
                    }}
                  />
                );
              })}
            </div>
          )}

          <motion.div
            className="route-transition-center"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18, scale: shouldReduceMotion ? 1 : 0.96 }}
            animate={{
              opacity: phase === 'closing' ? 1 : 0,
              scale: phase === 'closing' ? 1 : 0.98,
              y: phase === 'closing' || shouldReduceMotion ? 0 : -16,
            }}
            transition={{ duration: shouldReduceMotion ? 0.12 : 0.28, ease: 'easeOut' }}
          >
            <BrandSymbol variant="transition" />
            <span className="route-transition-word">{label}</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default RouteTransition;
