import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { HomeContent } from '../../content/homeContent';
import BrandSymbol from '../BrandSymbol';
import DoorGlyph from './DoorGlyph';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SynergyDiagramProps {
  content: HomeContent['synergy'];
}

export function SynergyDiagram({ content }: SynergyDiagramProps) {
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) {
        return;
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const spokes = scope.querySelectorAll<SVGElement>('.synergy-spoke');
      gsap.set(spokes, { strokeDasharray: 1, strokeDashoffset: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: 'top 80%',
          once: true,
        },
        defaults: { ease: 'power2.out' },
      });

      tl.from('.synergy-center', { opacity: 0, scale: 0.92, duration: 0.6 })
        .to(
          '.synergy-spoke',
          { strokeDashoffset: 0, duration: 0.9, stagger: 0.15 },
          '-=0.25',
        )
        .from(
          '.synergy-node',
          { opacity: 0, y: 14, scale: 0.96, duration: 0.55, stagger: 0.12 },
          '-=0.7',
        )
        .from(
          '.synergy-arc',
          { opacity: 0, duration: 0.8, stagger: 0.15 },
          '-=0.3',
        )
        .from(
          '.synergy-link',
          { opacity: 0, y: 8, duration: 0.5, stagger: 0.1 },
          '-=0.55',
        )
        .from('.synergy-caption', { opacity: 0, y: 10, duration: 0.55 }, '-=0.2');
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className="synergy-diagram">
      <div className="synergy-stage">
        <svg
          className="synergy-lines"
          viewBox="0 0 880 520"
          preserveAspectRatio="none"
          role="img"
          aria-label={content.ariaLabel}
        >
          <line className="synergy-spoke" x1="440" y1="260" x2="440" y2="64" pathLength={1} />
          <line className="synergy-spoke" x1="440" y1="260" x2="744" y2="392" pathLength={1} />
          <line className="synergy-spoke" x1="440" y1="260" x2="136" y2="392" pathLength={1} />
          <circle className="synergy-ring synergy-ring-inner" cx="440" cy="260" r="78" />
          <circle className="synergy-ring synergy-ring-outer" cx="440" cy="260" r="92" />
          <path className="synergy-arc" d="M 470 56 Q 720 120 754 360" />
          <path className="synergy-arc" d="M 716 412 Q 440 510 164 412" />
          <path className="synergy-arc" d="M 126 360 Q 160 120 410 56" />
        </svg>

        <div className="synergy-center">
          <BrandSymbol variant="portal" />
          <strong>{content.center}</strong>
        </div>

        {content.nodes.map((node, index) => (
          <div className={`synergy-node synergy-node-${index + 1}`} key={node.verb}>
            <DoorGlyph />
            <strong>{node.verb}</strong>
            <p>{node.note}</p>
          </div>
        ))}

        {content.links.map((link, index) => (
          <p className={`synergy-link synergy-link-${index + 1}`} key={link}>
            {link}
          </p>
        ))}
      </div>

      <p className="synergy-caption">{content.caption}</p>
    </div>
  );
}

export default SynergyDiagram;
