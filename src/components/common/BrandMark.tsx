import { useId } from 'react';
import { cn } from '../../utils/cn';

/**
 * Platform Migratory symbol: a case file whose route rises to its destination
 * (the stamp-red dot). The route is a true knockout, so the mark sits on any
 * background. Folder colour follows `currentColor`.
 * Geometry is shared with public/brand/*.svg — keep both in sync.
 */
export const BrandMark = ({ className, title }: { className?: string; title?: string }) => {
  // useId output contains ":" / "«»", which some engines reject inside url(#…).
  const maskId = `pm-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  return (
    <svg
      viewBox="0 0 48 48"
      className={cn('shrink-0', className)}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
        <rect width="48" height="48" fill="#fff" />
        <path
          d="M12.5 34.5c7.5 0 8-11.5 16.5-11.5"
          fill="none"
          stroke="#000"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </mask>
      <path
        d="M5 12a4 4 0 0 1 4-4h8.2a3 3 0 0 1 2.5 1.3L22.4 13H39a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
      <circle cx="33.5" cy="23" r="4.6" fill="var(--color-brand-stamp)" />
    </svg>
  );
};
