import { ReactNode, Suspense, useEffect, useRef, useState } from 'react';

interface LazySectionProps {
  id?: string;
  minHeight?: number;
  rootMargin?: string;
  eagerAfterMs?: number;
  look?: 'glass' | 'paper';
  children: ReactNode;
}

/**
 * Mounts below-the-fold chunks ahead of the scroll cursor (large rootMargin) and
 * also once background idle warmup completes, while keeping minHeight reserved so
 * scrolling stays fluid with zero layout shift.
 */
export function LazySection({
  id,
  minHeight = 360,
  rootMargin = '950px 0px',
  eagerAfterMs = 1800,
  look = 'glass',
  children,
}: LazySectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (shouldMount) return;
    const el = hostRef.current;

    const io =
      typeof IntersectionObserver !== 'undefined' && el
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) {
                setShouldMount(true);
                io?.disconnect();
              }
            },
            { rootMargin }
          )
        : null;

    if (io && el) io.observe(el);

    // Mount once background warmup window passes so even instant jump-scrolls are ready
    const fallbackTimer = window.setTimeout(() => {
      setShouldMount(true);
    }, eagerAfterMs);

    return () => {
      io?.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [shouldMount, rootMargin, eagerAfterMs]);

  const placeholder = (
    <div
      style={{
        minHeight,
        display: 'grid',
        placeItems: 'center',
        padding: '32px 24px',
        color: look === 'glass' ? 'rgba(255,255,255,0.35)' : 'rgba(29,27,24,0.42)',
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: '0.12em',
      }}
    >
      PREPARING SECTION…
    </div>
  );

  return (
    <div ref={hostRef} id={id ? `${id}-lazy-wrap` : undefined} className="defer-section">
      {shouldMount ? <Suspense fallback={placeholder}>{children}</Suspense> : placeholder}
    </div>
  );
}
