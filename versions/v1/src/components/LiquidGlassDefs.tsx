import { useEffect, useState } from 'react';

/**
 * Generates an SVG rounded-rectangle normal map on an offscreen canvas
 * for Chromium-compatible liquid-glass edge refraction via <feDisplacementMap>.
 */
export function LiquidGlassDefs() {
  const [mapUrl, setMapUrl] = useState<string>('');

  useEffect(() => {
    const w = 240;
    const h = 64;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(w, h);
    const data = img.data;
    const r = 32;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        // Distance inside rounded pill edge
        const cx = Math.max(r, Math.min(w - r, x));
        const cy = Math.max(r, Math.min(h - r, y));
        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.hypot(dx, dy);
        const edge = Math.max(0, Math.min(1, (dist - (r - 12)) / 12));

        const nx = dist > 0 ? (dx / dist) * edge : 0;
        const ny = dist > 0 ? (dy / dist) * edge : 0;

        data[idx] = Math.round(128 + nx * 110);
        data[idx + 1] = Math.round(128 + ny * 110);
        data[idx + 2] = 128;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
    setMapUrl(canvas.toDataURL('image/png'));
  }, []);

  if (!mapUrl) return null;

  return (
    <svg
      data-lg-defs="true"
      aria-hidden="true"
      style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}
    >
      <defs>
        <filter id="lg-pill" x="-10%" y="-10%" width="120%" height="120%">
          <feImage href={mapUrl} result="dispMap" preserveAspectRatio="none" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
