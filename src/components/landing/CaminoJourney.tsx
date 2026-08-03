import { useLayoutEffect, useRef } from 'react';
import { cn } from '../../utils/cn';

const STOPS = [
  {
    title: 'Abres tu cuenta',
    body: 'Creas acceso e inicias sesión. Ahí nace tu expediente digital.',
    tone: 'ink' as const,
    vignette: 'key' as const,
  },
  {
    title: 'Completas tu solicitud',
    body: 'Datos, situación en España y antecedentes — guiados, sin adivinar el siguiente paso.',
    tone: 'teal' as const,
    vignette: 'form' as const,
  },
  {
    title: 'Subes y validas documentos',
    body: 'Reúnes lo necesario. El sistema valida; tú corriges si hace falta.',
    tone: 'amber' as const,
    vignette: 'docs' as const,
  },
  {
    title: 'Envías y sigues',
    body: 'El equipo legal revisa el expediente. Tú consultas el estado en tu panel.',
    tone: 'sky' as const,
    vignette: 'signal' as const,
  },
] as const;

function Vignette({ kind }: { kind: (typeof STOPS)[number]['vignette'] }) {
  if (kind === 'key') {
    return (
      <svg viewBox="0 0 80 80" className="h-full w-full" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="5" fill="currentColor" opacity="0.35" />
        <path
          d="M42 38 L68 52 M68 52 L62 58 M68 52 L74 58"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === 'form') {
    return (
      <svg viewBox="0 0 80 80" className="h-full w-full" fill="none" aria-hidden="true">
        <rect x="18" y="12" width="44" height="56" rx="4" stroke="currentColor" strokeWidth="2.5" />
        <path d="M28 28h24M28 40h24M28 52h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="54" cy="52" r="8" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="2" />
        <path d="M50 52l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'docs') {
    return (
      <svg viewBox="0 0 80 80" className="h-full w-full" fill="none" aria-hidden="true">
        <rect x="22" y="18" width="30" height="40" rx="3" stroke="currentColor" strokeWidth="2.5" opacity="0.45" />
        <rect x="28" y="22" width="30" height="40" rx="3" stroke="currentColor" strokeWidth="2.5" opacity="0.7" />
        <rect x="34" y="26" width="30" height="40" rx="3" stroke="currentColor" strokeWidth="2.5" />
        <path d="M42 40h14M42 48h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" fill="none" aria-hidden="true">
      <circle cx="40" cy="40" r="10" fill="currentColor" opacity="0.25" />
      <circle cx="40" cy="40" r="5" fill="currentColor" />
      <circle cx="40" cy="40" r="18" stroke="currentColor" strokeWidth="2" opacity="0.5" className="landing-camino-ring" />
      <circle cx="40" cy="40" r="26" stroke="currentColor" strokeWidth="1.5" opacity="0.3" className="landing-camino-ring landing-camino-ring-b" />
    </svg>
  );
}

export const CaminoJourney = ({ className }: { className?: string }) => {
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      root.classList.add('landing-camino-ready');
      root.querySelectorAll('[data-camino-stop]').forEach((el) => {
        el.classList.add('landing-camino-stop-active');
      });
      root.classList.add('landing-camino-path-drawn');
      return;
    }

    const stops = [...root.querySelectorAll<HTMLElement>('[data-camino-stop]')];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add('landing-camino-stop-active');
          const idx = Number(el.dataset.caminoStop);
          root.style.setProperty('--camino-progress', String((idx + 1) / stops.length));
          if (idx === stops.length - 1) {
            root.classList.add('landing-camino-path-drawn');
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.35, rootMargin: '0px 0px -8% 0px' }
    );

    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          root.classList.add('landing-camino-ready');
          sectionObserver.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    sectionObserver.observe(root);
    stops.forEach((s) => observer.observe(s));

    return () => {
      observer.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className={cn('landing-camino relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28', className)}
      style={{ ['--camino-progress' as string]: '0' }}
    >
      <div className="landing-camino-atmosphere pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="max-w-2xl" data-reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--landing-ink)] text-balance sm:text-4xl">
            Así se cuenta tu camino
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--landing-ink-soft)]">
            Un trayecto con paradas reales — de abrir la cuenta a seguir el estado —
            sin atajos inventados ni promesas de resultado.
          </p>
        </div>

        <div className="landing-camino-board relative mt-16 md:mt-20">
          {/* Route SVG — desktop zigzag; mobile vertical connector drawn via CSS */}
          <svg
            className="landing-camino-route pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            viewBox="0 0 1000 640"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="landing-camino-route-track"
              d="M180 130 C 380 110, 620 150, 820 200
                 C 720 280, 480 340, 220 420
                 C 420 460, 640 480, 820 530"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              className="landing-camino-route-draw"
              d="M180 130 C 380 110, 620 150, 820 200
                 C 720 280, 480 340, 220 420
                 C 420 460, 640 480, 820 530"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          <ol className="landing-camino-stops relative grid gap-8 md:grid-cols-2 md:gap-x-16 md:gap-y-20">
            {STOPS.map((stop, i) => (
              <li
                key={stop.title}
                data-camino-stop={i}
                className={cn(
                  'landing-camino-stop relative',
                  i % 2 === 1 && 'md:translate-y-16',
                  i === 2 && 'md:translate-y-8',
                  i === 3 && 'md:translate-y-24'
                )}
              >
                <article
                  className={cn(
                    'landing-camino-card relative overflow-hidden rounded-2xl border p-5 sm:p-6',
                    `landing-camino-card-${stop.tone}`
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        'landing-camino-vignette flex h-16 w-16 shrink-0 items-center justify-center rounded-xl sm:h-[4.5rem] sm:w-[4.5rem]',
                        `landing-camino-vignette-${stop.tone}`
                      )}
                    >
                      <Vignette kind={stop.vignette} />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                        {stop.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed sm:text-base">
                        {stop.body}
                      </p>
                    </div>
                  </div>
                  <div className="landing-camino-card-sheen pointer-events-none absolute inset-0" />
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
