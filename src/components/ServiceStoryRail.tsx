import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ChevronRight, Home, ShieldCheck, WalletCards } from 'lucide-react';
import { useRef } from 'react';
import GlassInsightWindow from './GlassInsightWindow';
import { getMediaAsset } from '../content/mediaManifest';
import type { HomeContent, Locale } from '../content/homeContent';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const sceneIcons = {
  finances: WalletCards,
  home: Home,
  protection: ShieldCheck,
};

interface ServiceStoryRailProps {
  content: HomeContent['storyRail'];
  locale: Locale;
}

export function ServiceStoryRail({ content, locale }: ServiceStoryRailProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const finalTitle =
    locale === 'es' ? 'Después, elige tu puerta de entrada.' : 'Then choose your way in.';
  const finalCta = locale === 'es' ? 'Ver rutas rápidas' : 'See Quick Paths';

  useGSAP(
    () => {
      const section = sectionRef.current;
      const rail = railRef.current;

      if (!section || !rail) {
        return;
      }

      const mediaQuery = gsap.matchMedia();

      mediaQuery.add('(min-width: 1041px) and (prefers-reduced-motion: no-preference)', () => {
        const getDistance = () => Math.max(0, rail.scrollWidth - section.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getDistance() + window.innerHeight * 0.5}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Coordinated timeline operations
        tl.to(rail, {
          x: () => -getDistance(),
          ease: 'none',
        }, 0);

        tl.to('.story-progress-bar-fill', {
          scaleX: 1,
          ease: 'none',
        }, 0);

        const images = section.querySelectorAll('.story-visual-image');
        images.forEach((img) => {
          tl.fromTo(img,
            { x: '-8%' },
            {
              x: '8%',
              ease: 'none',
            },
            0
          );
        });

        gsap.fromTo(
          section.querySelectorAll<HTMLElement>('.story-visual-line'),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.18,
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              once: true,
            },
          },
        );
      });

      mediaQuery.add('(max-width: 1040px), (prefers-reduced-motion: reduce)', () => {
        gsap.fromTo(
          section.querySelectorAll<HTMLElement>('.story-scene'),
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          },
        );
      });

      return () => mediaQuery.revert();
    },
    { dependencies: [locale], scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="story-rail-section"
      aria-labelledby="story-rail-title"
    >
      <div className="story-rail-intro">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2 id="story-rail-title">{content.title}</h2>
        <p>{content.body}</p>
      </div>

      <div className="story-progress-indicator" aria-hidden="true">
        <div className="story-progress-bar">
          <div className="story-progress-bar-fill" />
        </div>
      </div>

      <div ref={railRef} className="story-rail-track">
        {content.scenes.map((scene, index) => {
          const Icon = sceneIcons[scene.icon];
          const media = getMediaAsset(scene.mediaId);
          const hasMedia = Boolean(media?.src);

          return (
            <article className="story-scene" key={scene.mediaId}>
              <div
                className={`story-visual story-visual-${scene.icon}${
                  hasMedia ? ' story-visual-has-media' : ''
                }`}
                aria-label={media?.alt ?? scene.visualLabel}
              >
                {media?.src ? (
                  <img
                    className="story-visual-image"
                    src={media.src}
                    alt=""
                    loading="lazy"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="story-visual-line story-visual-line-a" />
                <span className="story-visual-line story-visual-line-b" />
                <span className="story-visual-line story-visual-line-c" />
                <span className="story-orbit" aria-hidden="true" />
                <span className="story-icon" aria-hidden="true">
                  <Icon size={30} />
                </span>
                <span className="story-visual-label">{scene.visualLabel}</span>
              </div>

              <div className="story-copy">
                <span className="story-step">
                  {content.progressLabel} {index + 1}
                </span>
                <p className="story-kicker">{scene.kicker}</p>
                <h3>{scene.title}</h3>
                <p>{scene.body}</p>
                <GlassInsightWindow title={scene.insightTitle} body={scene.insightBody} />
                <a href="#agenda" className="story-cta">
                  {scene.cta}
                  <ChevronRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}

        <article className="story-scene story-scene-final" aria-label={content.title}>
          <div className="story-final-mark" aria-hidden="true">
            <ArrowDown size={26} />
          </div>
          <h3>{finalTitle}</h3>
          <p>{content.body}</p>
          <a href="#servicios" className="story-cta">
            <span>{finalCta}</span>
            <ChevronRight size={17} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}

export default ServiceStoryRail;
