import { useEffect, useRef, useState } from 'react';

interface FigmaChromeProps {
  look: 'glass' | 'paper';
  activeSection: string;
}

const MINIMAP_NODES = [
  { id: 'hero', label: 'Hero', width: '100%' },
  { id: 'orgs', label: 'Teams', width: '85%' },
  { id: 'practice', label: 'Practice', width: '92%' },
  { id: 'work', label: 'Work', width: '96%' },
  { id: 'timeline', label: 'Experience', width: '88%' },
  { id: 'footer', label: 'Macropad', width: '100%' },
];

export function FigmaChrome({ look, activeSection }: FigmaChromeProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [cursorBig, setCursorBig] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (look !== 'glass') return;
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMove = (e: MouseEvent) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      const target = e.target as HTMLElement | null;
      const isInteractive = !!target?.closest(
        'a, button, [role="tab"], [data-cursor="big"], .folder-card'
      );
      setCursorBig(isInteractive);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [look]);

  if (look !== 'glass') return null;

  return (
    <>
      {/* Top & Left Figma-style Design Rulers */}
      <div className="gframe-top-ruler" aria-hidden="true">
        <span>KRISHNA_TELANG_PORTFOLIO · FRAME 1120 × AUTO</span>
        <span>Column 1120 · Scale 1:1 · {scrollPct}%</span>
      </div>
      <div className="gframe-left-ruler" aria-hidden="true">
        <div
          style={{
            marginTop: 30,
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            color: 'var(--g-blue)',
            letterSpacing: '0.08em',
          }}
        >
          Y:{scrollPct}%
        </div>
      </div>
      <div className="gframe-guide-l" aria-hidden="true" />
      <div className="gframe-guide-r" aria-hidden="true" />

      {/* Floating Page Minimap */}
      <aside className="pmap" aria-label="Page minimap">
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '8.5px',
            color: 'var(--g-ink-3)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: 2,
          }}
        >
          Map
        </span>
        {MINIMAP_NODES.map((node) => {
          const isActive = activeSection === node.id;
          return (
            <button
              key={node.id}
              type="button"
              title={node.label}
              onClick={() => {
                const el = document.getElementById(node.id);
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{ width: '100%', padding: '2px 0', display: 'flex' }}
            >
              <span
                className={`pmap-bar ${isActive ? 'active' : ''}`}
                style={{ width: isActive ? '100%' : node.width }}
              />
            </button>
          );
        })}
      </aside>

      {/* Difference-blend Custom Cursor */}
      <div
        ref={cursorRef}
        className={`g-cursor ${cursorBig ? 'big' : ''}`}
        aria-hidden="true"
      />
    </>
  );
}
