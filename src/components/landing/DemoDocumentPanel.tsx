import { cn } from '../../utils/cn';

const CHECKS = ['Legibilidad', 'Formato PDF', 'Validez legal'] as const;

/** Decorative miniature of DocumentViewer Insights — used once in the AI section. */
export const DemoInsightsPanel = ({ className }: { className?: string }) => {
  return (
    <div className={cn('lp-insights overflow-hidden', className)} aria-hidden="true">
      <div className="flex min-h-[240px] flex-col sm:flex-row">
        <div className="relative flex flex-1 flex-col bg-[color-mix(in_srgb,var(--lp-paper-2)_80%,transparent)] p-5">
          <div className="mb-4 flex justify-end">
            <span className="lp-mono rounded-full border border-[var(--lp-line)] px-2.5 py-1 text-[11px]">
              Abrir PDF completo
            </span>
          </div>
          <div className="lp-pdf relative mx-auto w-full max-w-[190px] flex-1 overflow-hidden pb-7">
            <div className="lp-scan" />
            <div className="space-y-2.5 p-4 pt-5">
              <div className="h-2 w-3/4 rounded-full bg-[var(--lp-ink)]/25" />
              <div className="h-1.5 w-full rounded-full bg-[var(--lp-ink)]/10" />
              <div className="h-1.5 w-5/6 rounded-full bg-[var(--lp-ink)]/10" />
              <div className="mt-3 h-14 rounded-sm bg-[var(--lp-ink)]/[0.06]" />
              <div className="h-1.5 w-2/3 rounded-full bg-[var(--lp-ink)]/10" />
            </div>
            <p className="lp-mono lp-soft absolute bottom-2 left-0 right-0 text-center text-[10px]">
              Página 1 de 3
            </p>
          </div>
        </div>

        <aside className="w-full border-t border-[var(--lp-line)] p-5 sm:w-[46%] sm:border-l sm:border-t-0">
          <h4 className="lp-display text-base font-semibold tracking-[-0.02em]">Insights de IA</h4>
          <div className="mt-5 flex items-baseline justify-between">
            <span className="lp-soft text-sm">Nivel de Confianza</span>
            <span className="lp-display lp-ok text-2xl font-bold tabular-nums tracking-[-0.03em]">87%</span>
          </div>
          <div className="lp-meter lp-ok mt-2">
            <span style={{ width: '87%' }} />
          </div>
          <p className="lp-soft mt-3 text-xs leading-relaxed">
            Probabilidad de que el documento sea válido y cumpla con los requisitos.
          </p>
          <div className="mt-5 space-y-2 border-t border-dashed border-[var(--lp-line)] pt-4">
            <p className="lp-mono text-[11px] font-medium uppercase tracking-[0.12em]">Checks del sistema</p>
            {CHECKS.map((label) => (
              <div key={label} className="flex items-center gap-2 text-xs">
                <svg viewBox="0 0 16 16" className="lp-ok h-3.5 w-3.5" fill="none">
                  <circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M5 8.3l2 2 4-4.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="lp-soft">{label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};
