import { cn } from '../../utils/cn';
import { BrandMark } from './BrandMark';

interface BrandLogoProps {
  variant?: 'default' | 'onDark' | 'markOnly';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showWordmark?: boolean;
}

const markSizes = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
  lg: 'h-11 w-11',
};

const wordSizes = {
  sm: 'text-[17px]',
  md: 'text-[19px]',
  lg: 'text-2xl',
};

/** Horizontal lockup: symbol + "Platform" (grotesque) + "Migratory" (serif italic). */
export const BrandLogo = ({
  variant = 'default',
  size = 'md',
  className,
  showWordmark = true,
}: BrandLogoProps) => {
  const onDark = variant === 'onDark';
  const tone = onDark ? 'text-brand-paper' : 'text-brand-ink dark:text-brand-paper';
  const withWordmark = showWordmark && variant !== 'markOnly';

  return (
    <div className={cn('flex min-w-0 items-center gap-2.5', tone, className)}>
      <BrandMark className={markSizes[size]} title={withWordmark ? undefined : 'Platform Migratory'} />
      {withWordmark && (
        <span className={cn('whitespace-nowrap leading-none', wordSizes[size])}>
          <span className="font-brand font-bold tracking-[-0.04em]">Platform</span>{' '}
          <span className="font-brand-serif text-[1.1em] italic tracking-[-0.01em]">Migratory</span>
        </span>
      )}
    </div>
  );
};
