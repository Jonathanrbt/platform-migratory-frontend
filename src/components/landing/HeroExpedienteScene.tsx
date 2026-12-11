import { cn } from '../../utils/cn';

const ROWS = [
  { title: 'Solicitud', body: 'Datos, situación y antecedentes' },
  { title: 'Grupo familiar', body: 'Integrantes del trámite' },
  { title: 'Documentos', body: 'Expediente reunido' },
] as const;

/**
 * Hero-only object: a manila case file on the desk, its sheets ticked off
 * and stamped by the legal team. Purely decorative.
 */
export const HeroExpedienteScene = ({ className }: { className?: string }) => {
  return (
    <div className={cn('lp-desk', className)} aria-hidden="true">
      <div className="lp-sheet-back" />

      <div className="lp-folder">
        <div className="lp-folder-tab lp-mono text-[11px] font-medium uppercase tracking-[0.14em]">
          Expediente
        </div>

        <div className="lp-folder-body flex flex-col gap-4 pb-7">
          <div className="lp-paper px-5 pb-2 pt-4">
            <p className="lp-display text-[1.15rem] font-semibold leading-tight tracking-[-0.02em]">
              Expediente · Regularización 2026
            </p>
            <p className="lp-mono lp-soft mt-1 text-[11px]">Cliente · en acompañamiento legal</p>

            <ul className="mt-3">
              {ROWS.map((row, i) => (
                <li key={row.title} className="lp-row flex items-center gap-3 py-3">
                  <span className="lp-tick h-5 w-5 shrink-0">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                      <path
                        d="M3 8.5l3 3 7-7.5"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ ['--d' as string]: `${700 + i * 260}ms` }}
                      />
                    </svg>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-tight">{row.title}</p>
                    <p className="lp-soft text-xs">{row.body}</p>
                  </div>
                  <span className="lp-mono lp-ok text-[11px] font-medium">Lista</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lp-sticky ml-4 flex w-fit items-center gap-2 rounded-[3px] px-3.5 py-2.5">
            <span className="lp-pulse h-1.5 w-1.5 rounded-full bg-current" />
            <p className="text-[13px] font-semibold">En revisión por abogado</p>
          </div>
        </div>
      </div>

      <svg className="lp-clip" viewBox="0 0 24 64" fill="none">
        <path
          d="M8 22V10a4 4 0 0 1 8 0v40a7 7 0 0 1-14 0V16"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <div className="lp-stamp">
        <div className="text-center">
          <p className="lp-display text-[1.05rem] font-extrabold uppercase tracking-[0.1em]">Revisado</p>
          <p className="lp-mono mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em]">Equipo legal</p>
        </div>
      </div>
    </div>
  );
};
