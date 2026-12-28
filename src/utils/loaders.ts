import type { PageRoute } from '../components/Header';

// Cached module loaders so React.lazy() and background prefetch share one network request
export const loadDonalkyParticleCanvas = () => import('../components/DonalkyParticleCanvas');
export const loadPracticeMatrix = () => import('../components/PracticeMatrix');
export const loadFolderWork = () => import('../components/FolderWork');
export const loadExperienceSection = () => import('../components/ExperienceSection');
export const loadKeyboardFooter3D = () => import('../components/KeyboardFooter3D');
export const loadPaperPullCanvas = () => import('../components/PaperPullCanvas');
export const loadSubPages = () => import('../components/SubPages');

export const loadWorkPage = () => loadSubPages().then((m) => ({ default: m.WorkPage }));
export const loadProcessPage = () => loadSubPages().then((m) => ({ default: m.ProcessPage }));
export const loadAboutPage = () => loadSubPages().then((m) => ({ default: m.AboutPage }));
export const loadCredentialsPage = () => loadSubPages().then((m) => ({ default: m.CredentialsPage }));
export const loadContactPage = () => loadSubPages().then((m) => ({ default: m.ContactPage }));

const preloadedImages = new Set<string>();

export function preloadImage(src: string): void {
  if (typeof window === 'undefined' || preloadedImages.has(src)) return;
  preloadedImages.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  if ('decode' in img) {
    img.decode().catch(() => {});
  }
}

export function prefetchRoute(route: PageRoute): void {
  if (route === 'home') {
    void loadPracticeMatrix();
    void loadFolderWork();
    return;
  }
  void loadSubPages();
  if (route === 'about') {
    preloadImage('./krishna-portrait.webp');
  }
}

export function prefetchLook(look: 'glass' | 'paper'): void {
  if (look === 'paper') {
    void loadPaperPullCanvas();
    preloadImage('./connector.webp');
    preloadImage('./krishna-portrait.webp');
  } else {
    void loadDonalkyParticleCanvas();
    preloadImage('./IMG_2546.webp');
  }
}

function runWhenIdle(fn: () => void, timeoutMs = 1500): number {
  if (typeof window === 'undefined') return 0;
  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof w.requestIdleCallback === 'function') {
    return w.requestIdleCallback(fn, { timeout: timeoutMs });
  }
  return window.setTimeout(fn, Math.min(350, timeoutMs));
}

function cancelIdle(handle: number): void {
  if (typeof window === 'undefined' || !handle) return;
  const w = window as Window & { cancelIdleCallback?: (id: number) => void };
  if (typeof w.cancelIdleCallback === 'function') {
    w.cancelIdleCallback(handle);
  } else {
    clearTimeout(handle);
  }
}

/**
 * Staggered background warmup after first paint:
 * Stage 1: Below-the-fold Home sections & 3D Macropad (ready before user scrolls)
 * Stage 2: Secondary tabs (Work, Process, About, Credentials, Contact) + Paper canvas
 * Stage 3: Secondary WebP images decoded in background
 */
export function startBackgroundWarmup(): () => void {
  let cancelled = false;
  const timers: number[] = [];
  const idles: number[] = [];

  const queue = (delayMs: number, task: () => void) => {
    const t = window.setTimeout(() => {
      if (cancelled) return;
      const idleId = runWhenIdle(() => {
        if (!cancelled) task();
      }, 1200);
      idles.push(idleId);
    }, delayMs);
    timers.push(t);
  };

  // Stage 1: Below-the-fold sections (scroll readiness)
  queue(180, () => {
    void loadPracticeMatrix();
    void loadFolderWork();
  });
  queue(420, () => {
    void loadExperienceSection();
    void loadKeyboardFooter3D();
  });

  // Stage 2: All secondary routes + Paper look canvas (tab & look switch readiness)
  queue(750, () => {
    void loadSubPages();
    void loadPaperPullCanvas();
  });

  // Stage 3: Warm secondary images silently in browser cache
  queue(1100, () => {
    preloadImage('./krishna-portrait.webp');
    preloadImage('./connector.webp');
  });

  return () => {
    cancelled = true;
    timers.forEach((t) => clearTimeout(t));
    idles.forEach((id) => cancelIdle(id));
  };
}
