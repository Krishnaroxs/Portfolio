import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ArrowUp, Check, ChevronLeft, ChevronRight, Copy, Mail, MapPin, Pause, Phone, Play } from 'lucide-react';
import { PROFILE } from '../data/krishna';
import { useSpotify } from '../context/SpotifyContext';
import { PageRoute, useMumbaiTime } from './Header';

interface KeyboardFooter3DProps {
  onNavigate: (route: PageRoute) => void;
  motionPaused?: boolean;
}

type IconName =
  | 'home'
  | 'work'
  | 'process'
  | 'about'
  | 'credz'
  | 'email'
  | 'cv'
  | 'contact'
  | 'linkedin'
  | 'sound'
  | 'phone';

interface KeySpec {
  id: string;
  label: string;
  subLabel?: string;
  hoverHint?: string;
  u: number;
  row: number;
  col: number;
  color: string;
  ink: string;
  icon: IconName;
  gradient?: string[];
  isSpace?: boolean;
  hasLed?: boolean;
  action: () => void;
}

function playSwitchSound(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  kind: 'hover' | 'press' | 'toggle',
  pitch = 1
) {
  try {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    if (kind === 'hover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520 * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.025);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.03);
      return;
    }

    // Crisp mechanical bottom-out thock + click transient
    osc.type = 'triangle';
    osc.frequency.setValueAtTime((kind === 'toggle' ? 280 : 210) * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(68, now + 0.065);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  } catch {
    // Ignore audio context blocks
  }
}

/**
 * Generates a procedural brushed-metal roughnessMap texture matching anodized aluminum rails.
 */
function createBrushedMetalMap() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#848484';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 1400; i++) {
    const y = Math.random() * size;
    const x = Math.random() * size;
    const len = 18 + Math.random() * 80;
    const shade = Math.floor(105 + Math.random() * 65);
    ctx.strokeStyle = `rgba(${shade},${shade},${shade},0.35)`;
    ctx.lineWidth = 0.7 + Math.random() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

/**
 * Soft blurred rounded-rect contact shadow texture beneath each keycap.
 */
function createContactShadowMap() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 18, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0,0,0,0.82)');
  grad.addColorStop(0.65, 'rgba(0,0,0,0.38)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Draws crisp vector icons onto the keycap canvas legend.
 */
function drawKeyIcon(
  ctx: CanvasRenderingContext2D,
  icon: IconName,
  cx: number,
  cy: number,
  size: number,
  color: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 24;
  ctx.scale(s, s);
  ctx.translate(-12, -12);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.1;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const p = (d: string) => new Path2D(d);

  switch (icon) {
    case 'home':
      ctx.stroke(p('M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z'));
      break;
    case 'work':
      ctx.stroke(p('M4 8h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3'));
      break;
    case 'process':
      ctx.stroke(p('M12 2v4 M12 18v4 M4.9 4.9l2.8 2.8 M16.3 16.3l2.8 2.8 M2 12h4 M18 12h4'));
      ctx.stroke(p('M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z'));
      break;
    case 'about':
      ctx.stroke(p('M12 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8z M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6'));
      break;
    case 'credz':
      ctx.stroke(p('M12 14a5 5 0 1 0 0-10a5 5 0 1 0 0 10z M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5'));
      break;
    case 'email':
      ctx.stroke(p('M3 6h18v12H3z M3 7l9 6l9-6'));
      break;
    case 'cv':
      ctx.stroke(p('M6 3h9l5 5v13H6z M14 3v6h6 M9 13h6 M9 17h4'));
      break;
    case 'contact':
      ctx.stroke(p('M4 5h16v11H9l-5 4V5z'));
      break;
    case 'linkedin':
      ctx.fill(p('M5 3a2 2 0 1 0 0 4a2 2 0 1 0 0-4z M3.5 9h3v11h-3z M10 9h2.9v1.5c.6-.9 1.7-1.7 3.3-1.7c2.6 0 4.3 1.7 4.3 4.8V20h-3v-5.7c0-1.5-.6-2.4-1.9-2.4c-1.3 0-2.1.9-2.1 2.4V20H10z'));
      break;
    case 'sound':
      ctx.stroke(p('M4 10h4l5-4v12l-5-4H4z M16.5 8.5a4.5 4.5 0 0 1 0 7 M19 6a8 8 0 0 1 0 12'));
      break;
    case 'phone':
      ctx.stroke(
        p('M22 16.9v3a2 2 0 0 1-2.2 2a19.8 19.8 0 0 1-8.6-3.1a19.5 19.5 0 0 1-6-6a19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.8 2.1z')
      );
      break;
  }
  ctx.restore();
}

/**
 * Generates high-DPI top face texture + tactile bumpMap for a sculpted keycap.
 */
function createKeycapMaps(
  spec: KeySpec,
  labelText: string,
  soundOn: boolean
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const pxPerUnit = 384;
  const w = Math.round(spec.u * pxPerUnit);
  const h = pxPerUnit;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bctx = bumpCanvas.getContext('2d')!;

  // Background fill (solid or multi-stop diagonal gradient)
  if (spec.gradient && spec.gradient.length > 1) {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    spec.gradient.forEach((c, idx) => {
      grad.addColorStop(idx / (spec.gradient!.length - 1), c);
    });
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = spec.color;
  }
  ctx.fillRect(0, 0, w, h);

  // Subtle top-dish ambient radial highlight for sculpted PBT realism
  const dishGlow = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.05, w * 0.5, h * 0.5, w * 0.55);
  dishGlow.addColorStop(0, 'rgba(255,255,255,0.10)');
  dishGlow.addColorStop(1, 'rgba(0,0,0,0.14)');
  ctx.fillStyle = dishGlow;
  ctx.fillRect(0, 0, w, h);

  // Bump base
  bctx.fillStyle = '#000000';
  bctx.fillRect(0, 0, w, h);

  if (spec.isSpace) {
    // Spacebar: speaker icon left-center, label middle, glowing status LED right
    drawKeyIcon(ctx, 'sound', w * 0.24, h * 0.5, 58, spec.ink);
    drawKeyIcon(bctx, 'sound', w * 0.24, h * 0.5, 58, '#ffffff');

    ctx.font = '700 40px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = spec.ink;
    ctx.fillText(labelText, w * 0.54, h * 0.51);

    bctx.font = '700 40px "JetBrains Mono", monospace';
    bctx.textAlign = 'center';
    bctx.textBaseline = 'middle';
    bctx.fillStyle = '#ffffff';
    bctx.fillText(labelText, w * 0.54, h * 0.51);

    // Status LED dot on right edge
    ctx.save();
    if (soundOn) {
      ctx.shadowColor = '#5dff97';
      ctx.shadowBlur = 22;
      ctx.fillStyle = '#5dff97';
    } else {
      ctx.fillStyle = '#474952';
    }
    ctx.beginPath();
    ctx.arc(w * 0.85, h * 0.5, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    // Standard keycap: centered icon + uppercase JetBrains Mono label (+ optional subLabel)
    const iconSize = spec.u >= 1.25 ? 62 : 54;
    const iconY = spec.subLabel ? h * 0.31 : h * 0.37;
    drawKeyIcon(ctx, spec.icon, w * 0.5, iconY, iconSize, spec.ink);
    drawKeyIcon(bctx, spec.icon, w * 0.5, iconY, iconSize, '#ffffff');

    const fontSize = spec.u >= 1.25 ? 35 : 30;
    const labelY = spec.subLabel ? h * 0.58 : h * 0.67;
    ctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = spec.ink;
    ctx.fillText(labelText, w * 0.5, labelY);

    bctx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
    bctx.textAlign = 'center';
    bctx.textBaseline = 'middle';
    bctx.fillStyle = '#ffffff';
    bctx.fillText(labelText, w * 0.5, labelY);

    if (spec.subLabel) {
      ctx.font = '600 20px "JetBrains Mono", monospace';
      ctx.fillStyle = spec.ink;
      ctx.globalAlpha = 0.85;
      ctx.fillText(spec.subLabel, w * 0.5, h * 0.77);
      ctx.globalAlpha = 1;
    }

    if (spec.hasLed) {
      ctx.save();
      ctx.shadowColor = '#5dff97';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#5dff97';
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.22, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Procedurally lofts a sculpted, tapered, dished PBT keycap (21 profile rings)
 * with separate geometry groups for the darker skirt (group 0) and top dish (group 1).
 */
function createSculptedKeycapGeometry(
  widthUnits: number,
  height: number,
  isSpace = false
): THREE.BufferGeometry {
  const baseW = widthUnits - 0.08;
  const baseD = 1 - 0.08;
  const cornerR = 0.085;
  const segPerSide = 28; // total perimeter points around rounded rect

  // Generate 2D rounded-rect perimeter points in [-0.5, 0.5] normalized space
  const ringPts: [number, number][] = [];
  const halfW = baseW / 2;
  const halfD = baseD / 2;
  const r = Math.min(cornerR, halfW * 0.45, halfD * 0.45);
  const corners = [
    { cx: halfW - r, cz: halfD - r, start: 0 },
    { cx: -halfW + r, cz: halfD - r, start: Math.PI * 0.5 },
    { cx: -halfW + r, cz: -halfD + r, start: Math.PI },
    { cx: halfW - r, cz: -halfD + r, start: Math.PI * 1.5 },
  ];
  const stepsPerCorner = segPerSide / 4;
  for (const c of corners) {
    for (let i = 0; i <= stepsPerCorner; i++) {
      const ang = c.start + (i / stepsPerCorner) * (Math.PI * 0.5);
      ringPts.push([c.cx + Math.cos(ang) * r, c.cz + Math.sin(ang) * r]);
    }
  }
  const N = ringPts.length;

  // 21 vertical profile rings: skirt -> tapered walls -> rounded rim -> concave top dish
  interface RingSpec {
    y: number;
    sx: number;
    sz: number;
    isTop: boolean;
  }
  const rings: RingSpec[] = [];
  const skirtH = 0.035;
  const wallTopY = height;
  const dishDepth = isSpace ? 0.034 : 0.056;

  // 0: bottom skirt
  rings.push({ y: 0, sx: 1, sz: 1, isTop: false });
  rings.push({ y: skirtH, sx: 1, sz: 1, isTop: false });

  // 5-step quadratic tapered wall
  for (let i = 1; i <= 5; i++) {
    const t = i / 5;
    const y = skirtH + (wallTopY - 0.065 - skirtH) * t;
    const taper = Math.pow(t, 0.85);
    rings.push({
      y,
      sx: 1 - 0.095 * taper,
      sz: 1 - 0.12 * taper,
      isTop: false,
    });
  }

  // 5-step curved top bevel rim
  for (let i = 1; i <= 5; i++) {
    const t = i / 5;
    const ang = t * (Math.PI * 0.5);
    const y = wallTopY - 0.065 + Math.sin(ang) * 0.065;
    const shrink = 1 - Math.cos(ang);
    rings.push({
      y,
      sx: 0.905 - shrink * 0.045,
      sz: 0.88 - shrink * 0.045,
      isTop: i >= 3,
    });
  }

  // 9-step smoothstep concave top dish inward toward center
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    const smooth = t * t * (3 - 2 * t);
    const scale = (1 - t) * 0.86;
    rings.push({
      y: wallTopY - dishDepth * smooth,
      sx: scale,
      sz: scale,
      isTop: true,
    });
  }

  const positions: number[] = [];
  const uvs: number[] = [];
  const sideIndices: number[] = [];
  const topIndices: number[] = [];

  rings.forEach((ring) => {
    ringPts.forEach(([px, pz]) => {
      const vx = px * ring.sx;
      const vz = pz * ring.sz;
      positions.push(vx, ring.y, vz);
      // Map top UVs cleanly onto [0,1] across the top surface
      const u = vx / (baseW * 0.86) + 0.5;
      const v = 1 - (vz / (baseD * 0.86) + 0.5);
      uvs.push(Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
    });
  });

  // Connect adjacent rings
  for (let rIdx = 0; rIdx < rings.length - 1; rIdx++) {
    const targetList = rings[rIdx + 1].isTop ? topIndices : sideIndices;
    for (let i = 0; i < N; i++) {
      const next = (i + 1) % N;
      const a = rIdx * N + i;
      const b = rIdx * N + next;
      const c = (rIdx + 1) * N + i;
      const d = (rIdx + 1) * N + next;
      targetList.push(a, c, b, b, c, d);
    }
  }

  // Center vertex to close the inner dish
  const centerIdx = positions.length / 3;
  positions.push(0, wallTopY - dishDepth, 0);
  uvs.push(0.5, 0.5);
  const lastRingStart = (rings.length - 1) * N;
  for (let i = 0; i < N; i++) {
    const next = (i + 1) % N;
    topIndices.push(lastRingStart + i, centerIdx, lastRingStart + next);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex([...sideIndices, ...topIndices]);
  geo.addGroup(0, sideIndices.length, 0);
  geo.addGroup(sideIndices.length, topIndices.length, 1);
  geo.computeVertexNormals();
  return geo;
}

export function KeyboardFooter3D({ onNavigate, motionPaused = false }: KeyboardFooter3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const soundOnRef = useRef(false);
  const motionPausedRef = useRef(motionPaused);
  const wakeLoopRef = useRef<(() => void) | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [activeKeyLabel, setActiveKeyLabel] = useState('KT · 11');
  const [copiedContact, setCopiedContact] = useState<'email' | 'phone' | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const updateSpaceTextureRef = useRef<((on: boolean) => void) | null>(null);
  const mumbaiTime = useMumbaiTime();
  const {
    tracks,
    trackIndex,
    currentTrack,
    isPlaying,
    isLoading,
    covers,
    togglePlay,
    nextTrack,
    prevTrack,
    setEmbedOpen,
  } = useSpotify();

  useEffect(() => {
    soundOnRef.current = soundOn;
    updateSpaceTextureRef.current?.(soundOn);
    wakeLoopRef.current?.();
  }, [soundOn]);

  useEffect(() => {
    motionPausedRef.current = motionPaused;
    if (!motionPaused) wakeLoopRef.current?.();
  }, [motionPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 570;
    const height = Math.round(width * (8.2 / 16)) || 292;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(26, width / height, 0.1, 60);
    const baseCamPos = new THREE.Vector3(0, 5.5, 6.9);
    const lookTarget = new THREE.Vector3(0, 0.25, 0.15);
    camera.position.copy(baseCamPos);
    camera.lookAt(lookTarget);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // PMREM Studio Room Environment Reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.38;

    // Three-point + Rim Studio Lighting
    const hemi = new THREE.HemisphereLight('#dfe8ff', '#1a1410', 0.45);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#fff6e6', 2.25);
    keyLight.position.set(-5.2, 7.0, 3.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4.5;
    keyLight.shadow.camera.right = 4.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.radius = 8;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#cfe0ff', 0.45);
    fillLight.position.set(5, 3, 6);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight('#3ee27a', 8.5, 16);
    rimLight.position.set(0, 2.6, -4.6);
    scene.add(rimLight);

    // Master tilted board group (0.12 rad forward tilt)
    const boardGroup = new THREE.Group();
    boardGroup.rotation.x = 0.12;
    scene.add(boardGroup);

    // Matte Dark Base Plate
    const basePlate = new THREE.Mesh(
      new RoundedBoxGeometry(5.58, 0.24, 3.42, 3, 0.08),
      new THREE.MeshStandardMaterial({
        color: '#141518',
        roughness: 0.86,
        metalness: 0.25,
      })
    );
    basePlate.position.y = -0.12;
    basePlate.receiveShadow = true;
    boardGroup.add(basePlate);

    // Sloped Anodized Aluminum Outer Frame (rear 0.80, sides 0.50, front 0.30)
    const brushedMap = createBrushedMetalMap();
    const frameMat = new THREE.MeshStandardMaterial({
      color: '#222327',
      metalness: 0.78,
      roughness: 0.52,
      roughnessMap: brushedMap,
      envMapIntensity: 0.85,
    });
    const wallT = 0.24;
    const rearRail = new RoundedBoxGeometry(5.76, 0.80, wallT, 3, 0.08);
    rearRail.translate(0, 0.26, -1.62);
    const frontRail = new RoundedBoxGeometry(5.76, 0.30, wallT, 3, 0.08);
    frontRail.translate(0, 0.01, 1.62);
    const leftRail = new RoundedBoxGeometry(wallT, 0.50, 3.48, 3, 0.08);
    leftRail.translate(-2.76, 0.11, 0);
    const rightRail = new RoundedBoxGeometry(wallT, 0.50, 3.48, 3, 0.08);
    rightRail.translate(2.76, 0.11, 0);

    const frameGeo = mergeGeometries([rearRail, frontRail, leftRail, rightRail]);
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    frameMesh.castShadow = true;
    frameMesh.receiveShadow = true;
    boardGroup.add(frameMesh);

    const keySpecs: KeySpec[] = [
      // Row 0 (total 5.25u)
      { id: 'home', label: 'HOME', u: 1.5, row: 0, col: 0, color: '#34353b', ink: '#f2efe9', icon: 'home', hasLed: true, action: () => onNavigate('home') },
      { id: 'work', label: 'WORK', u: 1.25, row: 0, col: 1.5, color: '#4f7fd9', ink: '#f5f8ff', icon: 'work', action: () => onNavigate('work') },
      { id: 'process', label: 'PROCESS', u: 1.25, row: 0, col: 2.75, color: '#e0673a', ink: '#fff6f0', icon: 'process', action: () => onNavigate('process') },
      { id: 'about', label: 'ABOUT', u: 1.25, row: 0, col: 4.0, color: '#7f62c9', ink: '#f7f2ff', icon: 'about', action: () => onNavigate('about') },

      // Row 1 (total 5.25u)
      { id: 'credz', label: 'CREDZ', u: 1.25, row: 1, col: 0, color: '#3d8f8a', ink: '#f0fbf9', icon: 'credz', action: () => onNavigate('credentials') },
      {
        id: 'email',
        label: 'EMAIL',
        subLabel: 'k.telang2001',
        hoverHint: PROFILE.email,
        u: 1.5,
        row: 1,
        col: 1.25,
        color: '#ece2cd',
        ink: '#2a241c',
        icon: 'email',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setCopiedContact('email');
          setTimeout(() => setCopiedContact(null), 2400);
          setActiveKeyLabel(`COPIED · ${PROFILE.email}`);
        },
      },
      { id: 'cv', label: 'CV PDF', subLabel: 'RESUME', hoverHint: 'Krishna_Resume.pdf', u: 1.0, row: 1, col: 2.75, color: '#232428', ink: '#ffffff', icon: 'cv', action: () => { window.open(PROFILE.resumeUrl, '_blank'); } },
      {
        id: 'contact',
        label: 'CONTACT',
        subLabel: 'MUMBAI, IN',
        hoverHint: `${PROFILE.location} · Contact Stub`,
        u: 1.5,
        row: 1,
        col: 3.75,
        color: '#d4386c',
        ink: '#ffffff',
        icon: 'contact',
        gradient: ['#feda75', '#fa7e1e', '#d62976', '#962fbf', '#4f5bd5'],
        action: () => onNavigate('contact'),
      },

      // Row 2 (total 5.25u)
      {
        id: 'linkedin',
        label: 'LINKEDIN',
        subLabel: '/krishnatelang',
        hoverHint: 'linkedin.com/in/krishnatelang',
        u: 1.25,
        row: 2,
        col: 0,
        color: '#0a66c2',
        ink: '#ffffff',
        icon: 'linkedin',
        action: () => { window.open(PROFILE.linkedin, '_blank'); },
      },
      {
        id: 'sound',
        label: 'SOUND OFF',
        u: 2.75,
        row: 2,
        col: 1.25,
        color: '#2a2b30',
        ink: '#d9d6cf',
        icon: 'sound',
        isSpace: true,
        action: () => {
          setSoundOn((prev) => !prev);
          playSwitchSound(audioCtxRef, 'toggle', 1.15);
        },
      },
      {
        id: 'phone',
        label: 'CALL',
        subLabel: '8130276350',
        hoverHint: PROFILE.phone,
        u: 1.25,
        row: 2,
        col: 4.0,
        color: '#ff6719',
        ink: '#ffffff',
        icon: 'phone',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.phone).catch(() => {});
          setCopiedContact('phone');
          setTimeout(() => setCopiedContact(null), 2400);
          setActiveKeyLabel(`COPIED · ${PROFILE.phone}`);
        },
      },
    ];

    const rowHeights = [0.75, 0.685, 0.62];
    const rowY = [0.22, 0.11, 0.02];
    const rowTiltX = [0.115, 0.0775, 0.04];
    const shadowTex = createContactShadowMap();

    interface KeyRuntime {
      spec: KeySpec;
      capGroup: THREE.Group;
      topMat: THREE.MeshStandardMaterial;
      restY: number;
      y: number;
      vy: number;
      targetOffset: number;
      hitMesh: THREE.Mesh;
    }

    const keys: KeyRuntime[] = [];

    keySpecs.forEach((spec) => {
      const cx = spec.col + spec.u / 2 - 5.25 / 2;
      const cz = (spec.row - 1) * 1.02;
      const h = spec.isSpace ? 0.56 : rowHeights[spec.row];
      const baseY = spec.isSpace ? 0.06 : rowY[spec.row];
      const tilt = spec.isSpace ? 0.02 : rowTiltX[spec.row];

      // Contact shadow plane
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.u + 0.1, 1.1),
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.set(cx, 0.004, cz);
      boardGroup.add(shadowPlane);

      // Switch Housing
      const switchMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.24, 0.56),
        new THREE.MeshStandardMaterial({ color: '#060607', roughness: 0.78 })
      );
      switchMesh.position.set(cx, 0.08, cz);
      boardGroup.add(switchMesh);

      // Spacebar Stabilizer Housings + Steel Stabilizer Wire
      if (spec.isSpace) {
        const stabOffset = spec.u / 2 - 0.34;
        const stabMat = new THREE.MeshStandardMaterial({ color: '#060607', roughness: 0.78 });
        [-stabOffset, stabOffset].forEach((ox) => {
          const st = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.48), stabMat);
          st.position.set(cx + ox, 0.06, cz);
          boardGroup.add(st);
        });

        const wireMat = new THREE.MeshStandardMaterial({
          color: '#9a9b92',
          metalness: 1.0,
          roughness: 0.35,
        });
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, stabOffset * 2, 10), wireMat);
        bar.rotation.z = Math.PI / 2;
        bar.position.set(cx, 0.06, cz + 0.18);
        boardGroup.add(bar);
      }

      // Sculpted Keycap Group
      const capGroup = new THREE.Group();
      capGroup.position.set(cx, baseY, cz);
      capGroup.rotation.x = tilt;
      boardGroup.add(capGroup);

      const geo = createSculptedKeycapGeometry(spec.u, h, spec.isSpace);
      const skirtColor = new THREE.Color(spec.color).multiplyScalar(0.7);
      const skirtMat = new THREE.MeshStandardMaterial({
        color: skirtColor,
        roughness: 0.66,
        metalness: 0.02,
      });

      const maps = createKeycapMaps(spec, spec.label, false);
      const topMat = new THREE.MeshStandardMaterial({
        map: maps.map,
        bumpMap: maps.bumpMap,
        bumpScale: 0.016,
        roughness: 0.56,
        metalness: 0.02,
        emissive: new THREE.Color(spec.color),
        emissiveIntensity: 0,
      });

      const capMesh = new THREE.Mesh(geo, [skirtMat, topMat]);
      capMesh.castShadow = true;
      capMesh.receiveShadow = true;
      capGroup.add(capMesh);

      if (spec.isSpace) {
        updateSpaceTextureRef.current = (on: boolean) => {
          const next = createKeycapMaps(spec, on ? 'SOUND ON' : 'SOUND OFF', on);
          topMat.map?.dispose();
          topMat.bumpMap?.dispose();
          topMat.map = next.map;
          topMat.bumpMap = next.bumpMap;
          topMat.needsUpdate = true;
        };
      }

      keys.push({
        spec,
        capGroup,
        topMat,
        restY: baseY,
        y: baseY,
        vy: 0,
        targetOffset: 0,
        hitMesh: capMesh,
      });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredKey: KeyRuntime | null = null;
    let pointerNormX = 0;
    let pointerNormY = 0;

    const findHit = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(keys.map((k) => k.hitMesh));
      if (!hits.length) return null;
      return keys.find((k) => k.hitMesh === hits[0].object) ?? null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNormX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerNormY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      wakeLoop();

      const hit = findHit(e.clientX, e.clientY);
      if (hit !== hoveredKey) {
        if (hoveredKey) {
          hoveredKey.targetOffset = 0;
          hoveredKey.topMat.emissiveIntensity = 0;
        }
        hoveredKey = hit;
        if (hoveredKey) {
          hoveredKey.targetOffset = 0.06;
          hoveredKey.topMat.emissiveIntensity = 0.05;
          setActiveKeyLabel(hoveredKey.spec.hoverHint ? `${hoveredKey.spec.label} · ${hoveredKey.spec.hoverHint}` : `KEY · ${hoveredKey.spec.label}`);
          if (soundOnRef.current) {
            playSwitchSound(audioCtxRef, 'hover', 0.95 + Math.random() * 0.12);
          }
        }
      }
      renderer.domElement.style.cursor = hit ? 'pointer' : 'default';
    };

    const onPointerLeave = () => {
      pointerNormX = 0;
      pointerNormY = 0;
      if (hoveredKey) {
        hoveredKey.targetOffset = 0;
        hoveredKey.topMat.emissiveIntensity = 0;
        hoveredKey = null;
      }
      setActiveKeyLabel('KT · 11');
      wakeLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      const hit = findHit(e.clientX, e.clientY);
      if (!hit) return;
      hit.targetOffset = hit.spec.isSpace ? -0.2 : -0.24;
      setActiveKeyLabel(`PRESSED · ${hit.spec.label}`);
      wakeLoop();
      if (soundOnRef.current || hit.spec.isSpace) {
        playSwitchSound(audioCtxRef, 'press', 0.92 + Math.random() * 0.18);
      }
      setTimeout(() => {
        hit.targetOffset = hoveredKey === hit ? 0.06 : 0;
        wakeLoop();
        hit.spec.action();
      }, 115);
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const onResize = () => {
      const w = container.clientWidth || 570;
      const h = Math.round(w * (8.2 / 16)) || 292;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      wakeLoop();
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let isRunning = false;
    let isVisible = true;
    let lastTime = performance.now();

    const animate = (now: number) => {
      if (!isVisible || document.hidden || motionPausedRef.current) {
        isRunning = false;
        rafId = 0;
        return;
      }

      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;

      // Smooth pointer parallax camera tilt
      const targetCamX = baseCamPos.x + pointerNormX * 0.35;
      const targetCamY = baseCamPos.y - pointerNormY * 0.18;
      const camDeltaX = targetCamX - camera.position.x;
      const camDeltaY = targetCamY - camera.position.y;
      camera.position.x += camDeltaX * 0.1;
      camera.position.y += camDeltaY * 0.1;
      camera.lookAt(lookTarget);

      // Spring-damper physics on each sculpted keycap
      let settled = Math.abs(camDeltaX) < 0.0005 && Math.abs(camDeltaY) < 0.0005;
      for (const k of keys) {
        const stiffness = k.spec.isSpace ? 620 : 900;
        const damping = k.spec.isSpace ? 30 : 46;
        const targetY = k.restY + k.targetOffset;
        const force = (targetY - k.y) * stiffness;
        k.vy = (k.vy + force * dt) * Math.exp(-damping * dt);
        k.y += k.vy * dt;
        k.capGroup.position.y = k.y;
        if (Math.abs(targetY - k.y) > 0.00025 || Math.abs(k.vy) > 0.0005) {
          settled = false;
        }
      }

      renderer.render(scene, camera);

      // Sleep RAF when keys and pointer tilt come to rest; wake immediately on interaction
      if (settled) {
        isRunning = false;
        rafId = 0;
      } else {
        rafId = requestAnimationFrame(animate);
      }
    };

    const wakeLoop = () => {
      if (!isRunning && isVisible && !document.hidden && !motionPausedRef.current) {
        isRunning = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
      }
    };
    wakeLoopRef.current = wakeLoop;

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const nextVis = entries.some((e) => e.isIntersecting);
              if (nextVis !== isVisible) {
                isVisible = nextVis;
                if (nextVis) wakeLoop();
              }
            },
            { rootMargin: '120px 0px' }
          )
        : null;
    io?.observe(container);

    const onVisibility = () => {
      if (!document.hidden) wakeLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);

    // Initial crisp render
    renderer.render(scene, camera);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      wakeLoopRef.current = null;
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      pmrem.dispose();
      renderer.dispose();
    };
  }, [onNavigate]);

  return (
    <footer
      id="footer"
      style={{
        marginTop: 64,
        padding: '28px 24px 96px',
      }}
    >
      {/* Matte Charcoal Hardware Console */}
      <div
        className="container-wide console-grid"
        style={{
          padding: '22px 24px 26px',
          borderRadius: 34,
          border: '1px solid rgba(255,255,255,0.09)',
          background:
            'linear-gradient(150deg, rgba(255,255,255,0.06) 0%, transparent 38%), linear-gradient(180deg, #232428 0%, #17181b 55%, #111214 100%)',
          color: '#f5f5f7',
          boxShadow:
            'inset 0 1.5px 0 rgba(255,255,255,0.14), 0 14px 0 -6px #0b0b0d, 0 32px 60px -24px rgba(0,0,0,0.58)',
        }}
      >
        {/* Left: Recessed Macropad Well */}
        <div
          style={{
            gridColumn: 'span 1',
            background: 'linear-gradient(180deg, #0a0b0d 0%, #121316 100%)',
            borderRadius: 22,
            padding: '12px 14px 8px',
            boxShadow: 'inset 0 3px 8px rgba(0,0,0,0.85), 0 1px 0 rgba(255,255,255,0.06)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span
              className="mono"
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                padding: '3px 9px',
                borderRadius: 999,
                background: '#050806',
                color: '#7ddf9f',
                border: '1px solid rgba(125,223,159,0.22)',
              }}
            >
              {activeKeyLabel}
            </span>
            <span className="mono" style={{ fontSize: 10, color: '#6f6f6a', letterSpacing: '0.06em' }}>
              SPACE = SOUND
            </span>
          </div>

          <div ref={mountRef} style={{ width: '100%' }} />

          {/* Embedded Resume Contact Nameplate inside Macropad Deck */}
          <div
            className="mono"
            style={{
              marginTop: 6,
              padding: '8px 10px',
              borderRadius: 12,
              background: '#07080a',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              fontSize: 10.5,
              color: '#a1a1aa',
            }}
          >
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
                setCopiedContact('email');
                setTimeout(() => setCopiedContact(null), 2000);
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#e5e7eb' }}
              title="Copy email ID"
            >
              {copiedContact === 'email' ? <Check size={12} color="#5dff97" /> : <Mail size={12} color="#e4664a" />}
              <span>{copiedContact === 'email' ? 'Copied email!' : PROFILE.email}</span>
              <Copy size={10} style={{ opacity: 0.6 }} />
            </button>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(PROFILE.phone).catch(() => {});
                setCopiedContact('phone');
                setTimeout(() => setCopiedContact(null), 2000);
              }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#e5e7eb' }}
              title="Copy phone number"
            >
              {copiedContact === 'phone' ? <Check size={12} color="#5dff97" /> : <Phone size={12} color="#7ddf9f" />}
              <span>{copiedContact === 'phone' ? 'Copied phone!' : PROFILE.phone}</span>
            </button>

            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={11} color="#60a5fa" />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </div>

        {/* Right Column Group: Speaker Louver Grille + Molded CRT Player */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '48px minmax(0, 1fr)',
            gap: 16,
            alignItems: 'stretch',
          }}
        >
          {/* Slatted Horizontal Speaker Louver Grille */}
          <div
            aria-hidden="true"
            style={{
              background: '#0b0c0e',
              borderRadius: 16,
              padding: '12px 10px',
              boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.9)',
              display: 'flex',
            }}
          >
            <div
              style={{
                flex: 1,
                borderRadius: 8,
                backgroundImage:
                  'repeating-linear-gradient(180deg, #030304 0px 7px, #26272b 7px 8px, #1a1b1e 8px 12px)',
              }}
            />
          </div>

          {/* Molded CRT Telemetry Deck */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            {/* Bezel with 4 Corner Slotted Screws */}
            <div
              style={{
                position: 'relative',
                padding: 14,
                borderRadius: 24,
                background: 'linear-gradient(180deg, #2b2c31 0%, #18191c 100%)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 18px rgba(0,0,0,0.55)',
              }}
            >
              {/* 4 Corner Screws */}
              {[
                { top: 8, left: 8 },
                { top: 8, right: 8 },
                { bottom: 8, left: 8 },
                { bottom: 8, right: 8 },
              ].map((pos, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    ...pos,
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    background: 'radial-gradient(circle at 35% 35%, #55575f, #1b1c20)',
                    border: '1px solid #0b0b0d',
                  }}
                />
              ))}

              {/* Curved Green-Phosphor CRT Screen */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '18px / 22px',
                  padding: '14px 16px',
                  background: 'radial-gradient(ellipse at 35% 25%, #1f3d2c 0%, #0f2219 55%, #07120c 100%)',
                  border: '4px solid #0d0e10',
                  boxShadow: 'inset 0 0 28px rgba(93, 255, 151, 0.14)',
                  overflow: 'hidden',
                }}
              >
                {/* CRT Scanlines */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    backgroundImage:
                      'repeating-linear-gradient(180deg, rgba(0,0,0,0.22) 0px 1px, transparent 1px 3px)',
                    opacity: 0.65,
                  }}
                />

                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img
                    src={covers[currentTrack.id] ?? currentTrack.fallbackCover}
                    alt={`${currentTrack.title} album art`}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 9,
                      objectFit: 'cover',
                      border: '1px solid rgba(125,223,159,0.4)',
                      boxShadow: '0 0 16px rgba(93,255,151,0.22)',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="mono" style={{ fontSize: 10, color: '#7ddf9f', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
                      {isLoading ? 'LOADING' : isPlaying ? 'PLAYING' : 'ON REPEAT'} · {trackIndex + 1} / {tracks.length}
                    </div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 13.5,
                        lineHeight: 1.25,
                        color: '#e6fbea',
                        marginTop: 3,
                      }}
                    >
                      {currentTrack.title}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: '#a8d8b8',
                        marginTop: 2,
                      }}
                    >
                      {currentTrack.artist} · {mumbaiTime.slice(0, 5)} IST
                    </div>
                  </div>
                </div>

                {/* 5-bar phosphor equalizer bottom-right */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'flex-end',
                    gap: 3,
                    height: 12,
                    marginTop: 8,
                  }}
                >
                  {[7, 11, 5, 9, 6].map((h, i) => (
                    <span
                      key={i}
                      style={{
                        width: 3,
                        height: isPlaying ? h : 3,
                        borderRadius: 1,
                        background: '#7ddf9f',
                        transition: 'height 0.25s ease',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Tactile Physical Transport Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  aria-label="Previous Spotify track"
                  onClick={() => {
                    playSwitchSound(audioCtxRef, 'press', 0.95);
                    prevTrack();
                  }}
                  style={{
                    width: 40,
                    height: 32,
                    borderRadius: 8,
                    background: 'linear-gradient(180deg, #2c2d33, #1e1f24)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 4px 0 #08080a',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#d1d5db',
                  }}
                >
                  <ChevronLeft size={15} />
                </button>
                <button
                  type="button"
                  aria-label={isPlaying ? 'Pause Spotify track' : 'Play Spotify track'}
                  onClick={() => {
                    playSwitchSound(audioCtxRef, 'press', 1.1);
                    togglePlay();
                  }}
                  style={{
                    width: 44,
                    height: 32,
                    borderRadius: 8,
                    background: 'linear-gradient(180deg, #2c2d33, #1e1f24)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 4px 0 #08080a',
                    display: 'grid',
                    placeItems: 'center',
                    color: isPlaying ? '#5dff97' : '#ff6a45',
                  }}
                >
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button
                  type="button"
                  aria-label="Next Spotify track"
                  onClick={() => {
                    playSwitchSound(audioCtxRef, 'press', 1.02);
                    nextTrack();
                  }}
                  style={{
                    width: 40,
                    height: 32,
                    borderRadius: 8,
                    background: 'linear-gradient(180deg, #2c2d33, #1e1f24)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 4px 0 #08080a',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#d1d5db',
                  }}
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setEmbedOpen((v) => !v)}
                className="mono"
                style={{ fontSize: 10, color: '#9ca3af', letterSpacing: '0.08em' }}
              >
                VIA SPOTIFY
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Meta Row */}
      <div
        className="container-wide mono"
        style={{
          marginTop: 18,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          fontSize: 12,
          color: '#6b6b6b',
        }}
      >
        <span>© 2026 {PROFILE.name}</span>
        <span>Currently in {PROFILE.location}</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: 'inherit',
          }}
        >
          Back to top <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
}
