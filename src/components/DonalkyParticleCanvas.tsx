import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import gsap from 'gsap';

export interface ParticleHudConfig {
  particleSize: number;
  scatter: number;
  mouseRadius: number;
  floatAmp: number;
}

export interface DonalkyParticleCanvasProps {
  slideIndex: number;
  c1: string;
  c2: string;
  hud: ParticleHudConfig;
  motionPaused?: boolean;
}

const GRID_W = 256;
const GRID_H = 208;
const COUNT = GRID_W * GRID_H; // 53,248 crisp GPU particles

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uTransition;
  uniform float uSize;
  uniform float uScatter;
  uniform float uMouseRadius;
  uniform float uFloatAmp;
  uniform vec3 uMousePos;
  uniform float uGravityStrength;
  uniform vec3 uGravityPos;

  attribute vec3 aPosStart;
  attribute vec3 aPosEnd;
  attribute float aAlphaStart;
  attribute float aAlphaEnd;
  attribute float aSeed;

  varying float vAlpha;
  varying float vY;

  // Ashima 3D Simplex Noise
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vec3 pos = mix(aPosStart, aPosEnd, uTransition);
    float alpha = mix(aAlphaStart, aAlphaEnd, uTransition);

    // Scatter burst mid-transition
    float burst = sin(uTransition * 3.14159265);
    if (burst > 0.001) {
      vec3 dir = normalize(vec3(
        snoise(pos * 0.6 + aSeed),
        snoise(pos * 0.6 + aSeed + 12.4),
        snoise(pos * 0.6 + aSeed + 27.1)
      ));
      pos += dir * burst * uScatter;
    }

    // Spatially coherent idle drift (no per-particle random seed so facial features stay crisp)
    float n1 = snoise(vec3(pos.xy * 0.55, uTime * 0.25));
    float n2 = snoise(vec3(pos.yz * 0.55, uTime * 0.22 + 5.0));
    pos.x += n1 * uFloatAmp;
    pos.y += n2 * uFloatAmp;
    pos.z += n1 * uFloatAmp * 1.4;

    // Mouse repulsion
    vec3 toMouse = pos - uMousePos;
    float d = length(toMouse);
    if (d < uMouseRadius && d > 0.001) {
      float push = pow(1.0 - d / uMouseRadius, 2.0) * 1.15;
      pos += normalize(toMouse) * push;
    }

    // Gravity well / supernova impulse
    if (abs(uGravityStrength) > 0.01) {
      vec3 gVec = uGravityPos - pos;
      float gd = length(gVec) + 0.35;
      pos += normalize(gVec) * (uGravityStrength / (gd * gd)) * 0.42;
    }

    vAlpha = alpha;
    vY = clamp((pos.y + 3.0) / 6.0, 0.0, 1.0);

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = max(1.5, uSize * 37.0 / -mvPos.z);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor1;
  uniform vec3 uColor2;

  varying float vAlpha;
  varying float vY;

  void main() {
    if (vAlpha < 0.04) discard;
    vec2 c = gl_PointCoord - 0.5;
    float r = dot(c, c);
    if (r > 0.25) discard;
    float soft = 1.0 - smoothstep(0.08, 0.25, r);
    vec3 col = mix(uColor2, uColor1, vY);
    gl_FragColor = vec4(col, vAlpha * soft);
  }
`;

interface Formation {
  positions: Float32Array;
  alphas: Float32Array;
}

function makeFormation(
  fn: (ix: number, iy: number, u: number, v: number) => [number, number, number, number]
): Formation {
  const positions = new Float32Array(COUNT * 3);
  const alphas = new Float32Array(COUNT);
  for (let y = 0; y < GRID_H; y++) {
    for (let x = 0; x < GRID_W; x++) {
      const i = y * GRID_W + x;
      const u = x / GRID_W;
      const v = y / GRID_H;
      const [px, py, pz, a] = fn(x, y, u, v);
      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;
      alphas[i] = a;
    }
  }
  return { positions, alphas };
}

function buildInitialFormation(): Formation {
  // 0: Initial soft portrait aura (replaced immediately once IMG_2546.webp loads)
  return makeFormation((_, __, u, v) => {
    const ang = u * Math.PI * 2;
    const rad = 0.6 + v * 2.2;
    return [Math.cos(ang) * rad, (v - 0.5) * 4.5, Math.sin(ang) * rad * 0.4, 0.45];
  });
}

function buildSecondaryFormations(): Formation[] {
  return [
    // 1: Experience I — Flowing Enterprise Analytics Torus Wave
    makeFormation((_, __, u, v) => {
      const theta = u * Math.PI * 2;
      const phi = v * Math.PI * 2;
      const R = 2.05 + 0.35 * Math.sin(theta * 3.0);
      const r = 0.68 + 0.25 * Math.cos(phi * 2.0 + theta);
      const px = (R + r * Math.cos(phi)) * Math.cos(theta);
      const py = (R + r * Math.cos(phi)) * Math.sin(theta) * 0.85;
      const pz = r * Math.sin(phi);
      const a = 0.3 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(phi + theta * 2), 2);
      return [px, py, pz, a];
    }),
    // 2: Experience II — Agile & MarTech Double Ribbon Helix
    makeFormation((_, __, u, v) => {
      const t = (u - 0.5) * 6.4;
      const strand = v < 0.5 ? 1 : -1;
      const localV = (v < 0.5 ? v * 2 : (v - 0.5) * 2) - 0.5;
      const angle = t * 1.15 + (strand > 0 ? 0 : Math.PI);
      const rad = 1.45 + localV * 0.6;
      const px = Math.cos(angle) * rad;
      const py = t * 0.72 + localV * 0.45;
      const pz = Math.sin(angle) * rad;
      const a = 0.22 + 0.72 * (1 - Math.abs(localV) * 1.6);
      return [px, py, pz, Math.max(0.12, a)];
    }),
    // 3: Core Stack — Medallion Lakehouse Concentric Rings (Bronze, Silver, Gold)
    makeFormation((_, __, u, v) => {
      const tier = Math.floor(v * 3); // 0, 1, 2
      const localV = (v * 3) % 1;
      const ang = u * Math.PI * 2;
      const radius = 0.85 + tier * 0.85 + (localV - 0.5) * 0.22;
      const px = Math.cos(ang) * radius;
      const py = (tier - 1) * 1.15 + Math.sin(ang * 4) * 0.14;
      const pz = Math.sin(ang) * radius;
      const a = 0.35 + 0.6 * (1 - Math.abs(localV - 0.5) * 1.8);
      return [px, py, pz, Math.max(0.15, a)];
    }),
    // 4: AI & Emerging Tech — 3D Neural Sphere Lattice
    makeFormation((_, __, u, v) => {
      const phi = Math.acos(1 - 2 * v);
      const theta = u * Math.PI * 2 * 3.0;
      const r = 2.25 + 0.38 * Math.sin(phi * 6.0) * Math.cos(theta * 3.0);
      const px = r * Math.sin(phi) * Math.cos(theta);
      const py = r * Math.cos(phi);
      const pz = r * Math.sin(phi) * Math.sin(theta);
      const a = 0.25 + 0.7 * Math.abs(Math.sin(phi * 5));
      return [px, py, pz, a];
    }),
    // 5: Credentials & Awards — Golden Crowned Starburst
    makeFormation((_, __, u, v) => {
      const ang = u * Math.PI * 2;
      const dist = Math.pow(v, 0.7) * 2.85;
      const spike = 1 + 0.28 * Math.cos(ang * 8.0);
      const px = Math.cos(ang) * dist * spike;
      const py = Math.sin(ang) * dist * spike;
      const pz = Math.sin(dist * 2.4) * 0.65;
      const a = 0.18 + 0.78 * (1 - v * 0.65);
      return [px, py, pz, a];
    }),
  ];
}

export function DonalkyParticleCanvas({
  slideIndex,
  c1,
  c2,
  hud,
  motionPaused = false,
}: DonalkyParticleCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef(hud);
  const motionPausedRef = useRef(motionPaused);
  const formationsRef = useRef<Formation[]>([buildInitialFormation()]);
  const secondaryBuiltRef = useRef(false);
  const activeIdxRef = useRef(0);
  const wakeRenderRef = useRef<(() => void) | null>(null);

  const ensureAllFormations = () => {
    if (secondaryBuiltRef.current) return;
    secondaryBuiltRef.current = true;
    formationsRef.current = [formationsRef.current[0], ...buildSecondaryFormations()];
  };

  useEffect(() => {
    motionPausedRef.current = motionPaused;
    if (!motionPaused) wakeRenderRef.current?.();
  }, [motionPaused]);

  const uniformsRef = useRef<{
    uTime: { value: number };
    uTransition: { value: number };
    uSize: { value: number };
    uScatter: { value: number };
    uMouseRadius: { value: number };
    uFloatAmp: { value: number };
    uMousePos: { value: THREE.Vector3 };
    uGravityStrength: { value: number };
    uGravityPos: { value: THREE.Vector3 };
    uColor1: { value: THREE.Color };
    uColor2: { value: THREE.Color };
  } | null>(null);

  const geoRef = useRef<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    hudRef.current = hud;
    if (uniformsRef.current) {
      uniformsRef.current.uSize.value = hud.particleSize;
      uniformsRef.current.uScatter.value = hud.scatter;
      uniformsRef.current.uMouseRadius.value = hud.mouseRadius;
      uniformsRef.current.uFloatAmp.value = hud.floatAmp;
    }
  }, [hud]);

  // Morph formation & colors whenever slideIndex, c1, or c2 changes
  useEffect(() => {
    const geo = geoRef.current;
    const uniforms = uniformsRef.current;
    if (!geo || !uniforms) return;

    if (slideIndex > 0) {
      ensureAllFormations();
    }

    const targetIdx = slideIndex % formationsRef.current.length;
    const currentPositions = geo.attributes.aPosEnd.array as Float32Array;
    const currentAlphas = geo.attributes.aAlphaEnd.array as Float32Array;
    (geo.attributes.aPosStart.array as Float32Array).set(currentPositions);
    (geo.attributes.aAlphaStart.array as Float32Array).set(currentAlphas);

    const nextForm = formationsRef.current[targetIdx];
    (geo.attributes.aPosEnd.array as Float32Array).set(nextForm.positions);
    (geo.attributes.aAlphaEnd.array as Float32Array).set(nextForm.alphas);

    geo.attributes.aPosStart.needsUpdate = true;
    geo.attributes.aPosEnd.needsUpdate = true;
    geo.attributes.aAlphaStart.needsUpdate = true;
    geo.attributes.aAlphaEnd.needsUpdate = true;

    activeIdxRef.current = targetIdx;

    uniforms.uTransition.value = 0;
    gsap.killTweensOf(uniforms.uTransition);
    gsap.to(uniforms.uTransition, {
      value: 1,
      duration: 1.85,
      ease: 'power2.inOut',
    });

    const col1 = new THREE.Color(c1);
    const col2 = new THREE.Color(c2);
    gsap.to(uniforms.uColor1.value, { r: col1.r, g: col1.g, b: col1.b, duration: 1.4 });
    gsap.to(uniforms.uColor2.value, { r: col2.r, g: col2.g, b: col2.b, duration: 1.4 });
  }, [slideIndex, c1, c2]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#000000');

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    const updateCameraX = () => {
      const w = window.innerWidth;
      camera.position.set(w > 1024 ? -1.35 : 0, w <= 768 ? -0.4 : 0, 8.0);
      camera.lookAt(w > 1024 ? -1.35 : 0, 0, 0);
    };
    updateCameraX();

    const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.38, 0.35, 0.24);
    composer.addPass(bloomPass);

    // Precompute slides 1..5 in idle time after first frame
    const wWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (typeof wWin.requestIdleCallback === 'function') {
      wWin.requestIdleCallback(() => ensureAllFormations(), { timeout: 1200 });
    } else {
      window.setTimeout(() => ensureAllFormations(), 300);
    }

    // Geometry buffers
    const f0 = formationsRef.current[0];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(f0.positions), 3));
    geo.setAttribute('aPosStart', new THREE.BufferAttribute(new Float32Array(f0.positions), 3));
    geo.setAttribute('aPosEnd', new THREE.BufferAttribute(new Float32Array(f0.positions), 3));
    geo.setAttribute('aAlphaStart', new THREE.BufferAttribute(new Float32Array(f0.alphas), 1));
    geo.setAttribute('aAlphaEnd', new THREE.BufferAttribute(new Float32Array(f0.alphas), 1));

    const seeds = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) seeds[i] = Math.random() * 100;
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geoRef.current = geo;

    const uniforms = {
      uTime: { value: 0 },
      uTransition: { value: 1 },
      uSize: { value: hudRef.current.particleSize },
      uScatter: { value: hudRef.current.scatter },
      uMouseRadius: { value: hudRef.current.mouseRadius },
      uFloatAmp: { value: hudRef.current.floatAmp },
      uMousePos: { value: new THREE.Vector3(999, 999, 0) },
      uGravityStrength: { value: 0 },
      uGravityPos: { value: new THREE.Vector3(0, 0, 0) },
      uColor1: { value: new THREE.Color(c1) },
      uColor2: { value: new THREE.Color(c2) },
    };
    uniformsRef.current = uniforms;

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Sample ./IMG_2546.webp (strictly above-shoulders crop, white bg removed) into Formation 0
    const img = new Image();
    img.decoding = 'async';
    img.src = './IMG_2546.webp';
    img.onload = () => {
      const off = document.createElement('canvas');
      off.width = GRID_W;
      off.height = GRID_H;
      const octx = off.getContext('2d');
      if (!octx) return;

      octx.fillStyle = '#ffffff';
      octx.fillRect(0, 0, GRID_W, GRID_H);

      // Tightly crop IMG_2546.jpeg to head, curls, glasses, face, and upper neck (above shoulders)
      const sx = img.naturalWidth * 0.17;
      const sy = img.naturalHeight * 0.06;
      const sw = img.naturalWidth * 0.66;
      const sh = img.naturalHeight * 0.61;

      const srcAspect = sw / sh;
      const drawH = GRID_H * 0.92;
      const drawW = Math.round(drawH * srcAspect);
      const dx = Math.round((GRID_W - drawW) / 2);
      const dy = Math.round((GRID_H - drawH) / 2);
      octx.drawImage(img, sx, sy, sw, sh, dx, dy, drawW, drawH);

      const data = octx.getImageData(0, 0, GRID_W, GRID_H).data;
      const fg = new Uint8Array(COUNT);
      const lumBuf = new Float32Array(COUNT);

      for (let i = 0; i < COUNT; i++) {
        const p = i * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        // White cutout background detection
        const isBg = (r > 232 && g > 232 && b > 232) || (minC > 218 && maxC - minC < 18);
        fg[i] = isBg ? 0 : 1;
        lumBuf[i] = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
      }

      const pos = new Float32Array(COUNT * 3);
      const alp = new Float32Array(COUNT);

      for (let y = 0; y < GRID_H; y++) {
        const ny = y / GRID_H; // 0 top -> 1 bottom
        for (let x = 0; x < GRID_W; x++) {
          const nx = (x / GRID_W - 0.5) * 2; // -1 left -> 1 right
          const i = y * GRID_W + x;

          const wx = (x / GRID_W - 0.5) * 5.2;
          const wy = (0.5 - y / GRID_H) * 4.7;

          if (fg[i] === 0) {
            pos[i * 3] = wx;
            pos[i * 3 + 1] = wy;
            pos[i * 3 + 2] = 0;
            alp[i] = 0;
            continue;
          }

          // Suppress blazer/shoulder corners at the bottom so only head & upper neck remain
          const maxHalfWidthAtY = ny > 0.72 ? Math.max(0.18, 0.52 - (ny - 0.72) * 1.15) : 1.0;
          if (Math.abs(nx) > maxHalfWidthAtY) {
            pos[i * 3] = wx;
            pos[i * 3 + 1] = wy;
            pos[i * 3 + 2] = 0;
            alp[i] = 0;
            continue;
          }

          // Erode 1px outer fringe next to white background
          const hasBgNeighbor =
            x > 0 &&
            x < GRID_W - 1 &&
            y > 0 &&
            y < GRID_H - 1 &&
            (fg[i - 1] === 0 || fg[i + 1] === 0 || fg[i - GRID_W] === 0 || fg[i + GRID_W] === 0);

          const lum = lumBuf[i];
          const gx = x > 0 && x < GRID_W - 1 && fg[i - 1] && fg[i + 1] ? Math.abs(lumBuf[i + 1] - lumBuf[i - 1]) : 0;
          const gy = y > 0 && y < GRID_H - 1 && fg[i - GRID_W] && fg[i + GRID_W] ? Math.abs(lumBuf[i + GRID_W] - lumBuf[i - GRID_W]) : 0;
          const edge = Math.min(1, Math.hypot(gx, gy) * 2.8);

          // Soft neck fade near bottom edge of crop
          const bottomFade = ny > 0.8 ? Math.max(0, 1 - (ny - 0.8) / 0.16) : 1;
          const fringeScale = hasBgNeighbor ? 0.3 : 1;

          const wz = (lum * 0.95 + edge * 0.3 - 0.35) * 1.25;
          pos[i * 3] = wx;
          pos[i * 3 + 1] = wy;
          pos[i * 3 + 2] = wz;

          // Sculpted highlights + crisp edge contours (hairline, glasses frames, eyes, beard)
          const sculpted = Math.pow(Math.max(0, (lum - 0.28) / 0.72), 1.65);
          const intensity = Math.min(1, sculpted * 0.78 + edge * 1.15);
          alp[i] = intensity * bottomFade * fringeScale;
        }
      }

      formationsRef.current[0] = { positions: pos, alphas: alp };
      if (activeIdxRef.current === 0) {
        (geo.attributes.aPosStart.array as Float32Array).set(pos);
        (geo.attributes.aPosEnd.array as Float32Array).set(pos);
        (geo.attributes.aAlphaStart.array as Float32Array).set(alp);
        (geo.attributes.aAlphaEnd.array as Float32Array).set(alp);
        geo.attributes.aPosStart.needsUpdate = true;
        geo.attributes.aPosEnd.needsUpdate = true;
        geo.attributes.aAlphaStart.needsUpdate = true;
        geo.attributes.aAlphaEnd.needsUpdate = true;
      }
    };

    // Raycast plane for 3D mouse repulsion & gravity well
    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2();
    const hitPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hitPoint = new THREE.Vector3();

    const updateMouseHit = (clientX: number, clientY: number) => {
      mouseNdc.x = (clientX / window.innerWidth) * 2 - 1;
      mouseNdc.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(mouseNdc, camera);
      if (raycaster.ray.intersectPlane(hitPlane, hitPoint)) {
        uniforms.uMousePos.value.copy(hitPoint);
        uniforms.uGravityPos.value.copy(hitPoint);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updateMouseHit(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('button, a, input, [role="dialog"]')) return;
      updateMouseHit(e.clientX, e.clientY);
      gsap.killTweensOf(uniforms.uGravityStrength);
      gsap.to(uniforms.uGravityStrength, { value: 3.5, duration: 0.4, ease: 'power2.out' });
    };

    const onPointerUp = () => {
      if (uniforms.uGravityStrength.value > 0.5) {
        gsap.killTweensOf(uniforms.uGravityStrength);
        gsap.fromTo(
          uniforms.uGravityStrength,
          { value: -5.5 },
          { value: 0, duration: 0.85, ease: 'power3.out' }
        );
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      updateCameraX();
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.resolution.set(w, h);
      wakeRender();
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let isLoopRunning = false;
    let isScrolledPastHero = window.scrollY > window.innerHeight * 0.96;
    const start = performance.now();

    const shouldRender = () =>
      !document.hidden && !motionPausedRef.current && !isScrolledPastHero;

    const animate = (now: number) => {
      if (!shouldRender()) {
        isLoopRunning = false;
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      uniforms.uTime.value = Math.max(0, (now - start) / 1000);
      composer.render();
    };

    const wakeRender = () => {
      if (!isLoopRunning && shouldRender()) {
        isLoopRunning = true;
        rafId = requestAnimationFrame(animate);
      }
    };
    wakeRenderRef.current = wakeRender;

    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.96;
      if (past !== isScrolledPastHero) {
        isScrolledPastHero = past;
        if (!past) wakeRender();
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden) wakeRender();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Paint initial frame and start loop only if hero is active
    composer.render();
    wakeRender();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      wakeRenderRef.current = null;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      geo.dispose();
      mat.dispose();
      composer.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
