import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { RotateCcw, Zap } from 'lucide-react';

const LEFT_REST = { x: 145, y: 66 };
const RIGHT_REST = { x: 495, y: 66 };
const LEFT_JOINED = { x: 292, y: 44 };
const RIGHT_JOINED = { x: 348, y: 44 };

/**
 * Paper Look interactive "The Connector" card:
 * - Renders /connector.png onto a canvas with the top static spark/plugs seamlessly
 *   cleaned into warm watercolor paper so the red & blue wires start far apart.
 * - Dragging anywhere across the card pulls the wires & plugs toward each other
 *   until they snap & join with an animated golden spark burst.
 * - A bottom "Reset" button smoothly animates the wires back apart.
 */
export function PaperPullCanvas() {
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const [leftPlug, setLeftPlug] = useState(LEFT_REST);
  const [rightPlug, setRightPlug] = useState(RIGHT_REST);
  const [connected, setConnected] = useState(false);
  const [draggingSide, setDraggingSide] = useState<'left' | 'right' | null>(null);

  const leftAnim = useRef({ ...LEFT_REST });
  const rightAnim = useRef({ ...RIGHT_REST });
  const draggingRef = useRef<'left' | 'right' | null>(null);
  const connectedRef = useRef(false);

  // Draw /connector.png and cleanly inpaint ONLY the top center plug+spark+upper-wire arcs
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = './connector.webp';
    img.onload = () => {
      const w = 920;
      const h = Math.round((img.naturalHeight / img.naturalWidth) * w);
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(img, 0, 0, w, h);

      const frame = ctx.getImageData(0, 0, w, h);
      const data = frame.data;

      const paperR = 250;
      const paperG = 238;
      const paperB = 221;

      const blendToPaper = (idx: number, strength: number) => {
        const p = idx * 4;
        data[p] = Math.round(data[p] * (1 - strength) + paperR * strength);
        data[p + 1] = Math.round(data[p + 1] * (1 - strength) + paperG * strength);
        data[p + 2] = Math.round(data[p + 2] * (1 - strength) + paperB * strength);
      };

      const distSeg = (px: number, py: number, ax: number, ay: number, bx: number, by: number) => {
        const dx = bx - ax;
        const dy = by - ay;
        const l2 = dx * dx + dy * dy;
        const t = l2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
        return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
      };

      for (let y = 0; y < h; y++) {
        const v = y / h;
        if (v > 0.42) continue;
        for (let x = 0; x < w; x++) {
          const u = x / w;
          const idx = y * w + x;

          const inSparkOval =
            Math.pow((u - 0.505) / 0.165, 2) + Math.pow((v - 0.115) / 0.135, 2) < 1;

          const dLeftHandArc = distSeg(u, v, 0.315, 0.36, 0.385, 0.155);
          const dLeftTopWire = distSeg(u, v, 0.0, 0.09, 0.39, 0.14);
          const dRightHandArc = distSeg(u, v, 0.655, 0.36, 0.61, 0.155);
          const dRightTopWire = distSeg(u, v, 1.0, 0.08, 0.60, 0.14);

          const onWire =
            dLeftHandArc < 0.024 ||
            dLeftTopWire < 0.025 ||
            dRightHandArc < 0.024 ||
            dRightTopWire < 0.025;

          const isHead = u > 0.41 && u < 0.595 && v > 0.225;
          if (isHead) continue;

          if (inSparkOval) {
            const r = Math.hypot((u - 0.505) / 0.165, (v - 0.115) / 0.135);
            const fade = r < 0.78 ? 1 : Math.max(0, 1 - (r - 0.78) / 0.22);
            blendToPaper(idx, fade);
          } else if (onWire) {
            const p = idx * 4;
            const rr = data[p];
            const gg = data[p + 1];
            const bb = data[p + 2];
            const isDarkInk = rr < 95 && gg < 95 && bb < 95;
            const isRedCable = rr > 140 && gg < 95 && bb < 95;
            const isBlueCable = bb > 105 && rr < 110;
            if (isDarkInk || isRedCable || isBlueCable) {
              blendToPaper(idx, 0.96);
            }
          }
        }
      }

      ctx.putImageData(frame, 0, 0);
    };
  }, []);

  const tweenPlugs = (lx: number, ly: number, rx: number, ry: number, elastic = true) => {
    gsap.killTweensOf(leftAnim.current);
    gsap.killTweensOf(rightAnim.current);

    gsap.to(leftAnim.current, {
      x: lx,
      y: ly,
      duration: elastic ? 0.75 : 0.1,
      ease: elastic ? 'elastic.out(1, 0.45)' : 'power2.out',
      onUpdate: () => setLeftPlug({ x: leftAnim.current.x, y: leftAnim.current.y }),
    });

    gsap.to(rightAnim.current, {
      x: rx,
      y: ry,
      duration: elastic ? 0.75 : 0.1,
      ease: elastic ? 'elastic.out(1, 0.45)' : 'power2.out',
      onUpdate: () => setRightPlug({ x: rightAnim.current.x, y: rightAnim.current.y }),
    });
  };

  const triggerJoin = () => {
    connectedRef.current = true;
    draggingRef.current = null;
    setDraggingSide(null);
    setConnected(true);
    tweenPlugs(LEFT_JOINED.x, LEFT_JOINED.y, RIGHT_JOINED.x, RIGHT_JOINED.y, true);
  };

  const handleReset = () => {
    connectedRef.current = false;
    draggingRef.current = null;
    setDraggingSide(null);
    setConnected(false);
    tweenPlugs(LEFT_REST.x, LEFT_REST.y, RIGHT_REST.x, RIGHT_REST.y, true);
  };

  const toSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 320, y: 150 };
    const rect = svg.getBoundingClientRect();
    return {
      x: Math.max(36, Math.min(604, ((clientX - rect.left) / rect.width) * 640)),
      y: Math.max(22, Math.min(185, ((clientY - rect.top) / rect.height) * 298)),
    };
  };

  const updateDrag = (clientX: number, clientY: number) => {
    const side = draggingRef.current;
    if (!side || connectedRef.current) return;

    const pt = toSvgCoords(clientX, clientY);
    if (side === 'left') {
      const progress = Math.max(0, Math.min(1, (pt.x - LEFT_REST.x) / (LEFT_JOINED.x - LEFT_REST.x)));
      const rx = RIGHT_REST.x - progress * 105;
      const ry = RIGHT_REST.y - progress * 18;

      leftAnim.current = pt;
      rightAnim.current = { x: rx, y: ry };
      setLeftPlug(pt);
      setRightPlug({ x: rx, y: ry });

      if (Math.hypot(rx - pt.x, ry - pt.y) < 72) {
        triggerJoin();
      }
    } else {
      const progress = Math.max(0, Math.min(1, (RIGHT_REST.x - pt.x) / (RIGHT_REST.x - RIGHT_JOINED.x)));
      const lx = LEFT_REST.x + progress * 105;
      const ly = LEFT_REST.y - progress * 18;

      rightAnim.current = pt;
      leftAnim.current = { x: lx, y: ly };
      setRightPlug(pt);
      setLeftPlug({ x: lx, y: ly });

      if (Math.hypot(pt.x - lx, pt.y - ly) < 72) {
        triggerJoin();
      }
    }
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (connectedRef.current) return;
    const pt = toSvgCoords(e.clientX, e.clientY);
    const side = pt.x <= 320 ? 'left' : 'right';
    draggingRef.current = side;
    setDraggingSide(side);
    updateDrag(e.clientX, e.clientY);
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (draggingRef.current) {
        updateDrag(e.clientX, e.clientY);
      }
    };
    const onUp = () => {
      if (!draggingRef.current) return;
      draggingRef.current = null;
      setDraggingSide(null);
      if (!connectedRef.current) {
        tweenPlugs(LEFT_REST.x, LEFT_REST.y, RIGHT_REST.x, RIGHT_REST.y, true);
      }
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  const leftHandWire = `M 206 116 C 184 86, ${leftPlug.x - 42} ${leftPlug.y + 18}, ${leftPlug.x - 16} ${leftPlug.y}`;
  const leftOuterWire = `M -4 34 C 60 22, ${leftPlug.x - 65} ${leftPlug.y + 14}, ${leftPlug.x - 18} ${leftPlug.y}`;

  const rightHandWire = `M 418 116 C 440 86, ${rightPlug.x + 42} ${rightPlug.y + 18}, ${rightPlug.x + 16} ${rightPlug.y}`;
  const rightOuterWire = `M 644 30 C 580 20, ${rightPlug.x + 65} ${rightPlug.y + 14}, ${rightPlug.x + 18} ${rightPlug.y}`;

  const leftAngle = Math.atan2(44 - leftPlug.y, 320 - leftPlug.x) * (180 / Math.PI);
  const rightAngle = Math.atan2(44 - rightPlug.y, 320 - rightPlug.x) * (180 / Math.PI) + 180;

  return (
    <div style={{ position: 'relative' }}>
      {/* Push pins */}
      <span className="push-pin" style={{ top: -6, left: 26, background: 'var(--coral)' }} />
      <span className="push-pin" style={{ top: -6, right: 26, background: 'var(--teal)' }} />

      <div
        className="paper-card"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#faeedf',
          userSelect: 'none',
          touchAction: 'none',
          padding: 0,
        }}
      >
        {/* Interactive Canvas + Overlay Stage (drag anywhere to pull wires together) */}
        <div
          onPointerDown={handleStagePointerDown}
          style={{
            position: 'relative',
            width: '100%',
            cursor: connected ? 'default' : draggingSide ? 'grabbing' : 'grab',
          }}
        >
          <canvas
            ref={bgCanvasRef}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />

          <svg
            ref={svgRef}
            viewBox="0 0 640 298"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              overflow: 'visible',
            }}
          >
            {/* Disconnected Center Invitation Guide */}
            {!connected && (
              <g opacity="0.78" style={{ pointerEvents: 'none' }}>
                <circle
                  cx="320"
                  cy="44"
                  r="18"
                  fill="rgba(255, 232, 163, 0.25)"
                  stroke="#d9a23b"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d={`M ${leftPlug.x + 22} ${leftPlug.y} Q 320 34 ${rightPlug.x - 22} ${rightPlug.y}`}
                  fill="none"
                  stroke="rgba(29,27,24,0.28)"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <text
                  x="320"
                  y="20"
                  textAnchor="middle"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#6b645a"
                  letterSpacing="0.08em"
                >
                  DRAG WIRES TO JOIN
                </text>
              </g>
            )}

            {/* Golden Electric Spark Burst when Joined */}
            {connected && (
              <g transform="translate(320, 44)" style={{ pointerEvents: 'none' }}>
                <circle r="32" fill="rgba(255, 224, 102, 0.38)" />
                <circle r="18" fill="rgba(255, 248, 196, 0.85)" />
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
                  <line
                    key={deg}
                    x1="0"
                    y1="0"
                    x2={Math.cos((deg * Math.PI) / 180) * (idx % 2 === 0 ? 34 : 22)}
                    y2={Math.sin((deg * Math.PI) / 180) * (idx % 2 === 0 ? 34 : 22)}
                    stroke={idx % 2 === 0 ? '#f59e0b' : '#fef08a'}
                    strokeWidth={idx % 2 === 0 ? '2.4' : '1.6'}
                    strokeLinecap="round"
                  />
                ))}
                <circle r="7" fill="#ffffff" />
              </g>
            )}

            {/* Left Red Insulated Wires */}
            <path d={leftOuterWire} fill="none" stroke="#1d1b18" strokeWidth="9" strokeLinecap="round" />
            <path d={leftOuterWire} fill="none" stroke="#c82829" strokeWidth="5.4" strokeLinecap="round" />
            <path d={leftHandWire} fill="none" stroke="#1d1b18" strokeWidth="9" strokeLinecap="round" />
            <path d={leftHandWire} fill="none" stroke="#dc3830" strokeWidth="5.4" strokeLinecap="round" />

            {/* Right Blue Insulated Wires */}
            <path d={rightOuterWire} fill="none" stroke="#1d1b18" strokeWidth="9" strokeLinecap="round" />
            <path d={rightOuterWire} fill="none" stroke="#1a4e8a" strokeWidth="5.4" strokeLinecap="round" />
            <path d={rightHandWire} fill="none" stroke="#1d1b18" strokeWidth="9" strokeLinecap="round" />
            <path d={rightHandWire} fill="none" stroke="#2563ab" strokeWidth="5.4" strokeLinecap="round" />

            {/* Draggable Left Red Plug */}
            <g transform={`translate(${leftPlug.x}, ${leftPlug.y}) rotate(${leftAngle})`}>
              <circle cx="0" cy="0" r="30" fill="transparent" />
              <rect x="-22" y="-9" width="20" height="18" rx="3" fill="#dc3830" stroke="#1d1b18" strokeWidth="1.8" />
              <rect x="-15" y="-9" width="4" height="18" fill="#a8201a" />
              <rect x="-2" y="-6" width="10" height="12" rx="1.5" fill="#e5c17d" stroke="#1d1b18" strokeWidth="1.5" />
              <path d="M 8 -3.5 L 22 -1.5 L 22 1.5 L 8 3.5 Z" fill="#f7d584" stroke="#1d1b18" strokeWidth="1.5" />
            </g>

            {/* Draggable Right Blue Plug */}
            <g transform={`translate(${rightPlug.x}, ${rightPlug.y}) rotate(${rightAngle})`}>
              <circle cx="0" cy="0" r="30" fill="transparent" />
              <rect x="2" y="-9" width="20" height="18" rx="3" fill="#2563ab" stroke="#1d1b18" strokeWidth="1.8" />
              <rect x="11" y="-9" width="4" height="18" fill="#184375" />
              <rect x="-8" y="-6" width="10" height="12" rx="1.5" fill="#d1d5db" stroke="#1d1b18" strokeWidth="1.5" />
              <path d="M -8 -3.5 L -22 -1.5 L -22 1.5 L -8 3.5 Z" fill="#f7d584" stroke="#1d1b18" strokeWidth="1.5" />
            </g>
          </svg>
        </div>

        {/* Bottom Control Strip with Caption & Reset Button ONLY */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            padding: '8px 14px 10px',
            borderTop: '1.5px solid rgba(29, 27, 24, 0.14)',
            background: '#fbf7ee',
          }}
        >
          <span
            className="hand"
            style={{
              fontSize: 16.5,
              color: connected ? '#0f5257' : '#6b645a',
              fontWeight: connected ? 700 : 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            {connected ? (
              <>
                <Zap size={14} color="#d97706" fill="#fbbf24" />
                <span>— connected! strategy meets execution</span>
              </>
            ) : (
              <span>— drag across to pull &amp; join the wires</span>
            )}
          </span>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset wires"
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 10.5,
              fontWeight: 600,
              padding: '5px 10px',
              borderRadius: 999,
              background: 'var(--paper-2)',
              color: 'var(--ink)',
              border: '1.5px solid var(--ink)',
              boxShadow: '2px 2px 0 var(--ink)',
            }}
          >
            <RotateCcw size={11} />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
