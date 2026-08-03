import { cn } from '../../utils/cn';

interface LoadingScreenProps {
  message?: string;
  fullScreen?: boolean;
  className?: string;
}

export const LoadingScreen = ({
  message = 'Cargando...',
  fullScreen = true,
  className,
}: LoadingScreenProps) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-5 bg-background',
        fullScreen
          ? 'fixed inset-0 z-[200] min-h-screen w-full'
          : 'min-h-[50vh] w-full py-16',
        className
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="relative flex h-12 w-12 items-center justify-center">
        <span
          className="absolute inset-0 rounded-[12px] bg-primary/15 animate-pulse"
          aria-hidden="true"
        />
        <span className="relative flex h-12 w-12 items-center justify-center rounded-[12px] bg-brand font-display text-sm font-bold tracking-tight text-white shadow-sm">
          PM
        </span>
      </div>

      <div className="w-44 h-1 rounded-full bg-border overflow-hidden">
        <div className="h-full w-2/5 rounded-full bg-primary loading-bar" />
      </div>

      <p className="text-sm text-muted">{message}</p>
      <span className="sr-only">{message}</span>
    </div>
  );
};
