import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import {
  DemoInsightsPanel,
} from '../../components/landing/DemoDocumentPanel';
import { HeroExpedienteScene } from '../../components/landing/HeroExpedienteScene';
import { CaminoJourney } from '../../components/landing/CaminoJourney';

const CONTRACT = `
THESIS: Saturated story landing with product miniatures; refuses flat PowerPoint bands and vanity metrics.
OWN-WORLD: Landing-expanded warm legaltech — ink + teal + amber + cream mesh; Source Serif 4 + Source Sans 3.
STORY: Client path + real AI document validation UI + lawyer time saved; CTA Hacer trámite.
FIRST VIEWPORT: Asymmetric hero — brand/type left, animated expediente + lawyer seal right.
FORM: Gambito-level craft density without competitor metrics template.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
`.trim();

const LAYERS = [
  {
    title: 'Tu solicitud, guiada',
    body: 'Datos personales, situación en España y antecedentes — en pasos claros, sin adivinar qué falta.',
    accent: 'teal' as const,
  },
  {
    title: 'Documentos con validación IA',
    body: 'Subes el PDF y el sistema evalúa legibilidad, formato y validez. El equipo legal ve la confianza y decide.',
    accent: 'amber' as const,
  },
  {
    title: 'Acompañamiento con rastro',
    body: 'Estados, notas y comunicación junto al expediente: el cliente entiende; el abogado no persigue piezas sueltas.',
    accent: 'sky' as const,
  },
] as const;

function useLandingMotion<T extends HTMLElement>() {
  const rootRef = useRef<T | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const nav = root.querySelector<HTMLElement>('[data-landing-nav]');
    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle('landing-nav-solid', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const elements = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
    const viewportBottom = window.innerHeight * 0.9;

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportBottom && rect.bottom > 0) {
        el.classList.add('landing-revealed');
      }
    });
    root.classList.add('landing-animate');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('landing-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('landing-revealed')) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return rootRef;
}

const CtaLink = ({ className, light = false }: { className?: string; light?: boolean }) => (
  <Link
    to="/auth/login"
    className={[
      'landing-cta inline-flex h-12 items-center justify-center gap-2 rounded-md px-7 text-base font-medium shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      light
        ? 'bg-[var(--landing-cta-light-bg)] text-[var(--landing-cta-light-fg)] hover:brightness-105 focus-visible:ring-white/70 focus-visible:ring-offset-[var(--landing-ink)]'
        : 'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring focus-visible:ring-offset-background',
      className ?? '',
    ].join(' ')}
  >
    Hacer trámite
    <ArrowRight size={18} aria-hidden="true" />
  </Link>
);

export const LandingPage = () => {
  const pageRef = useLandingMotion<HTMLElement>();
  const contractHostRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const host = contractHostRef.current;
    if (!host || host.dataset.contract === '1') return;
    host.dataset.contract = '1';
    host.insertBefore(document.createComment(`\n${CONTRACT}\n`), host.firstChild);
  }, []);

  const setPageRef = (node: HTMLElement | null) => {
    pageRef.current = node;
    contractHostRef.current = node;
  };

  return (
    <main ref={setPageRef} className="landing-page bg-[var(--landing-cream)] text-foreground">
      <div className="landing-noise" aria-hidden="true" />

      <header
        data-landing-nav
        className="landing-nav fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <BrandLogo variant="onDark" size="md" className="landing-nav-logo-dark" />
          <BrandLogo size="md" className="landing-nav-logo-light" />
          <div className="flex items-center gap-2">
            <ThemeToggle variant="onDark" className="landing-nav-toggle-dark" />
            <ThemeToggle className="landing-nav-toggle-light" />
            <Link
              to="/auth/login"
              className="landing-nav-cta hidden h-9 items-center rounded-md bg-white/15 px-3.5 text-sm font-medium text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:inline-flex"
            >
              Hacer trámite
            </Link>
          </div>
        </div>
      </header>

      {/* Hero — asymmetric like a product story, not a slide */}
      <section className="landing-hero relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:pb-24 lg:pt-32">
        <div className="landing-hero-mesh absolute inset-0" aria-hidden="true" />
        <div className="landing-hero-blob landing-hero-blob-a" aria-hidden="true" />
        <div className="landing-hero-blob landing-hero-blob-b" aria-hidden="true" />
        <div className="landing-hero-blob landing-hero-blob-c" aria-hidden="true" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:min-h-[calc(100svh-7rem)]">
          <div className="max-w-xl">
            <h1 className="landing-hero-line font-display text-[clamp(2.6rem,7vw,4.75rem)] font-semibold leading-[1.02] tracking-tight text-white text-balance">
              Platform Migratory
            </h1>
            <p className="landing-hero-line landing-hero-line-delay-1 mt-5 font-display text-xl font-semibold tracking-tight text-[var(--landing-cream)]/95 text-balance sm:text-2xl lg:text-3xl">
              Regularización Extraordinaria 2026 — con orden de verdad.
            </p>
            <p className="landing-hero-line landing-hero-line-delay-2 mt-5 text-base leading-relaxed text-white/78 sm:text-lg">
              Preparas tu trámite en un solo expediente: solicitud, familia, documentos validados
              por IA y seguimiento con el equipo legal. Sin carpetas perdidas ni chats eternos.
            </p>
            <div className="landing-hero-line landing-hero-line-delay-3 mt-9 flex flex-wrap items-center gap-4">
              <CtaLink light />
              <span className="text-sm text-white/80">100% digital · acompañamiento legal</span>
            </div>
          </div>

          <div
            data-reveal
            className="landing-reveal landing-hero-stage relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-end"
          >
            <div className="landing-stage-glow" aria-hidden="true" />
            <HeroExpedienteScene />
          </div>
        </div>
      </section>

      {/* Layers — Gambito-like density without metrics */}
      <section className="relative px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl" data-reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--landing-ink)] text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Tres capas. Un solo expediente que avanza.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--landing-ink-soft)]">
              No es una presentación: es el mismo flujo que usas dentro de la plataforma —
              contado para que sepas qué vas a encontrar.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {LAYERS.map((layer, i) => (
              <article
                key={layer.title}
                data-reveal
                className={cnLayer(layer.accent)}
                style={{ ['--reveal-delay' as string]: `${i * 80}ms` }}
              >
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--landing-ink)] sm:text-2xl">
                  {layer.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--landing-ink-soft)] sm:text-base">
                  {layer.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AI documents — product truth showcase */}
      <section className="landing-ai-band relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
        <div className="landing-ai-mesh absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal data-reveal-style="left">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
              La IA revisa el documento. El abogado decide el caso.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">
              Al subir un PDF, el sistema analiza legibilidad, formato y validez legal.
              Ves el estado en tu panel — <em className="not-italic text-[var(--landing-mint)]">Analizando</em>,{' '}
              <em className="not-italic text-[var(--landing-mint)]">Correcto</em> o revisión manual —
              y el equipo legal abre el visor con <strong className="font-semibold text-white">Insights de IA</strong> y nivel de confianza.
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/60">
              No sustituye el dictamen: acelera lo mecánico para que el tiempo humano vaya a lo que importa.
            </p>
          </div>
          <div data-reveal className="landing-reveal">
            <DemoInsightsPanel />
            <p className="mt-3 text-center text-xs text-white/45">
              Vista ilustrativa basada en el visor real del expediente
            </p>
          </div>
        </div>
      </section>

      {/* Client story */}
      <section className="relative px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div data-reveal className="lg:sticky lg:top-28">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--landing-ink)] text-balance sm:text-4xl">
                Para ti: claridad sin burocracia fría
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[var(--landing-ink-soft)]">
                La interfaz habla claro. Tú avanzas; el sistema te dice qué falta y qué ya está listo.
              </p>
              <div className="mt-8">
                <CtaLink />
              </div>
            </div>
            <div className="space-y-6">
              {[
                {
                  title: 'Sabes por dónde vas',
                  body: 'Solicitud guiada: datos, situación en España y antecedentes, sin adivinar el siguiente paso.',
                  tone: 'teal',
                },
                {
                  title: 'Tu familia en el mismo expediente',
                  body: 'Si aplica, añades a quienes forman parte del trámite sin abrir otra carpeta paralela.',
                  tone: 'amber',
                },
                {
                  title: 'El estado deja de ser un rumor',
                  body: 'Revisión, observaciones o trámite en curso — visibles en tu panel, en español claro.',
                  tone: 'sky',
                },
              ].map((item, i) => (
                <article
                  key={item.title}
                  data-reveal
                  className="landing-reveal landing-story-tile"
                  data-tone={item.tone}
                  style={{ ['--reveal-delay' as string]: `${i * 70}ms` }}
                >
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--landing-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[var(--landing-ink-soft)]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lawyer */}
      <section className="landing-lawyer-band relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
        <div className="landing-lawyer-mesh absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="max-w-2xl" data-reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
              Para el equipo legal: tiempo que vuelve al caso
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">
              Cuando el cliente llega con solicitud, familia y documentos ya filtrados por validación,
              el abogado deja de perseguir PDFs por WhatsApp y se concentra en revisar, orientar y comunicar.
            </p>
          </div>
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Menos ida y vuelta',
                body: 'La información llega ordenada: un expediente, no una bandeja caótica.',
              },
              {
                title: 'Revisión con contexto',
                body: 'Visor PDF, confianza IA y estado del caso en el mismo lugar de trabajo.',
              },
              {
                title: 'Comunicación con rastro',
                body: 'Plantillas y mensajes junto al expediente, visibles para el seguimiento del cliente.',
              },
            ].map((b, i) => (
              <li
                key={b.title}
                data-reveal
                className="landing-reveal rounded-xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm"
                style={{ ['--reveal-delay' as string]: `${i * 70}ms` }}
              >
                <h3 className="font-display text-lg font-semibold text-white sm:text-xl">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CaminoJourney />

      {/* Close */}
      <section className="landing-close relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
        <div className="landing-close-mesh absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl text-center" data-reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
            Empieza tu trámite cuando estés listo
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/78">
            Abre tu cuenta, completa tu solicitud y deja que la validación y el equipo legal
            acompañen el resto del camino.
          </p>
          <div className="mt-10 flex justify-center">
            <CtaLink light />
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--landing-line)] bg-[var(--landing-cream)] px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo size="sm" />
          <p className="text-sm text-[var(--landing-ink-soft)]">
            © 2026 Platform Migratory. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
};

function cnLayer(accent: 'teal' | 'amber' | 'sky') {
  return [
    'landing-reveal landing-layer-card rounded-2xl border p-6 sm:p-7',
    accent === 'teal' && 'landing-layer-teal',
    accent === 'amber' && 'landing-layer-amber',
    accent === 'sky' && 'landing-layer-sky',
  ]
    .filter(Boolean)
    .join(' ');
}
