import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ArrowDown,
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
import Preloader from './components/Preloader';
import ServiceStoryRail from './components/ServiceStoryRail';
import SmoothScroll from './components/SmoothScroll';
import { siteConfig } from './config/siteConfig';
import { defaultLocale, homeContent, type HomeContent, type Locale } from './content/homeContent';
import {
  getRouteVisualMedia,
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

const routeIcons: Record<RouteId, LucideIcon> = {
  home: Landmark,
  finanzas: WalletCards,
  realEstate: Home,
  seguros: ShieldCheck,
  contigoPlus: Sparkles,
};

const serviceRouteIds: RouteId[] = ['finanzas', 'realEstate', 'seguros'];

type InternalLinkHandler = (
  event: ReactMouseEvent<HTMLAnchorElement>,
  href: string,
) => void;

function App() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [isLoading, setIsLoading] = useState(true);
  const [routeId, setRouteId] = useState<RouteId>(() =>
    getRouteIdFromPath(window.location.pathname),
  );
  const mainScope = useRef<HTMLDivElement | null>(null);
  const content = homeContent[locale];
  const currentPage = pageContent[locale][routeId];
  const activeRoute = useMemo(
    () => siteRoutes.find((route) => route.id === routeId) ?? siteRoutes[0],
    [routeId],
  );
  const hasBookingEmbed =
    siteConfig.bookingProvider !== 'none' && Boolean(siteConfig.bookingEmbedUrl);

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

      if (currentUrl !== nextUrl) {
        window.history.pushState({ routeId: nextRouteId }, '', nextUrl);
      }

      setRouteId(nextRouteId);

      requestAnimationFrame(() => {
        if (url.hash) {
          scrollToHash(url.hash);
          return;
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      });
    },
    [routeId, scrollToHash],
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
      setRouteId(nextRouteId);

      requestAnimationFrame(() => {
        if (window.location.hash) {
          scrollToHash(window.location.hash);
          return;
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToHash]);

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

      const mapNodes = root.querySelectorAll<HTMLElement>('.map-node');

      if (mapNodes.length > 0) {
        gsap.to(mapNodes, {
          y: -8,
          duration: 2.4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          stagger: 0.22,
        });
      }
    },
    { dependencies: [locale, routeId, isLoading], scope: mainScope },
  );

  return (
    <SmoothScroll>
      <AnimatePresence mode="wait">
        {isLoading ? <Preloader onComplete={() => setIsLoading(false)} /> : null}
      </AnimatePresence>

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
        <header className="site-header">
          <a
            className="brand-lockup"
            href="/"
            aria-label={siteConfig.brandName}
            onClick={(event) => handleInternalLink(event, '/')}
          >
            <span className="brand-mark" aria-hidden="true">
              CG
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

          <AgendaSection content={content} hasBookingEmbed={hasBookingEmbed} />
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

interface HomePageProps {
  content: HomeContent;
  page: PageContent;
  locale: Locale;
  onInternalLink: InternalLinkHandler;
}

function HomePage({ content, page, locale, onInternalLink }: HomePageProps) {
  return (
    <>
      <section className="hero-section page-home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 id="hero-title">{page.title}</h1>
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

        <DecisionMap content={content} />
      </section>

      <TrustStrip content={content} />

      <ServiceStoryRail content={content.storyRail} locale={locale} />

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

        <div className="service-grid route-grid">
          {content.services.paths.map((path, index) => {
            const Icon = serviceIcons[path.icon];
            const route = siteRoutes.find((item) => item.id === serviceRouteIds[index]);

            return (
              <motion.article
                className="service-card route-card"
                key={path.title}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <span className="icon-badge">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{path.title}</h3>
                <p>{path.body}</p>
                {route ? (
                  <a
                    href={route.path}
                    className="text-link"
                    onClick={(event) => onInternalLink(event, route.path)}
                  >
                    {path.cta}
                    <ChevronRight size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </section>

      <ContigoPreview content={content} onInternalLink={onInternalLink} />
    </>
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
        <div className="detail-hero-copy">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 id={`${routeId}-title`}>{page.title}</h1>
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
    <section className="trust-strip gsap-reveal" aria-label="Context">
      {content.trust.map((item) => (
        <div key={item.label} className="trust-item">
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
      className={`detail-visual${hasMedia ? ' detail-visual-has-media' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      aria-label={media?.alt ?? page.visual.label}
    >
      <VisualMediaImage media={media} className="detail-visual-image" loading="eager" />
      <span className="detail-visual-frame" aria-hidden="true" />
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
    <section className="contigo-band gsap-reveal" aria-labelledby="contigo-title">
      <div>
        <p className="eyebrow">{content.contigo.eyebrow}</p>
        <h2 id="contigo-title">{content.contigo.title}</h2>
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
      <ul>
        {content.contigo.bullets.map((bullet) => (
          <li key={bullet}>
            <Sparkles size={17} aria-hidden="true" />
            {bullet}
          </li>
        ))}
      </ul>
    </section>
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
          <article className="credential-card" key={item.title}>
            <CheckCircle2 size={20} aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <CredentialSlot index={index} fallback={item.slotLabel} />
          </article>
        ))}
      </div>

      <p className="compliance-note">{content.credentials.disclaimer}</p>
    </section>
  );
}

function AgendaSection({
  content,
  hasBookingEmbed,
}: {
  content: HomeContent;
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
        <h2 id="agenda-title">{content.agenda.title}</h2>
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
          <div className="calendar-placeholder" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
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
      <h2 id={titleId}>{title}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}

function DecisionMap({ content }: { content: HomeContent }) {
  const media = getRouteVisualMedia('home');

  return (
    <div className="decision-map" aria-label={content.map.center}>
      {media?.src ? (
        <img
          className="decision-map-media"
          src={media.src}
          alt=""
          loading="eager"
          aria-hidden="true"
        />
      ) : null}
      <div className="map-lines" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="map-core">
        <WayfindingIcon />
        <strong>{content.map.center}</strong>
      </div>
      {content.map.nodes.map((node, index) => (
        <article className={`map-node map-node-${index + 1}`} key={node.title}>
          <span>{node.title}</span>
          <p>{node.body}</p>
        </article>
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
  return (
    <motion.a
      href={href}
      className={className}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      onClick={onClick}
    >
      {children}
    </motion.a>
  );
}

export default App;
