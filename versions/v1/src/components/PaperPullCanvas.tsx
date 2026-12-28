import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Paper Look interactive push-pinned illustration card ("The Pull"),
 * powered by GSAP elastic spring physics. Drag or tap to pull the ribbons
 * bridging Business Strategy and Data Engineering.
 */
export function PaperPullCanvas() {
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const animObj = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const animateTo = (tx: number, ty: number, elastic = false) => {
    gsap.killTweensOf(animObj.current);
    gsap.to(animObj.current, {
      x: tx,
      y: ty,
      duration: elastic ? 0.85 : 0.14,
      ease: elastic ? 'elastic.out(1, 0.4)' : 'power2.out',
      onUpdate: () => {
        setPull({ x: animObj.current.x, y: animObj.current.y });
      },
    });
  };

  useEffect(() => {
    const onUp = () => {
      if (dragging.current) {
        dragging.current = false;
        animateTo(0, 0, true);
      }
    };
    window.addEventListener('pointerup', onUp);
    return () => window.removeEventListener('pointerup', onUp);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || !boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = Math.max(-55, Math.min(55, (e.clientX - cx) * 0.45));
    const dy = Math.max(-35, Math.min(35, (e.clientY - cy) * 0.45));
    animateTo(dx, dy, false);
  };

  const cx = 210 + pull.x;
  const cy = 148 + pull.y;

  return (
    <div style={{ position: 'relative' }}>
      {/* Push pins */}
      <span className="push-pin" style={{ top: -6, left: 26, background: 'var(--coral)' }} />
      <span className="push-pin" style={{ top: -6, right: 26, background: 'var(--teal)' }} />

      <div
        ref={boxRef}
        className="paper-card"
        onPointerDown={(e) => {
          dragging.current = true;
          handlePointerMove(e);
        }}
        onPointerMove={handlePointerMove}
        onClick={() => {
          if (!dragging.current) {
            animateTo((Math.random() - 0.5) * 44, -18, true);
            setTimeout(() => animateTo(0, 0, true), 260);
          }
        }}
        style={{
          padding: 14,
          background: '#fbf7ee',
          cursor: 'grab',
          userSelect: 'none',
          touchAction: 'none',
        }}
      >
        <svg viewBox="0 0 420 270" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Paper texture dots */}
          <defs>
            <pattern id="paper-dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.8" fill="rgba(29,27,24,0.12)" />
            </pattern>
          </defs>
          <rect width="420" height="270" rx="10" fill="url(#paper-dots)" />

          {/* Left Anchor: Business Strategy */}
          <g transform="translate(18, 22)">
            <rect
              width="126"
              height="38"
              rx="10"
              fill="#fde8e2"
              stroke="#1d1b18"
              strokeWidth="1.5"
            />
            <text x="12" y="16" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#8a8378">
              01 · CLARITY
            </text>
            <text x="12" y="30" fontSize="11.5" fontWeight="700" fill="#1d1b18">
              Business &amp; KPIs
            </text>
          </g>

          {/* Right Anchor: Data & Tech */}
          <g transform="translate(274, 22)">
            <rect
              width="128"
              height="38"
              rx="10"
              fill="#cfe3df"
              stroke="#1d1b18"
              strokeWidth="1.5"
            />
            <text x="12" y="16" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#4a453e">
              02 · EXECUTION
            </text>
            <text x="12" y="30" fontSize="11.5" fontWeight="700" fill="#1d1b18">
              Data &amp; Agile QA
            </text>
          </g>

          {/* Tensioned Ribbons */}
          <path
            d={`M 82 60 Q ${120 + pull.x * 0.4} ${128 + pull.y * 0.4} ${cx - 24} ${cy - 6}`}
            fill="none"
            stroke="#e4664a"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d={`M 338 60 Q ${300 + pull.x * 0.4} ${128 + pull.y * 0.4} ${cx + 24} ${cy - 6}`}
            fill="none"
            stroke="#2f7f7a"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Center Character: Krishna bridging both */}
          <g transform={`translate(${cx}, ${cy})`}>
            {/* Shadow */}
            <ellipse cx="0" cy="48" rx="34" ry="8" fill="rgba(29,27,24,0.12)" />
            {/* Body */}
            <path
              d="M -22 10 L 22 10 L 26 42 L -26 42 Z"
              fill="#3b4a6b"
              stroke="#1d1b18"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Arms holding ribbons */}
            <path
              d="M -22 14 L -34 -8 M 22 14 L 34 -8"
              stroke="#1d1b18"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Head */}
            <circle cx="0" cy="-12" r="21" fill="#dfb08f" stroke="#1d1b18" strokeWidth="1.8" />
            {/* Hair */}
            <path
              d="M -20 -15 C -20 -36, 20 -36, 20 -15 C 12 -24, -12 -24, -20 -15 Z"
              fill="#1d1b18"
            />
            {/* Glasses */}
            <rect x="-15" y="-16" width="12" height="8" rx="2.5" fill="#fff" fillOpacity="0.4" stroke="#1d1b18" strokeWidth="1.5" />
            <rect x="3" y="-16" width="12" height="8" rx="2.5" fill="#fff" fillOpacity="0.4" stroke="#1d1b18" strokeWidth="1.5" />
            <line x1="-3" y1="-12" x2="3" y2="-12" stroke="#1d1b18" strokeWidth="1.5" />
            <path d="M -6 -2 Q 0 3 6 -2" fill="none" stroke="#1d1b18" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Handwritten checklist on card */}
          <g transform="translate(274, 198)" fontFamily="Caveat, cursive" fontSize="14" fill="#4a453e">
            <text x="0" y="0">☑ Requirements (BRD/FRD)</text>
            <text x="0" y="18">☑ Medallion &amp; Power BI</text>
            <text x="0" y="36">☑ 15-Day Sprints &amp; UAT</text>
          </g>

          <text
            x="16"
            y="250"
            fontFamily="Caveat, cursive"
            fontSize="16"
            fill="#8a8378"
          >
            — the bridge (drag or tap Krishna)
          </text>
        </svg>
      </div>
    </div>
  );
}
