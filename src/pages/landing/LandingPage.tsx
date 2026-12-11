import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../../components/common/BrandLogo';
import { BrandMark } from '../../components/common/BrandMark';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { DemoInsightsPanel } from '../../components/landing/DemoDocumentPanel';
import { HeroExpedienteScene } from '../../components/landing/HeroExpedienteScene';
import { CaminoJourney } from '../../components/landing/CaminoJourney';
import './landing.css';

const CONTAINER = 'mx-auto w-full max-w-[1240px]';

const CLIENT_POINTS = [
  {
    title: 'Sabes por dónde vas',
    body: 'Solicitud guiada: datos, situación en España y antecedentes, sin adivinar el siguiente paso.',
    tone: 'sage',
  },
  {
    title: 'Tu familia en el mismo expediente',
    body: 'Si aplica, añades a quienes forman parte del trámite sin abrir otra carpeta paralela.',
    tone: 'butter',
  },
  {
    title: 'El estado deja de ser un rumor',
    body: 'Revisión, observaciones o trámite en curso — visibles en tu panel, en español claro.',
    tone: 'sky',
  },
] as const;

const LAWYER_NOTES = [
  {
    title: 'Menos ida y vuelta',
    body: 'La información llega ordenada: un expediente, no una bandeja caótica.',
    rotate: '-2.5deg',
    offset: '0px',
  },
  {
    title: 'Revisión con contexto',
    body: 'Visor PDF, confianza IA y estado del caso en el mismo lugar de trabajo.',
    rotate: '1.5deg',
    offset: '2.5rem',
  },
  {
    title: 'Comunicación con rastro',
    body: 'Plantillas y mensajes junto al expediente, visibles para el seguimiento del cliente.',
    rotate: '-1deg',
    offset: '0.75rem',
  },
] as const;

function useLandingMotion<T extends HTMLElement>() {
  const rootRef = useRef<T | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nav = root.querySelector<HTMLElement>('[data-landing-nav]');
    const onScroll = () => nav?.classList.toggle('is-solid', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      return () => window.removeEventListener('scroll', onScroll);
    }

    const elements = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
    const viewportBottom = window.innerHeight * 0.92;
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportBottom && rect.bottom > 0) el.classList.add('lp-in');
    });
    root.classList.add('lp-animate');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('lp-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    elements.forEach((el) => {
      if (!el.classList.contains('lp-in')) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return rootRef;
}

const ArrowIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
    <path d="M4 10h11m-4.5-5L15 10l-4.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CtaLink = ({ size = 'lg', className }: { size?: 'sm' | 'lg'; className?: string }) => (
  <Link
    to="/auth/login"
    className={[
      'lp-btn',
      size === 'lg' ? 'h-14 pl-7 pr-2 text-[1.05rem]' : 'h-10 pl-4 pr-1.5 text-sm',
      className ?? '',
    ].join(' ')}
  >
    Hacer trámite
    <span className={['lp-btn-arrow', size === 'lg' ? 'h-10 w-10' : 'h-7 w-7'].join(' ')}>
      <ArrowIcon className={size === 'lg' ? 'h-[18px] w-[18px]' : 'h-3.5 w-3.5'} />
    </span>
  </Link>
);

const Scribble = () => (
  <svg viewBox="0 0 300 20" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path
      d="M3 13 C 55 5, 120 4, 180 8 S 270 14, 297 6"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

export const LandingPage = () => {
  const pageRef = useLandingMotion<HTMLElement>();

  return (
    <main ref={pageRef} className="lp font-sans">
      <div className="lp-grain" aria-hidden="true" />

      <header data-landing-nav className="lp-nav fixed inset-x-0 top-0 z-50">
        <div className={`${CONTAINER} flex h-16 items-center justify-between gap-4 px-5 sm:px-8`}>
          <BrandLogo size="md" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <CtaLink size="sm" className="hidden sm:inline-flex" />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:pb-32">
        <div className={CONTAINER}>
          <h1
            className="lp-display lp-rise text-[clamp(3.6rem,13vw,10.5rem)] font-bold leading-[0.86] tracking-[-0.055em]"
            style={{ ['--d' as string]: '0ms' }}
          >
            Platform{' '}
            <BrandMark className="lp-inline-mark h-[0.62em] w-[0.62em]" />
            <br />
            Migratory
          </h1>

          <div className="mt-12 grid gap-16 lg:mt-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 lg:pt-6">
              <p
                className="lp-display lp-rise max-w-xl text-[clamp(1.6rem,2.8vw,2.35rem)] font-semibold leading-[1.12] tracking-[-0.035em]"
                style={{ ['--d' as string]: '120ms' }}
              >
                Regularización Extraordinaria 2026 — con{' '}
                <span className="lp-scribble lp-serif font-normal tracking-[-0.01em]">
                  orden de verdad.
                  <Scribble />
                </span>
              </p>
              <p
                className="lp-soft lp-rise lp-pretty mt-7 max-w-[34rem] text-lg leading-relaxed"
                style={{ ['--d' as string]: '220ms' }}
              >
                Preparas tu trámite en un solo expediente: solicitud, familia, documentos validados
                por IA y seguimiento con el equipo legal. Sin carpetas perdidas ni chats eternos.
              </p>
              <div
                className="lp-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
                style={{ ['--d' as string]: '320ms' }}
              >
                <CtaLink />
                <span className="lp-mono lp-soft text-[13px]">100% digital · acompañamiento legal</span>
              </div>
            </div>

            <div
              className="lp-rise mx-auto w-full max-w-[26rem] lg:col-span-5 lg:col-start-8 lg:-mt-64 lg:max-w-none xl:-mt-72"
              style={{ ['--d' as string]: '260ms' }}
            >
              <HeroExpedienteScene />
            </div>
          </div>
        </div>
      </section>

      {/* Three layers — folder bento */}
      <section className="relative px-5 pb-24 sm:px-8 sm:pb-32">
        <div className={CONTAINER}>
          <div className="grid gap-6 border-t border-[var(--lp-line)] pt-16 lg:grid-cols-12 lg:items-end sm:pt-24">
            <h2
              className="lp-display text-[clamp(2.4rem,5.5vw,4.25rem)] leading-[0.95] lg:col-span-7"
              data-reveal
            >
              Tres capas. Un solo expediente{' '}
              <span className="lp-serif font-normal tracking-[-0.01em]">que avanza.</span>
            </h2>
            <p
              className="lp-soft lp-pretty max-w-md text-lg leading-relaxed lg:col-span-5 lg:justify-self-end"
              data-reveal
              style={{ ['--d' as string]: '80ms' }}
            >
              No es una presentación: es el mismo flujo que usas dentro de la plataforma —
              contado para que sepas qué vas a encontrar.
            </p>
          </div>

          <div className="mt-20 grid gap-x-5 gap-y-12 lg:grid-cols-12">
            {/* 01 — guided application */}
            <div data-reveal className="lg:col-span-7">
              <article className="lp-card flex h-full flex-col p-7 sm:p-9" data-tone="sage">
                <span className="lp-card-num lp-mono text-[11px] font-medium">01</span>
                <h3 className="lp-display text-[1.9rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[2.2rem]">
                  Tu solicitud, guiada
                </h3>
                <p className="lp-pretty mt-3 max-w-md text-base leading-relaxed opacity-80">
                  Datos personales, situación en España y antecedentes — en pasos claros, sin adivinar qué falta.
                </p>
                <div className="mt-auto pt-10" aria-hidden="true">
                  <div className="lp-paper lp-tilt-l ml-auto max-w-sm p-4 text-[var(--lp-ink)]">
                    {['Datos personales', 'Situación en España', 'Antecedentes'].map((step, i) => (
                      <div key={step} className="lp-row flex items-center gap-3 py-2.5">
                        <span
                          className={[
                            'lp-mono grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-medium',
                            i < 2
                              ? 'bg-[var(--lp-sage-ink)] text-[var(--lp-sage)]'
                              : 'border-[1.5px] border-dashed border-[var(--lp-sage-ink)] text-[var(--lp-sage-ink)]',
                          ].join(' ')}
                        >
                          {i < 2 ? '✓' : i + 1}
                        </span>
                        <span className={['text-sm', i < 2 ? 'lp-soft line-through decoration-1' : 'font-semibold'].join(' ')}>
                          {step}
                        </span>
                        {i === 2 && <span className="lp-mono lp-soft ml-auto text-[11px]">Paso 3/3</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </div>

            {/* 02 — AI document validation */}
            <div data-reveal className="lg:col-span-5" style={{ ['--d' as string]: '90ms' }}>
              <article className="lp-card flex h-full flex-col p-7 sm:p-9" data-tone="butter">
                <span className="lp-card-num lp-mono text-[11px] font-medium">02</span>
                <h3 className="lp-display text-[1.9rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[2.2rem]">
                  Documentos con validación IA
                </h3>
                <p className="lp-pretty mt-3 text-base leading-relaxed opacity-80">
                  Subes el PDF y el sistema evalúa legibilidad, formato y validez. El equipo legal ve la confianza y decide.
                </p>
                <div className="mt-auto pt-10" aria-hidden="true">
                  <div className="lp-paper lp-tilt-r p-4 text-[var(--lp-ink)]">
                    <div className="flex items-center gap-3">
                      <span className="lp-mono grid h-9 w-8 shrink-0 place-items-center rounded-[3px] bg-[var(--lp-stamp)] text-[9px] font-medium text-[#fff8ef]">
                        PDF
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between">
                          <span className="text-sm font-semibold">Nivel de confianza</span>
                          <span className="lp-display lp-ok text-lg font-bold tabular-nums">87%</span>
                        </div>
                        <div className="lp-meter lp-ok mt-1.5">
                          <span style={{ width: '87%' }} />
                        </div>
                      </div>
                    </div>
                    <div className="lp-mono lp-soft mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                      <span>✓ Legibilidad</span>
                      <span>✓ Formato</span>
                      <span>✓ Validez</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* 03 — follow-up with a trail */}
            <div data-reveal className="lg:col-span-12" style={{ ['--d' as string]: '140ms' }}>
              <article className="lp-card grid gap-10 p-7 sm:p-9 lg:grid-cols-12 lg:items-center" data-tone="sky">
                <span className="lp-card-num lp-mono text-[11px] font-medium">03</span>
                <div className="lg:col-span-5">
                  <h3 className="lp-display text-[1.9rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[2.2rem]">
                    Acompañamiento con rastro
                  </h3>
                  <p className="lp-pretty mt-3 max-w-md text-base leading-relaxed opacity-80">
                    Estados, notas y comunicación junto al expediente: el cliente entiende; el abogado no persigue piezas sueltas.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-7" aria-hidden="true">
                  {['Revisión', 'Observaciones', 'Trámite en curso'].map((state, i) => (
                    <div key={state} className="contents">
                      {i > 0 && <span className="lp-trail hidden h-px flex-1 sm:block" />}
                      <span
                        className={[
                          'lp-mono inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-[12px] font-medium',
                          i === 2
                            ? 'bg-[var(--lp-sky-ink)] text-[var(--lp-sky)]'
                            : 'border-[1.5px] border-[var(--lp-sky-ink)]/40',
                        ].join(' ')}
                      >
                        {i === 2 && <span className="lp-pulse h-1.5 w-1.5 rounded-full bg-current" />}
                        {state}
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* AI — ink panel on the desk */}
      <section className="relative px-3 sm:px-5">
        <div className={`${CONTAINER} lp-panel max-w-[1300px] px-5 py-20 sm:px-12 sm:py-24 lg:px-16`}>
          <div className="relative z-10 grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6" data-reveal>
              <h2 className="lp-display text-[clamp(2.3rem,4.6vw,3.75rem)] leading-[0.98]">
                La IA revisa el documento.{' '}
                <span className="lp-serif font-normal tracking-[-0.01em]">El abogado decide el caso.</span>
              </h2>
              <p className="lp-panel-soft lp-pretty mt-7 max-w-xl text-lg leading-relaxed">
                Al subir un PDF, el sistema analiza legibilidad, formato y validez legal.
                Ves el estado en tu panel — <em className="lp-hl not-italic">Analizando</em>,{' '}
                <em className="lp-hl not-italic">Correcto</em> o revisión manual —
                y el equipo legal abre el visor con{' '}
                <strong className="font-semibold text-[var(--lp-panel-fg)]">Insights de IA</strong> y nivel de confianza.
              </p>
              <p className="lp-panel-soft mt-5 max-w-xl border-l-2 border-[var(--lp-stamp)] pl-4 text-base leading-relaxed">
                No sustituye el dictamen: acelera lo mecánico para que el tiempo humano vaya a lo que importa.
              </p>
            </div>
            <div className="lg:col-span-6" data-reveal style={{ ['--d' as string]: '120ms' }}>
              <DemoInsightsPanel />
              <p className="lp-mono lp-panel-soft mt-6 text-center text-[11px] opacity-70">
                Vista ilustrativa basada en el visor real del expediente
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client story — ruled list */}
      <section className="relative px-5 py-24 sm:px-8 sm:py-32">
        <div className={`${CONTAINER} grid gap-14 lg:grid-cols-12 lg:gap-10`}>
          <div className="lg:col-span-5" data-reveal>
            <div className="lg:sticky lg:top-28">
              <h2 className="lp-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95]">
                Para ti: claridad{' '}
                <span className="lp-serif font-normal tracking-[-0.01em]">sin burocracia fría</span>
              </h2>
              <p className="lp-soft lp-pretty mt-6 max-w-md text-lg leading-relaxed">
                La interfaz habla claro. Tú avanzas; el sistema te dice qué falta y qué ya está listo.
              </p>
              <div className="mt-9">
                <CtaLink />
              </div>
            </div>
          </div>

          <ol className="lp-list lg:col-span-7 lg:col-start-6">
            {CLIENT_POINTS.map((item, i) => (
              <li
                key={item.title}
                data-reveal
                className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 px-2 py-9 sm:grid-cols-[4rem_1fr_auto] sm:px-4"
                style={{ ['--d' as string]: `${i * 80}ms` }}
              >
                <span className="lp-mono lp-soft pt-2 text-sm">0{i + 1}</span>
                <div>
                  <h3 className="lp-display text-[1.75rem] font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[2rem]">
                    {item.title}
                  </h3>
                  <p className="lp-soft lp-pretty mt-3 max-w-lg text-base leading-relaxed sm:text-lg">{item.body}</p>
                </div>
                <span className="lp-dot hidden h-4 w-4 sm:mt-3 sm:block" data-tone={item.tone} aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Lawyer — index cards on the desk */}
      <section className="relative bg-[var(--lp-paper-2)] px-5 py-24 sm:px-8 sm:py-32">
        <div className={CONTAINER}>
          <div className="max-w-3xl" data-reveal>
            <h2 className="lp-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95]">
              Para el equipo legal:{' '}
              <span className="lp-serif font-normal tracking-[-0.01em]">tiempo que vuelve al caso</span>
            </h2>
            <p className="lp-soft lp-pretty mt-6 max-w-2xl text-lg leading-relaxed">
              Cuando el cliente llega con solicitud, familia y documentos ya filtrados por validación,
              el abogado deja de perseguir PDFs por WhatsApp y se concentra en revisar, orientar y comunicar.
            </p>
          </div>

          <ul className="mt-16 grid gap-6 md:mt-20 md:grid-cols-3 md:gap-8">
            {LAWYER_NOTES.map((note, i) => (
              <li key={note.title} data-reveal style={{ ['--d' as string]: `${i * 100}ms` }}>
                <article
                  className="lp-note h-full px-6 pb-8 pt-5"
                  style={{ ['--r' as string]: note.rotate, ['--y' as string]: note.offset }}
                >
                  <h3 className="lp-display flex h-[2.6rem] items-center text-[1.35rem] font-semibold tracking-[-0.03em]">
                    {note.title}
                  </h3>
                  <p className="lp-soft mt-4 text-base leading-[1.6rem]">{note.body}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CaminoJourney />

      {/* Close */}
      <section className="relative px-5 pb-28 sm:px-8 sm:pb-36">
        <div className={`${CONTAINER} border-t border-[var(--lp-line)] pt-20 sm:pt-28`}>
          <div className="grid items-end gap-12 lg:grid-cols-12" data-reveal>
            <div className="lg:col-span-9">
              <h2 className="lp-display text-[clamp(3rem,8.5vw,7.5rem)] leading-[0.88] tracking-[-0.05em]">
                Empieza tu trámite{' '}
                <span className="lp-serif font-normal tracking-[-0.02em]">cuando estés listo</span>
              </h2>
              <p className="lp-soft lp-pretty mt-8 max-w-xl text-lg leading-relaxed">
                Abre tu cuenta, completa tu solicitud y deja que la validación y el equipo legal
                acompañen el resto del camino.
              </p>
              <div className="mt-10">
                <CtaLink />
              </div>
            </div>
            <div className="hidden justify-self-end lg:col-span-3 lg:block" aria-hidden="true">
              <div className="lp-orbit h-44 w-44">
                <svg className="lp-orbit-text" viewBox="0 0 200 200">
                  <defs>
                    <path id="lp-orbit-path" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
                  </defs>
                  <text className="lp-mono" fill="currentColor" fontSize="14.5" letterSpacing="3" textLength="462" lengthAdjust="spacing">
                    <textPath href="#lp-orbit-path">100% DIGITAL · ACOMPAÑAMIENTO LEGAL ·</textPath>
                  </text>
                </svg>
                <ArrowIcon className="h-9 w-9 -rotate-45" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 pb-10 sm:px-8">
        <div className={`${CONTAINER} flex flex-col gap-4 border-t border-[var(--lp-line)] pt-8 sm:flex-row sm:items-center sm:justify-between`}>
          <BrandLogo size="sm" />
          <p className="lp-mono lp-soft text-xs">© 2026 Platform Migratory. Todos los derechos reservados.</p>
        </div>
      </footer>
    </main>
  );
};
