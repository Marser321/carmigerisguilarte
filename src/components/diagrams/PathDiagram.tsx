import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { PathDiagramContent, RouteId } from '../../content/siteContent';
import DoorGlyph from './DoorGlyph';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PathDiagramProps {
  routeId: RouteId;
  content: PathDiagramContent;
}

export function PathDiagram({ routeId, content }: PathDiagramProps) {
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

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: 'top 80%',
          once: true,
        },
        defaults: { ease: 'power2.out' },
      });

      tl.from('.path-step', { opacity: 0, y: 14, duration: 0.5, stagger: 0.16 })
        .from(
          '.path-track-segment',
          { opacity: 0, duration: 0.7, stagger: 0.18 },
          '-=0.6',
        )
        .from('.path-track-dot', { opacity: 0, scale: 0, duration: 0.3, stagger: 0.18 }, '-=0.7')
        .from('.path-diagram-note', { opacity: 0, y: 8, duration: 0.5 }, '-=0.2');
    },
    { scope: scopeRef },
  );

  return (
    <div ref={scopeRef} className={`path-diagram path-diagram-${routeId}`}>
      <div className="path-diagram-stage">
        <svg
          className="path-diagram-track"
          viewBox="0 0 600 44"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line className="path-track-segment" x1="118" y1="22" x2="282" y2="22" />
          <line className="path-track-segment" x1="318" y1="22" x2="482" y2="22" />
          <circle className="path-track-dot" cx="200" cy="22" r="3" />
          <circle className="path-track-dot" cx="400" cy="22" r="3" />
        </svg>

        <ol className="path-diagram-steps">
          {content.steps.map((step, index) => (
            <li
              className={`path-step${
                index === content.steps.length - 1 ? ' path-step-final' : ''
              }`}
              key={step.label}
            >
              <span className="path-step-glyph">
                <DoorGlyph />
              </span>
              <strong>{step.label}</strong>
              <span className="path-step-caption">{step.caption}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="path-diagram-note">{content.note}</p>
    </div>
  );
}

export default PathDiagram;
