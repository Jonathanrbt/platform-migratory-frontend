import { cn } from '../../utils/cn';

/**
 * Hero-only scene: an expediente assembling into lawyer review —
 * distinct from the AI document validation panel further down.
 */
export const HeroExpedienteScene = ({ className }: { className?: string }) => {
  return (
    <div className={cn('landing-expediente relative', className)} aria-hidden="true">
      <div className="landing-desk absolute inset-0 rounded-2xl" />
      <div className="landing-desk-glow pointer-events-none absolute -right-6 -top-8 h-40 w-40 rounded-full" />

      <div className="relative z-10 px-3 pb-2 pt-4 sm:px-5 sm:pt-6">
        <div className="landing-folder relative mx-auto max-w-[340px]">
          <div className="landing-folder-tab absolute -top-3 left-6 h-7 w-24 rounded-t-md bg-[var(--landing-amber)]/90" />
          <div className="landing-folder-body relative overflow-hidden rounded-xl border border-[var(--landing-line)] bg-[color-mix(in_srgb,var(--landing-cream)_40%,#fff)] shadow-xl dark:bg-[#1A1F27]">
            <div className="border-b border-[var(--landing-line)] px-4 py-3">
              <p className="font-display text-sm font-semibold tracking-tight text-[var(--landing-ink)]">
                Expediente · Regularización 2026
              </p>
              <p className="mt-0.5 text-[11px] text-[var(--landing-ink-soft)]">
                Cliente · en acompañamiento legal
              </p>
            </div>

            <ul className="relative space-y-2.5 px-4 py-4">
              <li className="landing-sheet landing-sheet-1 flex items-center gap-3 rounded-lg border border-[var(--landing-line)] bg-surface px-3 py-2.5 shadow-sm">
                <span className="landing-sheet-mark h-2 w-2 shrink-0 rounded-full bg-[var(--landing-teal)]" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-foreground">Solicitud</p>
                  <p className="text-[11px] text-muted">Datos, situación y antecedentes</p>
                </div>
                <span className="landing-sheet-check text-[10px] font-medium text-success">Lista</span>
              </li>
              <li className="landing-sheet landing-sheet-2 flex items-center gap-3 rounded-lg border border-[var(--landing-line)] bg-surface px-3 py-2.5 shadow-sm">
                <span className="landing-sheet-mark h-2 w-2 shrink-0 rounded-full bg-[var(--landing-sky)]" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-foreground">Grupo familiar</p>
                  <p className="text-[11px] text-muted">Integrantes del trámite</p>
                </div>
                <span className="landing-sheet-check text-[10px] font-medium text-success">Lista</span>
              </li>
              <li className="landing-sheet landing-sheet-3 flex items-center gap-3 rounded-lg border border-[var(--landing-line)] bg-surface px-3 py-2.5 shadow-sm">
                <span className="landing-sheet-mark h-2 w-2 shrink-0 rounded-full bg-[var(--landing-amber)]" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-foreground">Documentos</p>
                  <p className="text-[11px] text-muted">Expediente reunido</p>
                </div>
                <span className="landing-sheet-check text-[10px] font-medium text-success">Lista</span>
              </li>
            </ul>

            <div className="landing-status-ribbon mx-4 mb-4 flex items-center gap-2 rounded-md bg-primary/10 px-3 py-2">
              <span className="landing-status-dot h-1.5 w-1.5 rounded-full bg-primary" />
              <p className="text-xs font-medium text-primary">En revisión por abogado</p>
            </div>
          </div>
        </div>

        <div className="landing-seal pointer-events-none absolute -right-1 bottom-6 sm:right-2 sm:bottom-8">
          <div className="landing-seal-ring flex h-[88px] w-[88px] items-center justify-center rounded-full border-[3px] border-[var(--landing-coral)]/80 bg-[color-mix(in_srgb,var(--landing-cream)_70%,#fff)] shadow-lg dark:bg-[#243040]">
            <div className="text-center">
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--landing-coral)]">
                Revisado
              </p>
              <p className="mt-0.5 text-[9px] font-medium text-[var(--landing-ink-soft)]">
                Equipo legal
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
