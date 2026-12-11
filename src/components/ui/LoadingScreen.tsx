import { cn } from '../../utils/cn';
import { BrandMark } from '../common/BrandMark';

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
      <BrandMark className="h-12 w-12 animate-pulse text-brand-ink dark:text-brand-paper" />

      <div className="w-44 h-1 rounded-full bg-border overflow-hidden">
        <div className="h-full w-2/5 rounded-full bg-primary loading-bar" />
      </div>

      <p className="text-sm text-muted">{message}</p>
      <span className="sr-only">{message}</span>
    </div>
  );
};
