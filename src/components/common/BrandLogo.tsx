import { cn } from '../../utils/cn';

interface BrandLogoProps {
  variant?: 'default' | 'onDark' | 'markOnly';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showWordmark?: boolean;
}

const markSizes = {
  sm: 'h-8 w-8 text-[11px]',
  md: 'h-9 w-9 text-xs',
  lg: 'h-11 w-11 text-sm',
};

const wordSizes = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-2xl',
};

export const BrandLogo = ({
  variant = 'default',
  size = 'md',
  className,
  showWordmark = true,
}: BrandLogoProps) => {
  const onDark = variant === 'onDark';

  return (
    <div className={cn('flex items-center gap-2.5 min-w-0', className)}>
      <div
        className={cn(
          'shrink-0 rounded-[10px] flex items-center justify-center font-display font-semibold tracking-tight',
          markSizes[size],
          onDark ? 'bg-white/15 text-white' : 'bg-brand text-white'
        )}
        aria-hidden="true"
      >
        PM
      </div>
      {showWordmark && variant !== 'markOnly' && (
        <span
          className={cn(
            'font-display font-semibold tracking-tight leading-tight',
            size === 'sm' ? 'text-[13px]' : wordSizes[size],
            onDark ? 'text-white' : 'text-primary'
          )}
        >
          {size === 'sm' ? (
            <>
              <span className="block">Platform</span>
              <span className="block -mt-0.5">Migratory</span>
            </>
          ) : (
            'Platform Migratory'
          )}
        </span>
      )}
    </div>
  );
};
