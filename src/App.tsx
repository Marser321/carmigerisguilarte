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
} from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import './App.css';
import Preloader from './components/Preloader';
import ServiceStoryRail from './components/ServiceStoryRail';
import SmoothScroll from './components/SmoothScroll';
import { siteConfig } from './config/siteConfig';
import { defaultLocale, homeContent, type Locale } from './content/homeContent';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const serviceIcons = {
  finances: WalletCards,
  home: Home,
  protection: ShieldCheck,
};

function App() {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [isLoading, setIsLoading] = useState(true);
  const mainScope = useRef<HTMLDivElement | null>(null);
  const content = homeContent[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.seoTitle;
  }, [content.seoTitle, locale]);

  useGSAP(
    () => {
      const root = mainScope.current;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (!root || prefersReducedMotion) {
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

      gsap.to(root.querySelectorAll<HTMLElement>('.map-node'), {
        y: -8,
        duration: 2.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.22,
      });
    },
    { dependencies: [locale], scope: mainScope },
  );

  const hasBookingEmbed =
    siteConfig.bookingProvider !== 'none' && Boolean(siteConfig.bookingEmbedUrl);

  return (
    <SmoothScroll>
      <AnimatePresence mode="wait">
        {isLoading ? <Preloader onComplete={() => setIsLoading(false)} /> : null}
      </AnimatePresence>

      <a className="skip-link" href="#main-content">
        {content.nav.skip}
      </a>

      <div ref={mainScope} className="site-shell" id="top">
        <header className="site-header">
          <a className="brand-lockup" href="#top" aria-label={siteConfig.brandName}>
            <span className="brand-mark" aria-hidden="true">
              CG
            </span>
            <span>
              <strong>{siteConfig.brandName}</strong>
              <small>{siteConfig.serviceArea}</small>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            {content.nav.items.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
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
          <section className="hero-section" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1 id="hero-title">{content.hero.title}</h1>
              <p className="hero-lede">{content.hero.body}</p>

              <div className="hero-actions" aria-label="Hero actions">
                <MagneticLink href="#agenda" className="button button-primary">
                  {content.hero.primaryCta}
                  <ArrowDown size={18} aria-hidden="true" />
                </MagneticLink>
                <MagneticLink href="#metodo" className="button button-secondary">
                  {content.hero.secondaryCta}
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

          <section className="trust-strip gsap-reveal" aria-label="Context">
            {content.trust.map((item) => (
              <div key={item.label} className="trust-item">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </section>

          <ServiceStoryRail content={content.storyRail} locale={locale} />

          <section
            id="servicios"
            className="content-section services-section gsap-reveal"
            aria-labelledby="services-title"
          >
            <SectionIntro
              eyebrow={content.services.eyebrow}
              title={content.services.title}
              body={content.services.body}
              titleId="services-title"
            />

            <div className="service-grid">
              {content.services.paths.map((path) => {
                const Icon = serviceIcons[path.icon];

                return (
                  <motion.article
                    className="service-card"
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
                    <a href="#agenda" className="text-link">
                      {path.cta}
                      <ChevronRight size={16} aria-hidden="true" />
                    </a>
                  </motion.article>
                );
              })}
            </div>
          </section>

          <section
            id="metodo"
            className="content-section method-section gsap-reveal"
            aria-labelledby="method-title"
          >
            <SectionIntro
              eyebrow={content.method.eyebrow}
              title={content.method.title}
              body={content.method.body}
              titleId="method-title"
            />

            <ol className="method-list">
              {content.method.steps.map((step) => (
                <li key={step.verb}>
                  <span>{step.verb}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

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

          <section className="contigo-band gsap-reveal" aria-labelledby="contigo-title">
            <div>
              <p className="eyebrow">{content.contigo.eyebrow}</p>
              <h2 id="contigo-title">{content.contigo.title}</h2>
              <p>{content.contigo.body}</p>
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

          <section className="content-section faq-section gsap-reveal" aria-labelledby="faq-title">
            <SectionIntro
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
              titleId="faq-title"
            />

            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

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
        </main>

        <footer className="site-footer">
          <div>
            <strong>{siteConfig.brandName}</strong>
            <p>{content.footer.tagline}</p>
          </div>
          <p>{content.footer.legal}</p>
        </footer>
      </div>
    </SmoothScroll>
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

function DecisionMap({ content }: { content: (typeof homeContent)[Locale] }) {
  return (
    <div className="decision-map" aria-label={content.map.center}>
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

function MagneticLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <motion.a
      href={href}
      className={className}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
    >
      {children}
    </motion.a>
  );
}

export default App;
