import { lazy, Suspense, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DONALKY_SLIDES } from './data/krishna';
import type { ParticleHudConfig } from './components/DonalkyParticleCanvas';
import { Header, PageRoute } from './components/Header';
import { Hero } from './components/Hero';
import { LazySection } from './components/LazySection';
import { PaperDock } from './components/PaperDock';
import { SpotifyProvider, useSpotify } from './context/SpotifyContext';
import {
  loadAboutPage,
  loadContactPage,
  loadCredentialsPage,
  loadDonalkyParticleCanvas,
  loadExperienceSection,
  loadFolderWork,
  loadKeyboardFooter3D,
  loadPracticeMatrix,
  loadProcessPage,
  loadWorkPage,
  startBackgroundWarmup,
} from './utils/loaders';

const DonalkyParticleCanvas = lazy(() =>
  loadDonalkyParticleCanvas().then((m) => ({ default: m.DonalkyParticleCanvas }))
);
const PracticeMatrix = lazy(() =>
  loadPracticeMatrix().then((m) => ({ default: m.PracticeMatrix }))
);
const FolderWork = lazy(() =>
  loadFolderWork().then((m) => ({ default: m.FolderWork }))
);
const ExperienceSection = lazy(() =>
  loadExperienceSection().then((m) => ({ default: m.ExperienceSection }))
);
const KeyboardFooter3D = lazy(() =>
  loadKeyboardFooter3D().then((m) => ({ default: m.KeyboardFooter3D }))
);

const WorkPage = lazy(loadWorkPage);
const ProcessPage = lazy(loadProcessPage);
const AboutPage = lazy(loadAboutPage);
const CredentialsPage = lazy(loadCredentialsPage);
const ContactPage = lazy(loadContactPage);

function RouteLoadingFallback({ look }: { look: 'glass' | 'paper' }) {
  return (
    <section
      className={look === 'glass' ? 'donalky-section' : ''}
      style={{ paddingTop: 48, paddingBottom: 48, minHeight: '68vh', display: 'grid', placeItems: 'center' }}
    >
      <span
        className="mono"
        style={{
          fontSize: 11,
          letterSpacing: '0.14em',
          color: look === 'glass' ? 'rgba(255,255,255,0.45)' : 'var(--ink-3)',
        }}
      >
        LOADING SECTION…
      </span>
    </section>
  );
}

function PersistentSpotifyPlayer() {
  const { attachHostRef, embedOpen, setEmbedOpen, currentTrack, isPlaying } = useSpotify();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    if (embedOpen) setHasMounted(true);
  }, [embedOpen]);

  if (!hasMounted && !embedOpen) return null;

  return (
    <div
      aria-hidden={!embedOpen}
      style={
        embedOpen
          ? {
              position: 'fixed',
              bottom: 20,
              right: 20,
              width: 'min(340px, calc(100vw - 32px))',
              zIndex: 95,
              borderRadius: 18,
              background: '#16171b',
              border: '1px solid rgba(255,255,255,0.14)',
              boxShadow: '0 24px 60px -16px rgba(0,0,0,0.55)',
              padding: 10,
              color: '#f5f5f7',
            }
          : {
              position: 'fixed',
              bottom: 0,
              right: 0,
              width: 1,
              height: 1,
              overflow: 'hidden',
              opacity: 0.001,
              pointerEvents: 'none',
              zIndex: -1,
            }
      }
    >
      {embedOpen && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
            paddingInline: 4,
          }}
        >
          <span className="mono" style={{ fontSize: 10, color: '#7ddf9f', letterSpacing: '0.06em' }}>
            {isPlaying ? 'PLAYING' : 'SPOTIFY'} · {currentTrack.title.toUpperCase()}
          </span>
          <button
            type="button"
            onClick={() => setEmbedOpen(false)}
            aria-label="Minimize Spotify player"
            style={{
              width: 24,
              height: 24,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.1)',
              display: 'grid',
              placeItems: 'center',
              color: '#fff',
            }}
          >
            <X size={13} />
          </button>
        </div>
      )}
      <div style={{ width: '100%', minHeight: 80 }}>
        <div ref={attachHostRef} />
      </div>
    </div>
  );
}

function PortfolioShell() {
  const [look, setLook] = useState<'glass' | 'paper'>('glass');
  const [route, setRoute] = useState<PageRoute>('home');
  const [motionPaused, setMotionPaused] = useState(false);

  // Donalky Glass Look Particle State
  const [slideIndex, setSlideIndex] = useState(0);
  const [modalColors, setModalColors] = useState<{ c1: string; c2: string } | null>(null);
  const [hud, setHud] = useState<ParticleHudConfig>({
    particleSize: 0.42,
    scatter: 2.5,
    mouseRadius: 1.8,
    floatAmp: 0.06,
  });

  // Staggered idle prefetch for below-the-fold sections, tabs, Paper look & WebP assets
  useEffect(() => startBackgroundWarmup(), []);

  const handleToggleLook = (nextLook: 'glass' | 'paper') => {
    document.documentElement.setAttribute('data-look', nextLook);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', nextLook === 'paper' ? '#f6f2ea' : '#000000');
    }
    setLook(nextLook);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-look', look);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', look === 'paper' ? '#f6f2ea' : '#000000');
    }
  }, [look]);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionPaused ? 'paused' : 'active');
  }, [motionPaused]);

  const navigate = (nextRoute: PageRoute) => {
    const run = () => {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    if ('startViewTransition' in document && !motionPaused) {
      (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(run);
    } else {
      run();
    }
  };

  const activeSlide = DONALKY_SLIDES[slideIndex] ?? DONALKY_SLIDES[0];

  return (
    <>
      {look === 'glass' && (
        <Suspense fallback={null}>
          <DonalkyParticleCanvas
            slideIndex={slideIndex}
            c1={modalColors?.c1 ?? activeSlide.c1}
            c2={modalColors?.c2 ?? activeSlide.c2}
            hud={hud}
            motionPaused={motionPaused}
          />
        </Suspense>
      )}

      <Header
        look={look}
        onToggleLook={handleToggleLook}
        route={route}
        onNavigate={navigate}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((v) => !v)}
      />

      <main style={{ minHeight: '68vh', position: 'relative', zIndex: 2 }}>
        {route === 'home' && (
          <>
            <Hero
              look={look}
              onNavigate={navigate}
              slideIndex={slideIndex}
              onSlideChange={setSlideIndex}
              hud={hud}
              onHudChange={setHud}
            />
            <LazySection id="practice" minHeight={480} eagerAfterMs={450} look={look}>
              <PracticeMatrix look={look} />
            </LazySection>
            <LazySection id="work" minHeight={520} eagerAfterMs={750} look={look}>
              <FolderWork look={look} onNavigate={navigate} onModalColors={setModalColors} />
            </LazySection>
            <LazySection id="timeline" minHeight={460} eagerAfterMs={1050} look={look}>
              <ExperienceSection look={look} />
            </LazySection>
          </>
        )}
        {route !== 'home' && (
          <Suspense fallback={<RouteLoadingFallback look={look} />}>
            {route === 'work' && <WorkPage look={look} />}
            {route === 'process' && <ProcessPage look={look} />}
            {route === 'about' && <AboutPage look={look} />}
            {route === 'credentials' && <CredentialsPage look={look} />}
            {route === 'contact' && <ContactPage look={look} />}
          </Suspense>
        )}
      </main>

      <div style={{ position: 'relative', zIndex: 2 }}>
        <LazySection id="footer" minHeight={390} eagerAfterMs={1350} look={look}>
          <KeyboardFooter3D onNavigate={navigate} motionPaused={motionPaused} />
        </LazySection>
      </div>
      <PaperDock look={look} route={route} onNavigate={navigate} />
      <PersistentSpotifyPlayer />
    </>
  );
}

export function App() {
  return (
    <SpotifyProvider>
      <PortfolioShell />
    </SpotifyProvider>
  );
}

export default App;
