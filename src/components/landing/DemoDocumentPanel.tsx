import { CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';

/** Decorative miniature of DocumentViewer Insights — used once in the AI section. */
export const DemoInsightsPanel = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        'landing-insights overflow-hidden rounded-xl border border-border bg-surface shadow-xl',
        className
      )}
      aria-hidden="true"
    >
      <div className="flex min-h-[220px] flex-col md:flex-row">
        <div className="relative flex flex-1 flex-col bg-[#E8E4DC] p-4 dark:bg-[#1A1F27]">
          <div className="mb-3 flex justify-end">
            <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              Abrir PDF completo
            </span>
          </div>
          <div className="landing-pdf-sheet relative mx-auto w-full max-w-[200px] flex-1 rounded-sm bg-white shadow-md dark:bg-[#2A3140]">
            <div className="landing-scan-line" />
            <div className="space-y-2 p-4 pt-5">
              <div className="h-2 w-3/4 rounded-full bg-[#1E3A5F]/20 dark:bg-white/20" />
              <div className="h-1.5 w-full rounded-full bg-[#1E3A5F]/10 dark:bg-white/12" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#1E3A5F]/10 dark:bg-white/12" />
              <div className="mt-4 h-16 rounded-md bg-[#1E3A5F]/8 dark:bg-white/10" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#1E3A5F]/10 dark:bg-white/12" />
              <div className="h-1.5 w-full rounded-full bg-[#1E3A5F]/10 dark:bg-white/12" />
            </div>
            <p className="absolute bottom-2 left-0 right-0 text-center text-[10px] text-muted">
              Página 1 de 3
            </p>
          </div>
        </div>
        <aside className="w-full border-t border-border bg-surface p-4 md:w-[42%] md:border-l md:border-t-0">
          <h4 className="text-sm font-semibold text-foreground">Insights de IA</h4>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-muted">Nivel de Confianza</span>
            <span className="font-semibold text-success">87%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-background">
            <div className="landing-confidence-fill h-full w-[87%] rounded-full bg-success" />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Probabilidad de que el documento sea válido y cumpla con los requisitos.
          </p>
          <div className="mt-5 space-y-2 border-t border-border pt-4">
            <p className="text-xs font-medium text-foreground">Checks del sistema</p>
            <CheckRow label="Legibilidad" ok />
            <CheckRow label="Formato PDF" ok />
            <CheckRow label="Validez legal" ok />
          </div>
        </aside>
      </div>
    </div>
  );
};

function CheckRow({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <CheckCircle2 size={14} className={ok ? 'text-success' : 'text-muted'} />
      <span className="text-muted">{label}</span>
    </div>
  );
}
