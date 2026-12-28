import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/krishna';

/**
 * 4K-feel animated graphic-novel portrait card modeled after https://www.lalviveksingh.com/:
 * - Clean full-bleed rounded frame (aspect-ratio 640/820) with `hover me` / `· ASCII` caption below
 * - Continuous live animated circuit data-pulse overlay + pointer 3D parallax tilt
 * - Smooth hover/click toggle into a live HTML5 <canvas> ASCII character matrix sampled from the artwork
 */
export function AsciiPortrait() {
  const [asciiLocked, setAsciiLocked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const frameRef = useRef<HTMLDivElement>(null);
  const asciiCanvasRef = useRef<HTMLCanvasElement>(null);
  const pulseCanvasRef = useRef<HTMLCanvasElement>(null);

  const showAscii = asciiLocked || hovered;

  // Continuous live circuit-trace pulse & subtle sheen animation over the 4K portrait
  useEffect(() => {
    const canvas = pulseCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 320;
    const h = 410;
    canvas.width = w;
    canvas.height = h;

    // Circuit trace paths matching upper-right & lower-left backdrop geometry
    const traces = [
      { pts: [[210, 0], [210, 58], [244, 92], [244, 154]], color: '#e4664a' },
      { pts: [[274, 0], [274, 44], [296, 66], [296, 178]], color: '#2f6bff' },
      { pts: [[320, 128], [268, 128], [242, 154], [242, 224]], color: '#e4664a' },
      { pts: [[320, 210], [272, 210], [250, 232], [250, 286]], color: '#2f6bff' },
      { pts: [[0, 150], [42, 150], [68, 176], [68, 240]], color: '#2f6bff' },
      { pts: [[0, 218], [52, 218], [76, 242], [76, 300]], color: '#e4664a' },
    ];

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const t = Math.max(0, (now - start) / 1000);
      ctx.clearRect(0, 0, w, h);

      // Subtle diagonal holographic sheen every ~5s
      const sweep = ((t * 0.22) % 1.8) - 0.4;
      if (sweep >= 0 && sweep <= 1) {
        const sx = sweep * w;
        const grad = ctx.createLinearGradient(sx - 60, 0, sx + 60, h);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.5, 'rgba(255,255,255,0.08)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Traveling circuit-node light pulses
      traces.forEach((tr, idx) => {
        const segs = tr.pts.length - 1;
        const progress = (((t * 0.55 + idx * 0.27) % 1) + 1) % 1;
        const scaled = progress * segs;
        const segIdx = Math.max(0, Math.min(segs - 1, Math.floor(scaled)));
        const localT = scaled - segIdx;
        const [x1, y1] = tr.pts[segIdx];
        const [x2, y2] = tr.pts[segIdx + 1];
        const px = x1 + (x2 - x1) * localT;
        const py = y1 + (y2 - y1) * localT;

        ctx.save();
        ctx.shadowColor = tr.color;
        ctx.shadowBlur = 12;
        ctx.fillStyle = tr.color;
        ctx.beginPath();
        ctx.arc(px, py, 2.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Live ASCII Character Matrix sampled from /krishna-portrait.jpg
  useEffect(() => {
    if (!showAscii) return;
    const canvas = asciiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 325;
    const h = 416;
    canvas.width = w;
    canvas.height = h;

    const cols = 48;
    const rows = 46;
    const off = document.createElement('canvas');
    off.width = cols;
    off.height = rows;
    const octx = off.getContext('2d');
    if (!octx) return;

    let rafId = 0;
    let cancelled = false;
    let tick = 0;
    let imgData: Uint8ClampedArray | null = null;

    const sourceImg = new Image();
    sourceImg.src = PROFILE.avatarUrl;
    sourceImg.onload = () => {
      if (cancelled) return;
      octx.drawImage(sourceImg, 0, 0, cols, rows);
      imgData = octx.getImageData(0, 0, cols, rows).data;
    };

    const glyphs = ' .:-=+*#%@KRISHNA';

    const draw = () => {
      tick += 0.05;
      ctx.fillStyle = '#0d0e11';
      ctx.fillRect(0, 0, w, h);

      if (imgData) {
        ctx.font = '700 8.8px "JetBrains Mono", monospace';
        ctx.textBaseline = 'top';
        const cellW = w / cols;
        const cellH = h / rows;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = (r * cols + c) * 4;
            const red = imgData[i];
            const green = imgData[i + 1];
            const blue = imgData[i + 2];

            const lum = (red * 0.299 + green * 0.587 + blue * 0.114) / 255;
            const wave = Math.sin(tick + r * 0.22 + c * 0.16) * 0.04;
            const val = Math.max(0, Math.min(1, lum + wave));
            const ch = glyphs[Math.floor(val * (glyphs.length - 1))];
            if (ch === ' ') continue;

            // Preserve coral-red & electric-blue highlights from the graphic-novel illustration
            const isRedAccent = red > green + 38 && red > blue + 35;
            const isBlueAccent = blue > red + 35 && blue > green + 15;

            if (isRedAccent) {
              ctx.fillStyle = '#e4664a';
            } else if (isBlueAccent) {
              ctx.fillStyle = '#4d88ff';
            } else {
              ctx.fillStyle = `rgba(244, 244, 246, ${0.22 + val * 0.78})`;
            }
            ctx.fillText(ch, c * cellW + 1, r * cellH + 1);
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [showAscii]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 7 });
  };

  return (
    <figure style={{ display: 'grid', gap: 8, width: '100%', margin: 0 }}>
      <div
        ref={frameRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setTilt({ rx: 0, ry: 0 });
        }}
        onPointerMove={handlePointerMove}
        style={{
          position: 'relative',
          aspectRatio: '640 / 820',
          borderRadius: 18,
          overflow: 'hidden',
          background: '#111111',
          boxShadow: '0 24px 50px -28px rgba(0, 0, 0, 0.55)',
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: hovered ? 'transform 0.12s ease-out' : 'transform 0.45s var(--g-ease)',
        }}
      >
        {/* Crisp Stylized Graphic-Novel Illustration */}
        <img
          src={PROFILE.avatarUrl}
          alt="Illustrated portrait of Krishna Telang"
          width={640}
          height={820}
          decoding="async"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            transform: showAscii ? 'scale(1.03)' : 'scale(1)',
            filter: showAscii ? 'grayscale(1) contrast(1.4)' : 'none',
            transition: 'transform 0.45s var(--g-ease), filter 0.35s ease',
          }}
        />

        {/* Continuous Animated Circuit Pulse & Sheen Overlay */}
        <canvas
          ref={pulseCanvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            opacity: showAscii ? 0 : 1,
            transition: 'opacity 0.25s ease',
          }}
        />

        {/* Live ASCII Character Matrix Canvas */}
        {showAscii && (
          <canvas
            ref={asciiCanvasRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              animation: 'g-word-rise 0.22s var(--g-ease)',
            }}
          />
        )}

        {/* Full-Card Interactive Tap/Click Button */}
        <button
          type="button"
          onClick={() => setAsciiLocked((v) => !v)}
          aria-pressed={showAscii}
          aria-label="Show the portrait as ASCII characters"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'transparent',
            border: 0,
            cursor: 'crosshair',
          }}
        />
      </div>

      {/* Minimal Caption Below Card (matching Vivek's HOVER ME / · ASCII) */}
      <figcaption
        className="mono"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: '#6b645a',
        }}
      >
        <span>{asciiLocked ? 'ascii locked' : 'hover me'}</span>
        <span
          style={{
            color: '#e4664a',
            opacity: showAscii ? 1 : 0,
            transition: 'opacity 0.2s ease',
          }}
        >
          · ASCII
        </span>
      </figcaption>
    </figure>
  );
}
