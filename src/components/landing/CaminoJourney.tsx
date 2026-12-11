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
    tone: 'sage' as const,
    vignette: 'form' as const,
  },
  {
    title: 'Subes y validas documentos',
    body: 'Reúnes lo necesario. El sistema valida; tú corriges si hace falta.',
    tone: 'butter' as const,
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
      <circle cx="40" cy="40" r="18" stroke="currentColor" strokeWidth="2" opacity="0.5" className="lp-ring" />
      <circle cx="40" cy="40" r="26" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
    </svg>
  );
}

export const CaminoJourney = ({ className }: { className?: string }) => {
  return (
    <section className={cn('relative px-5 py-24 sm:px-8 sm:py-32', className)}>
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <h2 className="lp-display text-[clamp(2.4rem,5.5vw,4.25rem)] leading-[0.95] lg:col-span-7">
            Así se cuenta <span className="lp-serif font-normal tracking-[-0.01em]">tu camino</span>
          </h2>
          <p className="lp-soft lp-pretty max-w-md text-lg leading-relaxed lg:col-span-5 lg:justify-self-end">
            Un trayecto con paradas reales — de abrir la cuenta a seguir el estado —
            sin atajos inventados ni promesas de resultado.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-10 md:mt-24 md:grid-cols-4 md:gap-6">
          <span
            className="lp-route-line pointer-events-none absolute left-[2.25rem] right-[12%] top-[2.25rem] hidden h-px md:block"
            aria-hidden="true"
          />
          <span
            className="lp-route-line-v pointer-events-none absolute bottom-10 left-[2.25rem] top-4 w-px md:hidden"
            aria-hidden="true"
          />

          {STOPS.map((stop, i) => (
            <li
              key={stop.title}
              data-reveal
              className="relative flex gap-5 md:flex-col md:gap-6"
              style={{ ['--d' as string]: `${i * 110}ms` }}
            >
              <div
                className="lp-stop-vignette relative z-10 grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-2xl p-3.5"
                data-tone={stop.tone}
              >
                <Vignette kind={stop.vignette} />
                <span className="lp-stop-badge lp-mono absolute -right-2 -top-2 h-7 w-7 text-[11px] font-medium">
                  {i + 1}
                </span>
              </div>
              <div className="min-w-0 pt-1 md:pr-4">
                <h3 className="lp-display text-[1.45rem] font-semibold leading-[1.1] tracking-[-0.03em]">
                  {stop.title}
                </h3>
                <p className="lp-soft lp-pretty mt-2.5 text-base leading-relaxed">{stop.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
