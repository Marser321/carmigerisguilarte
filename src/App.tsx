import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowDown,
  ArrowLeft,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Globe2,
  Handshake,
  Home,
  Languages,
  Landmark,
  ShieldCheck,
  Sparkles,
  WalletCards,
  type LucideIcon,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import './App.css';
import { useMagnetic } from './components/useMagnetic';
import BrandSymbol from './components/BrandSymbol';
import CursorGlow from './components/CursorGlow';
import SplitText from './components/SplitText';
import Preloader from './components/Preloader';
import RouteTransition, { type RouteTransitionPhase } from './components/RouteTransition';
import PathDiagram from './components/diagrams/PathDiagram';
import SynergyDiagram from './components/diagrams/SynergyDiagram';
import ServiceStoryRail from './components/ServiceStoryRail';
import SmoothScroll from './components/SmoothScroll';
import { siteConfig } from './config/siteConfig';
import { defaultLocale, homeContent, type HomeContent, type Locale } from './content/homeContent';
import {
  getMediaAsset,
  getRouteVisualMedia,
  getServiceCardMedia,
  type MediaManifestItem,
  type VisualRouteId,
} from './content/mediaManifest';
import {
  getRouteIdFromPath,
  pageContent,
  siteRoutes,
  type PageContent,
  type RouteId,
} from './content/siteContent';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const serviceIcons = {
  finances: WalletCards,
  home: Home,
  protection: ShieldCheck,
};

const possibilityIcons = {
  finances: WalletCards,
  home: Home,
  protection: ShieldCheck,
  community: Sparkles,
};

const routeIcons: Record<RouteId, LucideIcon> = {
  home: Landmark,
  finanzas: WalletCards,
  realEstate: Home,
  seguros: ShieldCheck,
  contigoPlus: Sparkles,
};

const serviceRouteIds: RouteId[] = ['finanzas', 'realEstate', 'seguros'];

const servicePortalBadges: Record<Locale, Record<RouteId, string>> = {
  es: {
    home: '',
    finanzas: 'Crédito',
    realEstate: 'Vivienda',
    seguros: 'Protección',
    contigoPlus: '',
  },
  en: {
    home: '',
    finanzas: 'Credit',
    realEstate: 'Home',
    seguros: 'Protection',
    contigoPlus: '',
  },
};

const routeTransitionTiming = {
  closeMs: 540,
  openMs: 720,
  reducedMs: 120,
} as const;

const routeTransitionLabels: Record<Locale, Record<RouteId, string>> = {
  es: {
    home: 'Decidir',
    finanzas: 'Ordenar',
    realEstate: 'Comprar',
    seguros: 'Proteger',
    contigoPlus: 'Acompañar',
  },
  en: {
    home: 'Decide',
    finanzas: 'Order',
    realEstate: 'Buy',
    seguros: 'Protect',
    contigoPlus: 'Support',
  },
};

type InternalLinkHandler = (
  event: ReactMouseEvent<HTMLAnchorElement>,
  href: string,
) => void;

type RouteTransitionState = {
  label: string;
  routeId: RouteId;
  phase: RouteTransitionPhase;
};

function App() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [isLoading, setIsLoading] = useState(true);
  const [routeId, setRouteId] = useState<RouteId>(() =>
    getRouteIdFromPath(window.location.pathname),
  );
  const [routeTransition, setRouteTransition] = useState<RouteTransitionState | null>(null);
  const mainScope = useRef<HTMLDivElement | null>(null);
  const routeIdRef = useRef<RouteId>(routeId);
  const routeTransitionTimers = useRef<Array<ReturnType<typeof window.setTimeout>>>([]);
  const isRouteTransitioning = useRef(false);
  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);
  const content = homeContent[locale];
  const currentPage = pageContent[locale][routeId];
  const activeRoute = useMemo(
    () => siteRoutes.find((route) => route.id === routeId) ?? siteRoutes[0],
    [routeId],
  );
  const hasBookingEmbed =
    siteConfig.bookingProvider !== 'none' && Boolean(siteConfig.bookingEmbedUrl);

  const clearRouteTransitionTimers = useCallback(() => {
    routeTransitionTimers.current.forEach((timer) => window.clearTimeout(timer));
    routeTransitionTimers.current = [];
  }, []);

  const finishRouteTransition = useCallback(() => {
    setRouteTransition(null);
    isRouteTransitioning.current = false;
    window.setTimeout(() => ScrollTrigger.refresh(), 80);
  }, []);

  const runRouteTransition = useCallback(
    (nextRouteId: RouteId, commitNavigation: () => void) => {
      if (isRouteTransitioning.current) {
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      const label = routeTransitionLabels[locale][nextRouteId];

      clearRouteTransitionTimers();
      isRouteTransitioning.current = true;

      if (prefersReducedMotion) {
        setRouteTransition({ label, routeId: nextRouteId, phase: 'closing' });

        const reducedTimer = window.setTimeout(() => {
          commitNavigation();
          finishRouteTransition();
        }, routeTransitionTiming.reducedMs);

        routeTransitionTimers.current = [reducedTimer];
        return;
      }

      setRouteTransition({ label, routeId: nextRouteId, phase: 'closing' });

      const closeTimer = window.setTimeout(() => {
        commitNavigation();
        setRouteTransition({ label, routeId: nextRouteId, phase: 'opening' });

        const openTimer = window.setTimeout(
          finishRouteTransition,
          routeTransitionTiming.openMs,
        );

        routeTransitionTimers.current = [openTimer];
      }, routeTransitionTiming.closeMs);

      routeTransitionTimers.current = [closeTimer];
    },
    [clearRouteTransitionTimers, finishRouteTransition, locale],
  );

  useEffect(() => clearRouteTransitionTimers, [clearRouteTransitionTimers]);

  useEffect(() => {
    routeIdRef.current = routeId;
  }, [routeId]);

  const scrollToHash = useCallback((hash: string) => {
    const target = document.querySelector<HTMLElement>(hash);
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    target?.scrollIntoView({
      block: 'start',
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const navigateTo = useCallback(
    (href: string) => {
      if (href.startsWith('#')) {
        window.history.replaceState(
          { routeId },
          '',
          `${window.location.pathname}${href}`,
        );
        requestAnimationFrame(() => scrollToHash(href));
        return;
      }

      const url = new URL(href, window.location.origin);

      if (url.origin !== window.location.origin) {
        window.location.assign(url.href);
        return;
      }

      const normalizedPath = url.pathname.replace(/\/+$/, '') || '/';
      const nextRouteId = getRouteIdFromPath(normalizedPath);
      const nextUrl = `${normalizedPath}${url.hash}`;
      const currentUrl = `${window.location.pathname}${window.location.hash}`;

      if (currentUrl === nextUrl) {
        return;
      }

      const commitNavigation = () => {
        window.history.pushState({ routeId: nextRouteId }, '', nextUrl);
        routeIdRef.current = nextRouteId;
        setRouteId(nextRouteId);

        requestAnimationFrame(() => {
          if (url.hash) {
            scrollToHash(url.hash);
            return;
          }

          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        });
      };

      if (nextRouteId !== routeId) {
        runRouteTransition(nextRouteId, commitNavigation);
        return;
      }

      commitNavigation();
    },
    [routeId, runRouteTransition, scrollToHash],
  );

  const handleInternalLink = useCallback<InternalLinkHandler>(
    (event, href) => {
      const isModifiedClick =
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0;

      if (isModifiedClick) {
        return;
      }

      const url = href.startsWith('#') ? null : new URL(href, window.location.origin);
      const isInternal = href.startsWith('#') || url?.origin === window.location.origin;

      if (!isInternal) {
        return;
      }

      event.preventDefault();
      navigateTo(href);
    },
    [navigateTo],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = currentPage.seoTitle;
  }, [currentPage.seoTitle, locale]);

  useEffect(() => {
    const handlePopState = () => {
      const nextRouteId = getRouteIdFromPath(window.location.pathname);
      const commitNavigation = () => {
        routeIdRef.current = nextRouteId;
        setRouteId(nextRouteId);

        requestAnimationFrame(() => {
          if (window.location.hash) {
            scrollToHash(window.location.hash);
            return;
          }

          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        });
      };

      if (nextRouteId !== routeIdRef.current) {
        runRouteTransition(nextRouteId, commitNavigation);
        return;
      }

      commitNavigation();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [runRouteTransition, scrollToHash]);

  useEffect(() => {
    if (isLoading || !window.location.hash) {
      return;
    }

    const timer = window.setTimeout(() => scrollToHash(window.location.hash), 90);
    return () => window.clearTimeout(timer);
  }, [isLoading, routeId, scrollToHash]);

  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(timer);
  }, [locale, routeId]);

  useGSAP(
    () => {
      const root = mainScope.current;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (!root || prefersReducedMotion || isLoading) {
        return;
      }

      const isCompact = window.matchMedia('(max-width: 1040px)').matches;
      const lowPower =
        window.matchMedia('(pointer: coarse)').matches ||
        (navigator.hardwareConcurrency ?? 8) <= 4;

      root.querySelectorAll<HTMLElement>('.gsap-reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 84%',
              once: true,
            },
          },
        );
      });

      root
        .querySelectorAll<HTMLElement>('[data-split-mask]')
        .forEach((heading) => {
          const words = heading.querySelectorAll<HTMLElement>('.split-word-inner');

          if (!words.length) {
            return;
          }

          const isHeroHeading = Boolean(
            heading.closest('.hero-copy, .detail-hero-copy'),
          );

          gsap.fromTo(
            words,
            { yPercent: 130 },
            {
              yPercent: 0,
              duration: 0.92,
              ease: 'power3.out',
              stagger: 0.045,
              delay: isHeroHeading ? 0.55 : 0,
              scrollTrigger: {
                trigger: heading,
                start: 'top 88%',
                once: true,
              },
            },
          );
        });

      const heroCopy = root.querySelector<HTMLElement>(
        '.hero-copy, .detail-hero-copy',
      );

      if (heroCopy) {
        const heroBits = heroCopy.querySelectorAll<HTMLElement>(
          ':scope > .eyebrow, :scope > p:not(.eyebrow), :scope > .hero-actions, :scope > .hero-proof, :scope > .page-highlights',
        );

        if (heroBits.length) {
          gsap.fromTo(
            heroBits,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.14,
              delay: 0.4,
            },
          );
        }
      }

      const progressFill = root.querySelector<HTMLElement>('.scroll-progress-fill');

      if (progressFill) {
        gsap.to(progressFill, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.4 },
        });
      }

      const header = root.querySelector<HTMLElement>('.site-header');

      if (header) {
        ScrollTrigger.create({
          start: 80,
          end: 'max',
          toggleClass: { targets: header, className: 'is-scrolled' },
        });
      }

      const auroras = root.querySelectorAll<HTMLElement>('.hero-aurora');

      if (auroras.length) {
        const auroraTweens = Array.from(auroras).map((aurora, index) =>
          gsap.to(aurora, {
            x: index % 2 === 0 ? 72 : -88,
            y: index % 2 === 0 ? 58 : -46,
            scale: index % 2 === 0 ? 1.16 : 0.9,
            duration: 17 + index * 6,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          }),
        );
        const heroSection = root.querySelector<HTMLElement>(
          '.hero-section, .detail-hero',
        );

        if (heroSection) {
          ScrollTrigger.create({
            trigger: heroSection,
            start: 'top bottom',
            end: 'bottom top',
            onToggle: (self) => {
              auroraTweens.forEach((tween) =>
                self.isActive ? tween.resume() : tween.pause(),
              );
            },
          });
        }
      }

      if (!lowPower) {
        root.querySelectorAll<HTMLElement>('.parallax-img').forEach((image) => {
          const drift = isCompact ? 3.5 : 5;

          gsap.fromTo(
            image,
            { yPercent: -drift },
            {
              yPercent: drift,
              ease: 'none',
              scrollTrigger: {
                trigger: image.parentElement ?? image,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        });
      }

      const trustItems = root.querySelectorAll<HTMLElement>('.trust-item');

      if (trustItems.length) {
        const trustTl = gsap.timeline({
          scrollTrigger: { trigger: '.trust-strip', start: 'top 86%', once: true },
        });

        trustTl
          .fromTo(
            '.trust-rule',
            { scaleX: 0 },
            { scaleX: 1, duration: 0.8, ease: 'power2.out', stagger: 0.12 },
            0,
          )
          .fromTo(
            trustItems,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.12 },
            0.05,
          )
          .fromTo(
            '.trust-item strong',
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: 0.8,
              ease: 'power2.out',
              stagger: 0.12,
            },
            0.25,
          );
      }

      const methodList = root.querySelector<HTMLElement>('.method-list');

      if (methodList) {
        methodList.classList.add('method-animated');

        const methodFill = root.querySelector<HTMLElement>('.method-progress-fill');

        if (methodFill) {
          gsap.fromTo(
            methodFill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: methodList,
                start: 'top 78%',
                end: 'bottom 62%',
                scrub: 0.5,
              },
            },
          );
        }

        methodList.querySelectorAll<HTMLElement>('li').forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: 'top 72%',
            once: true,
            toggleClass: { targets: step, className: 'is-lit' },
          });
        });
      }

      const contigoBand = root.querySelector<HTMLElement>('.contigo-band');
      const atmosphere = root.querySelector<HTMLElement>('.atmosphere-layer');

      if (contigoBand && atmosphere && !lowPower) {
        const atmosphereTl = gsap.timeline({
          scrollTrigger: {
            trigger: contigoBand,
            start: 'top 92%',
            end: 'bottom 12%',
            scrub: 1,
          },
        });

        atmosphereTl
          .fromTo(atmosphere, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none' })
          .to(atmosphere, { opacity: 1, duration: 0.3, ease: 'none' })
          .to(atmosphere, { opacity: 0, duration: 0.35, ease: 'none' });
      }

      const footer = root.querySelector<HTMLElement>('.site-footer');

      if (footer) {
        if (!lowPower) {
          gsap.fromTo(
            footer,
            { yPercent: isCompact ? 10 : 22 },
            {
              yPercent: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: footer,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: 0.6,
              },
            },
          );
        }

        gsap.fromTo(
          Array.from(footer.children),
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: footer, start: 'top 94%', once: true },
          },
        );
      }

      const mapNodes = root.querySelectorAll<HTMLElement>('.map-node');

      if (mapNodes.length > 0) {
        const nodeFloat = gsap.to(mapNodes, {
          y: -8,
          duration: 2.4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          stagger: 0.22,
        });

        const decisionMap = root.querySelector<HTMLElement>('.decision-map');

        if (decisionMap) {
          ScrollTrigger.create({
            trigger: decisionMap,
            start: 'top bottom',
            end: 'bottom top',
            onToggle: (self) => {
              if (self.isActive) {
                nodeFloat.resume();
              } else {
                nodeFloat.pause();
              }
            },
          });
        }
      }
    },
    { dependencies: [locale, routeId, isLoading], scope: mainScope },
  );

  return (
    <SmoothScroll>
      <AnimatePresence mode="wait">
        {isLoading ? <Preloader onComplete={handlePreloaderComplete} /> : null}
      </AnimatePresence>
      <RouteTransition
        label={routeTransition?.label ?? ''}
        routeName={
          routeTransition
            ? (siteRoutes.find((route) => route.id === routeTransition.routeId)?.label[
                locale
              ] ?? '')
            : ''
        }
        routeId={routeTransition?.routeId ?? null}
        phase={routeTransition?.phase ?? null}
      />

      <a className="skip-link" href="#main-content">
        {content.nav.skip}
      </a>

      <div
        ref={mainScope}
        className="site-shell"
        data-route={routeId}
        data-theme={routeId === 'contigoPlus' ? 'contigo' : undefined}
        id="top"
      >
        <div className="atmosphere-layer" aria-hidden="true" />
        <div className="scroll-progress" aria-hidden="true">
          <span className="scroll-progress-fill" />
        </div>
        <CursorGlow />
        <header className="site-header">
          <a
            className="brand-lockup"
            href="/"
            aria-label={siteConfig.brandName}
            onClick={(event) => handleInternalLink(event, '/')}
          >
            <span className="brand-mark" aria-hidden="true">
              <BrandSymbol variant="header" />
            </span>
            <span>
              <strong>{siteConfig.brandName}</strong>
              <small>{siteConfig.serviceArea}</small>
            </span>
          </a>

          <nav
            className="site-nav"
            aria-label={locale === 'es' ? 'Navegación principal' : 'Primary navigation'}
          >
            {siteRoutes.map((route) => (
              <a
                key={route.id}
                href={route.path}
                aria-label={route.ariaLabel[locale]}
                aria-current={route.id === activeRoute.id ? 'page' : undefined}
                onClick={(event) => handleInternalLink(event, route.path)}
              >
                {route.label[locale]}
              </a>
            ))}
          </nav>

          <div className="language-switcher" aria-label={content.nav.languageLabel}>
            <Languages size={16} aria-hidden="true" />
            <button
              type="button"
              aria-pressed={locale === 'es'}
              onClick={() => setLocale('es')}
            >
              ES
            </button>
            <button
              type="button"
              aria-pressed={locale === 'en'}
              onClick={() => setLocale('en')}
            >
              EN
            </button>
          </div>
        </header>

        <main id="main-content">
          {routeId === 'home' ? (
            <HomePage
              content={content}
              page={currentPage}
              locale={locale}
              revealReady={!isLoading}
              onInternalLink={handleInternalLink}
            />
          ) : (
            <DetailPage
              content={content}
              page={currentPage}
              routeId={routeId}
              locale={locale}
              onInternalLink={handleInternalLink}
            />
          )}

          <AgendaSection content={content} locale={locale} hasBookingEmbed={hasBookingEmbed} />
        </main>

        <SiteFooter
          content={content}
          locale={locale}
          activeRoute={activeRoute.id}
          onInternalLink={handleInternalLink}
        />
      </div>
    </SmoothScroll>
  );
}

interface ProgressManifestProps {
  content: HomeContent['manifesto'];
}

function ProgressManifest({ content }: ProgressManifestProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (!container || prefersReducedMotion) {
        return;
      }

      const elements = container.querySelectorAll('.manifesto-reveal');

      elements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      const highlight = container.querySelector('.manifesto-highlight');
      const words = container.querySelectorAll('.manifesto-highlight .split-word-inner');

      if (highlight && words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.06,
            scrollTrigger: {
              trigger: highlight,
              start: 'top 78%',
              end: 'top 32%',
              scrub: 0.6,
            },
          },
        );
      }
    },
    { dependencies: [content.highlight], scope: containerRef }
  );

  return (
    <section ref={containerRef} className="progress-manifest-section" aria-label="Manifiesto">
      <div className="progress-manifest-content">
        <div className="manifesto-card glass-panel">
          <SplitText
            as="h2"
            className="manifesto-highlight"
            variant="scrub"
            text={content.highlight}
          />
          <p className="manifesto-lede manifesto-reveal">{content.lede}</p>
          <hr className="manifesto-divider manifesto-reveal" />
          <p className="manifesto-footer manifesto-reveal">{content.footer}</p>
        </div>
      </div>
    </section>
  );
}

interface HomePageProps {
  content: HomeContent;
  page: PageContent;
  locale: Locale;
  revealReady: boolean;
  onInternalLink: InternalLinkHandler;
}

function HomePage({ content, page, locale, revealReady, onInternalLink }: HomePageProps) {
  return (
    <>
      <section className="hero-section page-home" aria-labelledby="hero-title">
        <span className="hero-aurora hero-aurora-a" aria-hidden="true" />
        <span className="hero-aurora hero-aurora-b" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">{page.eyebrow}</p>
          <SplitText as="h1" id="hero-title" text={page.title} />
          <p className="hero-lede">{page.body}</p>

          <div className="hero-actions" aria-label="Hero actions">
            <MagneticLink
              href="#agenda"
              className="button button-primary"
              onClick={(event) => onInternalLink(event, '#agenda')}
            >
              {page.primaryCta}
              <ArrowDown size={18} aria-hidden="true" />
            </MagneticLink>
            <MagneticLink
              href={page.secondaryHref}
              className="button button-secondary"
              onClick={(event) => onInternalLink(event, page.secondaryHref)}
            >
              {page.secondaryCta}
              <ChevronRight size={18} aria-hidden="true" />
            </MagneticLink>
          </div>

          <ul className="hero-proof" aria-label="Trust signals">
            {content.hero.proof.map((item) => (
              <li key={item}>
                <BadgeCheck size={16} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <DecisionMap
          content={content}
          revealReady={revealReady}
          onInternalLink={onInternalLink}
        />
      </section>

      <TrustStrip content={content} />

      <ProgressManifest content={content.manifesto} />

      <AboutCarmigeliSection content={content.about} />

      <ServiceStoryRail content={content.storyRail} locale={locale} />

      <MethodSection content={content.method} />

      <PossibilitiesSection
        content={content.possibilities}
        onInternalLink={onInternalLink}
      />

      <section
        id="servicios"
        className="content-section services-section route-preview-section gsap-reveal"
        aria-labelledby="services-title"
      >
        <SectionIntro
          eyebrow={content.services.eyebrow}
          title={content.services.title}
          body={content.services.body}
          titleId="services-title"
        />

        <SynergyDiagram content={content.synergy} />

        <div className="service-grid route-grid">
          {content.services.paths.map((path, index) => {
            const Icon = serviceIcons[path.icon];
            const serviceRouteId = serviceRouteIds[index];
            const route = siteRoutes.find((item) => item.id === serviceRouteId);
            const media = getServiceCardMedia(serviceRouteId as VisualRouteId);

            if (!route) {
              return null;
            }

            return (
              <motion.a
                className={`service-card route-card service-portal service-portal-${serviceRouteId}`}
                href={route.path}
                key={path.title}
                onClick={(event) => onInternalLink(event, route.path)}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <div className="service-portal-media" aria-label={media?.alt ?? path.title}>
                  <VisualMediaImage
                    media={media}
                    className="service-portal-image parallax-img"
                    loading="lazy"
                  />
                  <span className="service-portal-shade" aria-hidden="true" />
                  <DomainMotif routeId={serviceRouteId} variant="card" />
                  <span className="service-portal-doors" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <BrandSymbol variant="portal" className="service-portal-symbol" />
                  <span className="service-portal-icon service-portal-badge">
                    <Icon size={22} aria-hidden="true" />
                    <span>{servicePortalBadges[locale][serviceRouteId]}</span>
                  </span>
                </div>

                <div className="service-portal-copy">
                  <p className="panel-eyebrow">{route.label[locale]}</p>
                  <h3>{path.title}</h3>
                  <p>{path.body}</p>
                  <span className="text-link">
                    {path.cta}
                    <ChevronRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>

      <ContigoPreview content={content} onInternalLink={onInternalLink} />

      <FaqSection content={content.faq} />
    </>
  );
}

function AboutCarmigeliSection({ content }: { content: HomeContent['about'] }) {
  const media = getMediaAsset(content.mediaId);

  return (
    <section
      id="sobre-carmigeli"
      className="content-section about-section gsap-reveal"
      aria-labelledby="about-title"
    >
      <div className="about-visual" aria-label={media?.alt ?? content.imageLabel}>
        <VisualMediaImage
          media={media}
          className="about-visual-image"
          loading="lazy"
        />
        <span className="about-visual-frame" aria-hidden="true" />
        <span className="about-visual-label">{content.imageLabel}</span>
      </div>

      <div className="about-copy">
        <p className="eyebrow">{content.eyebrow}</p>
        <SplitText as="h2" id="about-title" text={content.title} />
        <p>{content.body}</p>
        <blockquote>{content.quote}</blockquote>

        <div className="about-chapter-grid" aria-label={content.title}>
          {content.chapters.map((chapter, index) => (
            <article className="about-chapter" key={chapter.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p className="panel-eyebrow">{chapter.verb}</p>
              <h3>{chapter.title}</h3>
              <p>{chapter.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MethodSection({ content }: { content: HomeContent['method'] }) {
  return (
    <section
      id="metodo"
      className="content-section method-section gsap-reveal"
      aria-labelledby="method-title"
    >
      <SectionIntro
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.body}
        titleId="method-title"
      />

      <div className="method-flow">
        <span className="method-progress" aria-hidden="true">
          <span className="method-progress-fill" />
        </span>
        <ol className="method-list">
          {content.steps.map((step) => (
            <li key={step.verb}>
              <span>{step.verb}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PossibilitiesSection({
  content,
  onInternalLink,
}: {
  content: HomeContent['possibilities'];
  onInternalLink: InternalLinkHandler;
}) {
  return (
    <section
      id="posibilidades"
      className="content-section possibilities-section gsap-reveal"
      aria-labelledby="possibilities-title"
    >
      <SectionIntro
        eyebrow={content.eyebrow}
        title={content.title}
        body={content.body}
        titleId="possibilities-title"
      />

      <div className="possibility-grid">
        {content.items.map((item) => {
          const Icon = possibilityIcons[item.icon];
          const media = getMediaAsset(item.mediaId);

          return (
            <motion.article
              className="possibility-card"
              key={item.title}
              whileHover={{ y: -7 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <div className="possibility-media" aria-label={media?.alt ?? item.title}>
                <VisualMediaImage
                  media={media}
                  className="possibility-media-image"
                  loading="lazy"
                />
                <span className="possibility-media-shade" aria-hidden="true" />
                <span className="icon-badge possibility-icon" aria-hidden="true">
                  <Icon size={21} />
                </span>
              </div>

              <div className="possibility-copy">
                <p className="panel-eyebrow">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <a
                  href={item.href}
                  className="text-link"
                  onClick={(event) => onInternalLink(event, item.href)}
                >
                  {item.cta}
                  <ChevronRight size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function FaqSection({ content }: { content: HomeContent['faq'] }) {
  return (
    <section
      id="faq"
      className="content-section faq-section gsap-reveal"
      aria-labelledby="faq-title"
    >
      <SectionIntro eyebrow={content.eyebrow} title={content.title} titleId="faq-title" />

      <div className="faq-list">
        {content.items.map((item) => (
          <FaqItem key={item.question} item={item} />
        ))}
      </div>
    </section>
  );
}

function FaqItem({ item }: { item: HomeContent['faq']['items'][number] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-entry${open ? ' open' : ''}`}>
      <button
        type="button"
        className="faq-question"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {item.question}
      </button>
      <div className="faq-answer-wrap">
        <p className="faq-answer">{item.answer}</p>
      </div>
    </div>
  );
}

interface DetailPageProps {
  content: HomeContent;
  page: PageContent;
  routeId: RouteId;
  locale: Locale;
  onInternalLink: InternalLinkHandler;
}

function DetailPage({ content, page, routeId, locale, onInternalLink }: DetailPageProps) {
  const showCredentials = routeId === 'realEstate' || routeId === 'seguros';
  const processTitle =
    locale === 'es' ? 'Cómo funciona esta ruta.' : 'How this path works.';
  const processBody =
    locale === 'es'
      ? 'Cada página concentra alcance, decisiones y límites para que el usuario sepa qué esperar antes de agendar.'
      : 'Each page concentrates scope, decisions, and limits so visitors know what to expect before scheduling.';

  return (
    <>
      <section
        className={`detail-hero detail-hero-${routeId}`}
        aria-labelledby={`${routeId}-title`}
      >
        <span className="hero-aurora hero-aurora-a" aria-hidden="true" />
        <span className="hero-aurora hero-aurora-b" aria-hidden="true" />
        <div className="detail-hero-copy">
          <p className="eyebrow">{page.eyebrow}</p>
          <SplitText as="h1" id={`${routeId}-title`} text={page.title} />
          <p>{page.body}</p>

          <div className="hero-actions" aria-label={locale === 'es' ? 'Acciones' : 'Actions'}>
            <MagneticLink
              href="#agenda"
              className="button button-primary"
              onClick={(event) => onInternalLink(event, '#agenda')}
            >
              {page.primaryCta}
              <ArrowDown size={18} aria-hidden="true" />
            </MagneticLink>
            <MagneticLink
              href={page.secondaryHref}
              className="button button-secondary"
              onClick={(event) => onInternalLink(event, page.secondaryHref)}
            >
              {page.secondaryCta}
              <ChevronRight size={18} aria-hidden="true" />
            </MagneticLink>
          </div>

          <ul className="page-highlights" aria-label={locale === 'es' ? 'Resumen' : 'Summary'}>
            {page.highlights.map((item) => (
              <li key={`${item.label}-${item.value}`}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </li>
            ))}
          </ul>
        </div>

        <DetailVisual page={page} routeId={routeId} />
      </section>

      <section
        id="proceso"
        className="content-section detail-content-section gsap-reveal"
        aria-labelledby={`${routeId}-process-title`}
      >
        <SectionIntro
          eyebrow={page.eyebrow}
          title={processTitle}
          body={processBody}
          titleId={`${routeId}-process-title`}
        />

        {page.pathDiagram ? (
          <PathDiagram routeId={routeId} content={page.pathDiagram} />
        ) : null}

        <div className="detail-section-grid">
          {page.sections.map((section) => (
            <article className="detail-panel" key={section.title}>
              <p className="panel-eyebrow">{section.eyebrow}</p>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
              <ul>
                {section.items.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {page.disclaimer ? <p className="page-disclaimer">{page.disclaimer}</p> : null}
      </section>

      {showCredentials ? <CredentialsSection content={content} /> : null}
    </>
  );
}

function TrustStrip({ content }: { content: HomeContent }) {
  return (
    <section className="trust-strip" aria-label="Context">
      {content.trust.map((item) => (
        <div key={item.label} className="trust-item">
          <span className="trust-rule" aria-hidden="true" />
          <span>{item.label}</span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </section>
  );
}

function DetailVisual({ page, routeId }: { page: PageContent; routeId: RouteId }) {
  const Icon = routeIcons[routeId];
  const media = getRouteVisualMedia(routeId as VisualRouteId);
  const hasMedia = Boolean(media?.src);

  return (
    <motion.div
      className={`detail-visual detail-portal detail-portal-${routeId}${
        hasMedia ? ' detail-visual-has-media' : ''
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      aria-label={media?.alt ?? page.visual.label}
    >
      <VisualMediaImage media={media} className="detail-visual-image" loading="eager" />
      <span className="detail-visual-frame" aria-hidden="true" />
      <DomainMotif routeId={routeId} variant="detail" />
      <span className="detail-portal-doors" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <BrandSymbol variant="portal" className="detail-portal-symbol" />
      <span className="detail-visual-line detail-visual-line-a" aria-hidden="true" />
      <span className="detail-visual-line detail-visual-line-b" aria-hidden="true" />
      <span className="detail-visual-kicker">{page.visual.label}</span>
      <span className="detail-visual-icon" aria-hidden="true">
        <Icon size={32} />
      </span>
      <h2>{page.visual.title}</h2>
      <p>{page.visual.body}</p>
    </motion.div>
  );
}

function DomainMotif({
  routeId,
  variant,
}: {
  routeId: RouteId;
  variant: 'card' | 'detail';
}) {
  if (routeId === 'finanzas') {
    return (
      <span
        className={`domain-motif domain-motif-credit domain-motif-${variant}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 240 160" focusable="false">
          <path className="motif-line-soft" d="M32 122h128c15 0 25-8 25-23V52c0-15-10-23-25-23H72L54 45H32c-14 0-22 8-22 22v33c0 14 8 22 22 22Z" />
          <rect className="motif-panel" x="56" y="49" width="132" height="76" rx="10" />
          <rect className="motif-panel motif-panel-secondary" x="84" y="70" width="132" height="76" rx="10" />
          <path className="motif-line" d="M78 89h54M78 105h86M104 48V32M126 48V22M148 48V36" />
          <path className="motif-line-soft" d="M176 42c19 13 31 32 33 57" />
        </svg>
      </span>
    );
  }

  if (routeId === 'realEstate') {
    return (
      <span
        className={`domain-motif domain-motif-home domain-motif-${variant}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 240 160" focusable="false">
          <path className="motif-line-soft" d="M28 122V76l52-42 52 42v46H28Z" />
          <path className="motif-panel" d="M54 122V86h52v36M28 76h104M132 122h58V56h-38v34h38" />
          <path className="motif-line" d="M162 120c0-15 12-27 27-27s27 12 27 27-12 27-27 27-27-12-27-27Z" />
          <path className="motif-line" d="M207 138l18 18M197 120h8M80 34V18M95 46l22-18" />
        </svg>
      </span>
    );
  }

  if (routeId === 'seguros') {
    return (
      <span
        className={`domain-motif domain-motif-protection domain-motif-${variant}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 240 160" focusable="false">
          <path className="motif-panel" d="M120 18l76 24v45c0 45-30 75-76 91-46-16-76-46-76-91V42l76-24Z" />
          <path className="motif-line" d="M82 96V72l38-30 38 30v24M96 96h48v42H96z" />
          <path className="motif-line-soft" d="M60 52c21 16 42 24 60 24s39-8 60-24M72 134c30 9 66 9 96 0" />
          <path className="motif-line" d="M43 116h34M163 116h34" />
        </svg>
      </span>
    );
  }

  return null;
}

function VisualMediaImage({
  media,
  className,
  loading,
}: {
  media?: MediaManifestItem;
  className: string;
  loading: 'eager' | 'lazy';
}) {
  if (!media?.src) {
    return null;
  }

  return (
    <img className={className} src={media.src} alt="" loading={loading} aria-hidden="true" />
  );
}

function ContigoPreview({
  content,
  onInternalLink,
}: {
  content: HomeContent;
  onInternalLink: InternalLinkHandler;
}) {
  return (
    <section
      className="contigo-band contigo-band-enhanced gsap-reveal"
      aria-labelledby="contigo-title"
    >
      <div className="contigo-copy">
        <p className="eyebrow">{content.contigo.eyebrow}</p>
        <SplitText as="h2" id="contigo-title" text={content.contigo.title} />
        <p>{content.contigo.body}</p>
        <a
          href="/contigo-plus"
          className="text-link contigo-route-link"
          onClick={(event) => onInternalLink(event, '/contigo-plus')}
        >
          Contigo Plus
          <ChevronRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="contigo-continuity">
        <span className="contigo-bridge-line" aria-hidden="true" />
        <ul>
          {content.contigo.bullets.map((bullet, index) => (
            <li key={bullet}>
              <span className="contigo-step-number">{String(index + 1).padStart(2, '0')}</span>
              <Sparkles size={17} aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

interface CredentialCardProps {
  item: {
    title: string;
    body: string;
    slotLabel: string;
  };
  index: number;
}

function CredentialCard({ item, index }: CredentialCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  }, []);

  return (
    <motion.article
      ref={cardRef}
      className="credential-card glass-panel"
      onMouseMove={handleMouseMove}
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <span className="card-glow" />
      <span className="card-sheen" />
      <CheckCircle2 size={20} aria-hidden="true" className="credential-icon" />
      <h3>{item.title}</h3>
      <p>{item.body}</p>
      <CredentialSlot index={index} fallback={item.slotLabel} />
    </motion.article>
  );
}

function CredentialsSection({ content }: { content: HomeContent }) {
  return (
    <section
      id="credenciales"
      className="content-section credentials-section gsap-reveal"
      aria-labelledby="credentials-title"
    >
      <SectionIntro
        eyebrow={content.credentials.eyebrow}
        title={content.credentials.title}
        body={content.credentials.body}
        titleId="credentials-title"
      />

      <div className="credential-grid">
        {content.credentials.items.map((item, index) => (
          <CredentialCard key={item.title} item={item} index={index} />
        ))}
      </div>

      <p className="compliance-note">{content.credentials.disclaimer}</p>
    </section>
  );
}

function InteractiveBookingEngine({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(1);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', route: 'finanzas' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate next 5 business days
  const dates = useMemo(() => {
    const list = [];
    const current = new Date();
    // Start from tomorrow
    current.setDate(current.getDate() + 1);

    while (list.length < 5) {
      const day = current.getDay();
      // Skip weekends
      if (day !== 0 && day !== 6) {
        list.push({
          raw: new Date(current),
          dayName: current.toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', { weekday: 'short' }).toUpperCase(),
          dayNum: current.getDate(),
          monthName: current.toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', { month: 'short' }).toUpperCase(),
          formatted: current.toLocaleDateString(locale === 'es' ? 'es-ES' : 'en-US', { day: 'numeric', month: 'long' }),
        });
      }
      current.setDate(current.getDate() + 1);
    }
    return list;
  }, [locale]);

  const [selectedDate, setSelectedDate] = useState<string | null>(() => dates[0]?.formatted || null);
  const [prevLocale, setPrevLocale] = useState(locale);

  if (locale !== prevLocale) {
    setPrevLocale(locale);
    setSelectedDate(dates[0]?.formatted || null);
  }

  const timeSlots = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(3);
    }, 1200);
  };

  const texts = {
    es: {
      step1: '1. Selecciona Fecha y Hora',
      step2: '2. Tus Datos de Contacto',
      step3: '¡Evaluación Agendada!',
      lede: 'Hemos reservado tu sesión de claridad financiera.',
      labelName: 'Nombre Completo',
      placeholderName: 'Tu nombre y apellido',
      labelEmail: 'Correo Electrónico',
      labelPhone: 'Teléfono',
      labelRoute: '¿Qué área de la ruta deseas priorizar?',
      option1: 'Finanzas (Ordenar prioridades y claridad)',
      option2: 'Real Estate (Planificar compra en Florida)',
      option3: 'Seguros (Proteger tu patrimonio familiar)',
      next: 'Continuar',
      back: 'Volver',
      confirm: 'Confirmar Evaluación',
      submitting: 'Agendando...',
      ticketClient: 'Cliente',
      ticketDate: 'Fecha',
      ticketTime: 'Hora',
      ticketArea: 'Área',
      note: 'Te hemos enviado un correo de confirmación con los detalles de acceso y el enlace a la videollamada.',
    },
    en: {
      step1: '1. Select Date & Time',
      step2: '2. Your Contact Info',
      step3: 'Evaluation Scheduled!',
      lede: 'We have reserved your financial clarity session.',
      labelName: 'Full Name',
      placeholderName: 'Your name and surname',
      labelEmail: 'Email Address',
      labelPhone: 'Phone Number',
      labelRoute: 'Which area of the path do you want to focus on?',
      option1: 'Finances (Organize priorities & clarity)',
      option2: 'Real Estate (Plan home purchase in Florida)',
      option3: 'Insurance (Protect your family wealth)',
      next: 'Continue',
      back: 'Back',
      confirm: 'Confirm Evaluation',
      submitting: 'Scheduling...',
      ticketClient: 'Client',
      ticketDate: 'Date',
      ticketTime: 'Time',
      ticketArea: 'Area',
      note: 'We have sent you a confirmation email with the access details and the video call link.',
    },
  }[locale];

  return (
    <div className="booking-engine">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="booking-step"
          >
            <h3 className="booking-step-title">{texts.step1}</h3>
            
            <div className="date-selector">
              {dates.map((d) => (
                <button
                  type="button"
                  key={d.formatted}
                  className={`date-btn ${selectedDate === d.formatted ? 'active' : ''}`}
                  onClick={() => setSelectedDate(d.formatted)}
                >
                  <span className="date-month">{d.monthName}</span>
                  <span className="date-num">{d.dayNum}</span>
                  <span className="date-day">{d.dayName}</span>
                </button>
              ))}
            </div>

            <div className="time-selector">
              {timeSlots.map((time) => (
                <button
                  type="button"
                  key={time}
                  className={`time-btn ${selectedTime === time ? 'active' : ''}`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="button button-primary booking-next-btn"
              disabled={!selectedDate || !selectedTime}
              onClick={() => setStep(2)}
            >
              {texts.next}
              <ChevronRight size={16} />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="booking-step"
          >
            <div className="booking-step-header">
              <button
                type="button"
                className="booking-back-btn"
                onClick={() => setStep(1)}
              >
                <ArrowLeft size={14} />
                {texts.back}
              </button>
              <h3 className="booking-step-title">{texts.step2}</h3>
            </div>

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label htmlFor="booking-name">{texts.labelName}</label>
                <input
                  type="text"
                  id="booking-name"
                  required
                  placeholder={texts.placeholderName}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="booking-email">{texts.labelEmail}</label>
                  <input
                    type="email"
                    id="booking-email"
                    required
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-phone">{texts.labelPhone}</label>
                  <input
                    type="tel"
                    id="booking-phone"
                    required
                    placeholder="(407) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="booking-route">{texts.labelRoute}</label>
                <select
                  id="booking-route"
                  value={formData.route}
                  onChange={(e) => setFormData({ ...formData, route: e.target.value })}
                >
                  <option value="finanzas">{texts.option1}</option>
                  <option value="realEstate">{texts.option2}</option>
                  <option value="seguros">{texts.option3}</option>
                </select>
              </div>

              <button
                type="submit"
                className="button button-primary booking-submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? texts.submitting : texts.confirm}
              </button>
            </form>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="booking-success"
          >
            <div className="success-icon-badge">
              <Sparkles size={26} />
            </div>
            
            <h3>{texts.step3}</h3>
            <p className="success-lede">{texts.lede}</p>

            <div className="success-ticket glass-panel">
              <div className="ticket-item">
                <span>{texts.ticketClient}</span>
                <strong>{formData.name}</strong>
              </div>
              <div className="ticket-item">
                <span>{texts.ticketDate}</span>
                <strong>{selectedDate}</strong>
              </div>
              <div className="ticket-item">
                <span>{texts.ticketTime}</span>
                <strong>{selectedTime}</strong>
              </div>
              <div className="ticket-item">
                <span>{texts.ticketArea}</span>
                <strong>
                  {formData.route === 'finanzas' && (locale === 'es' ? 'Finanzas (Claridad)' : 'Finances (Clarity)')}
                  {formData.route === 'realEstate' && (locale === 'es' ? 'Real Estate (Vivienda)' : 'Real Estate (Home)')}
                  {formData.route === 'seguros' && (locale === 'es' ? 'Seguros (Protección)' : 'Insurance (Protection)')}
                </strong>
              </div>
            </div>

            <p className="success-note">{texts.note}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AgendaSection({
  content,
  locale,
  hasBookingEmbed,
}: {
  content: HomeContent;
  locale: Locale;
  hasBookingEmbed: boolean;
}) {
  return (
    <section
      id="agenda"
      className="content-section agenda-section gsap-reveal"
      aria-labelledby="agenda-title"
    >
      <div className="agenda-copy">
        <p className="eyebrow">{content.agenda.eyebrow}</p>
        <SplitText as="h2" id="agenda-title" text={content.agenda.title} />
        <p>{content.agenda.body}</p>
        <ul>
          {content.agenda.whatToExpect.map((item) => (
            <li key={item}>
              <ClipboardCheck size={18} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="agenda-panel" aria-live="polite">
        <div className="agenda-status">
          <CalendarClock size={22} aria-hidden="true" />
          <span>{content.agenda.statusLabel}</span>
          <strong>{content.agenda.statusValue}</strong>
        </div>
        {hasBookingEmbed ? (
          <iframe
            src={siteConfig.bookingEmbedUrl ?? undefined}
            title={content.agenda.title}
            loading="lazy"
          />
        ) : (
          <InteractiveBookingEngine locale={locale} />
        )}
        <p>{content.agenda.consent}</p>
      </div>
    </section>
  );
}

interface SectionIntroProps {
  eyebrow: string;
  title: string;
  body?: string;
  titleId: string;
}

function SectionIntro({ eyebrow, title, body, titleId }: SectionIntroProps) {
  return (
    <div className="section-intro">
      <p className="eyebrow">{eyebrow}</p>
      <SplitText as="h2" id={titleId} text={title} />
      {body ? <p>{body}</p> : null}
    </div>
  );
}

function DecisionMap({
  content,
  revealReady,
  onInternalLink,
}: {
  content: HomeContent;
  revealReady: boolean;
  onInternalLink: InternalLinkHandler;
}) {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const media = getRouteVisualMedia('home');
  const mapRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mapEl = mapRef.current;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      const isStacked = window.matchMedia('(max-width: 720px)').matches;

      if (!mapEl || prefersReducedMotion || isStacked || !revealReady) {
        return;
      }

      const lines = mapEl.querySelectorAll<SVGLineElement>('.map-svg-line');
      const pulses = mapEl.querySelectorAll<SVGCircleElement>('.map-pulse');
      const pieces = mapEl.querySelectorAll<HTMLElement>('.map-core, .map-node');

      gsap.set(lines, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } });

      const intro = gsap.timeline({ delay: 0.85 });

      intro
        .fromTo(
          pieces,
          { opacity: 0 },
          { opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.14 },
        )
        .to(
          lines,
          {
            attr: { 'stroke-dashoffset': 0 },
            duration: 1.05,
            ease: 'power2.inOut',
            stagger: 0.16,
          },
          '-=0.45',
        );

      const pulseTargets = [
        { x: '50%', y: '14%' },
        { x: '84%', y: '79%' },
        { x: '16%', y: '79%' },
      ];
      const pulseTimelines: gsap.core.Timeline[] = [];

      pulses.forEach((dot, index) => {
        const target = pulseTargets[index];

        if (!target) {
          return;
        }

        const pulseTl = gsap.timeline({
          repeat: -1,
          repeatDelay: 3.4,
          delay: 2.6 + index * 1.5,
        });

        pulseTl
          .set(dot, { attr: { cx: '50%', cy: '50%' }, opacity: 0 })
          .to(dot, { opacity: 0.85, duration: 0.35, ease: 'power1.in' }, 0.01)
          .to(
            dot,
            { attr: { cx: target.x, cy: target.y }, duration: 2.3, ease: 'power1.inOut' },
            0,
          )
          .to(dot, { opacity: 0, duration: 0.45, ease: 'power1.out' }, 1.85);

        pulseTimelines.push(pulseTl);
      });

      ScrollTrigger.create({
        trigger: mapEl,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          pulseTimelines.forEach((timeline) =>
            self.isActive ? timeline.resume() : timeline.pause(),
          );
        },
      });
    },
    { dependencies: [revealReady], scope: mapRef },
  );

  const handleMapMouseMove = useCallback((e: ReactMouseEvent<HTMLDivElement>) => {
    const mapEl = mapRef.current;
    if (!mapEl) return;

    const rect = mapEl.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const moveX = e.clientX - centerX;
    const moveY = e.clientY - centerY;

    // Max tilt: 10 degrees
    const rotateY = (moveX / (rect.width / 2)) * 10;
    const rotateX = -(moveY / (rect.height / 2)) * 10;

    mapEl.style.setProperty('--map-rotate-x', `${rotateX}deg`);
    mapEl.style.setProperty('--map-rotate-y', `${rotateY}deg`);
  }, []);

  const handleMapMouseLeave = useCallback(() => {
    const mapEl = mapRef.current;
    if (!mapEl) return;
    mapEl.style.setProperty('--map-rotate-x', '0deg');
    mapEl.style.setProperty('--map-rotate-y', '0deg');
  }, []);

  const nodesList = [
    {
      id: 'finanzas',
      path: '/finanzas',
      title: content.map.nodes[0].title,
      body: content.map.nodes[0].body,
      num: 1,
    },
    {
      id: 'realEstate',
      path: '/real-estate',
      title: content.map.nodes[1].title,
      body: content.map.nodes[1].body,
      num: 2,
    },
    {
      id: 'seguros',
      path: '/seguros',
      title: content.map.nodes[2].title,
      body: content.map.nodes[2].body,
      num: 3,
    },
  ];

  return (
    <div
      ref={mapRef}
      className="decision-map"
      aria-label={content.map.center}
      onMouseMove={handleMapMouseMove}
      onMouseLeave={handleMapMouseLeave}
    >
      {media?.src ? (
        <img
          className="decision-map-media"
          src={media.src}
          alt=""
          loading="eager"
          aria-hidden="true"
        />
      ) : null}
      
      <svg className="map-svg-lines" aria-hidden="true">
        <line
          x1="50%"
          y1="50%"
          x2="50%"
          y2="14%"
          pathLength={1}
          className={`map-svg-line map-svg-line-1 ${activeNode === 1 ? 'active' : ''}`}
        />
        <line
          x1="50%"
          y1="50%"
          x2="84%"
          y2="79%"
          pathLength={1}
          className={`map-svg-line map-svg-line-2 ${activeNode === 2 ? 'active' : ''}`}
        />
        <line
          x1="50%"
          y1="50%"
          x2="16%"
          y2="79%"
          pathLength={1}
          className={`map-svg-line map-svg-line-3 ${activeNode === 3 ? 'active' : ''}`}
        />
        <circle className="map-pulse" r="3" cx="50%" cy="50%" />
        <circle className="map-pulse" r="3" cx="50%" cy="50%" />
        <circle className="map-pulse" r="3" cx="50%" cy="50%" />
      </svg>

      <motion.div
        className="map-core"
        whileHover={{ scale: 1.05, boxShadow: '0 20px 60px rgba(212, 175, 55, 0.22)' }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      >
        <WayfindingIcon />
        <strong>{content.map.center}</strong>
      </motion.div>

      {nodesList.map((node) => (
        <motion.a
          key={node.id}
          href={node.path}
          className={`map-node map-node-${node.num} ${activeNode === node.num ? 'node-active' : ''}`}
          onClick={(event) => onInternalLink(event, node.path)}
          onMouseEnter={() => setActiveNode(node.num)}
          onMouseLeave={() => setActiveNode(null)}
          whileHover={{
            y: node.num === 1 ? -6 : 6,
            scale: 1.03,
            boxShadow: '0 12px 36px rgba(212, 175, 55, 0.18)',
          }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <span>
            {node.title}
            <span className="node-arrow" aria-hidden="true">
              <ChevronRight size={14} />
            </span>
          </span>
          <p>{node.body}</p>
        </motion.a>
      ))}
    </div>
  );
}

function WayfindingIcon() {
  return (
    <span className="wayfinding-icon" aria-hidden="true">
      <Landmark size={20} />
      <Globe2 size={18} />
      <Handshake size={18} />
    </span>
  );
}

function CredentialSlot({ index, fallback }: { index: number; fallback: string }) {
  const slot =
    index === 0
      ? {
          number: siteConfig.licenseNumbers.realEstate,
          url: siteConfig.licenseVerificationUrls.realEstate,
        }
      : index === 1
        ? {
            number: siteConfig.licenseNumbers.insurance,
            url: siteConfig.licenseVerificationUrls.insurance,
          }
        : { number: null, url: null };

  if (slot.number && slot.url) {
    return (
      <a className="credential-slot" href={slot.url} target="_blank" rel="noreferrer">
        {slot.number}
        <ChevronRight size={15} aria-hidden="true" />
      </a>
    );
  }

  return <span className="credential-slot">{slot.number ?? fallback}</span>;
}

function SiteFooter({
  content,
  locale,
  activeRoute,
  onInternalLink,
}: {
  content: HomeContent;
  locale: Locale;
  activeRoute: RouteId;
  onInternalLink: InternalLinkHandler;
}) {
  return (
    <footer className="site-footer">
      <div>
        <strong>{siteConfig.brandName}</strong>
        <p>{content.footer.tagline}</p>
      </div>
      <nav className="footer-nav" aria-label={locale === 'es' ? 'Mapa del sitio' : 'Site map'}>
        {siteRoutes.map((route) => (
          <a
            key={route.id}
            href={route.path}
            aria-current={activeRoute === route.id ? 'page' : undefined}
            onClick={(event) => onInternalLink(event, route.path)}
          >
            {route.label[locale]}
          </a>
        ))}
      </nav>
      <p>{content.footer.legal}</p>
    </footer>
  );
}

function MagneticLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className: string;
  children: ReactNode;
  onClick?: (event: ReactMouseEvent<HTMLAnchorElement>) => void;
}) {
  const { ref, x, y } = useMagnetic(64, 0.38);

  return (
    <motion.a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href={href}
      className={className}
      style={{ x, y }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {children}
    </motion.a>
  );
}

export default App;
