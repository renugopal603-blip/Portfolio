import { useEffect } from 'react';

/**
 * Prevents background document scrolling while a modal or drawer is open.
 */
export function useScrollLock(isLocked) {
  useEffect(() => {
    if (!isLocked) return undefined;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isLocked]);
}
