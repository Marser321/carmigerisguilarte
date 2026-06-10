import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface GlassInsightWindowProps {
  title: string;
  body: string;
}

export function GlassInsightWindow({ title, body }: GlassInsightWindowProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.aside
      className="glass-insight-window"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
    >
      <span className="insight-icon" aria-hidden="true">
        <Sparkles size={16} />
      </span>
      <div>
        <strong>{title}</strong>
        <p>{body}</p>
      </div>
    </motion.aside>
  );
}

export default GlassInsightWindow;
