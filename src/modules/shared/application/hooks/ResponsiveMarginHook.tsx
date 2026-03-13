import { useCallback, useEffect, useState } from 'react';

export const ResponsiveMarginHook = (margins: { [key: string]: string }) => {
  const [currentMargin, setCurrentMargin] = useState(() => {
    if (typeof window === 'undefined') return margins.md;
    return window.innerWidth < 640
      ? margins.xs
      : window.innerWidth < 768
        ? margins.sm
        : window.innerWidth < 1170
          ? margins.md
          : window.innerWidth < 1280
            ? margins.lg
            : margins.xl;
  });

  const handleResize = useCallback(() => {
    if (window.innerWidth < 640) {
      setCurrentMargin(margins.xs);
    } else if (window.innerWidth < 768) {
      setCurrentMargin(margins.sm);
    } else if (window.innerWidth < 1170) {
      setCurrentMargin(margins.md);
    } else if (window.innerWidth < 1280) {
      setCurrentMargin(margins.lg);
    } else {
      setCurrentMargin(margins.xl);
    }
  }, [margins]);

  useEffect(() => {
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [handleResize]);

  return currentMargin;
};
