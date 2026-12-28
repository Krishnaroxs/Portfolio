import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { LiquidGlassDefs } from './components/LiquidGlassDefs';
import { FigmaChrome } from './components/FigmaChrome';
import { Header, PageRoute } from './components/Header';
import { Hero } from './components/Hero';
import { PracticeMatrix } from './components/PracticeMatrix';
import { FolderWork } from './components/FolderWork';
import { ExperienceSection } from './components/ExperienceSection';
import { KeyboardFooter3D } from './components/KeyboardFooter3D';
import { PaperDock } from './components/PaperDock';
import {
  AboutPage,
  ContactPage,
  CredentialsPage,
  ProcessPage,
  WorkPage,
} from './components/SubPages';
import { SpotifyProvider, useSpotify } from './context/SpotifyContext';

function PersistentSpotifyPlayer() {
  const { attachHostRef, embedOpen, setEmbedOpen, currentTrack, isPlaying } = useSpotify();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    if (embedOpen) setHasMounted(true);
  }, [embedOpen]);

  // Lazy-mount only after first Play / Player interaction so the iframe always
  // initializes inside a visible viewport box; once mounted, keep it alive on minimize
  // so audio playback continues uninterrupted across pages.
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
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.documentElement.setAttribute('data-look', look);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', look === 'paper' ? '#f6f2ea' : '#fbfbfa');
    }
  }, [look]);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionPaused ? 'paused' : 'active');
  }, [motionPaused]);

  const navigate = (nextRoute: PageRoute) => {
    const run = () => {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    if ('startViewTransition' in document && !motionPaused) {
      (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(run);
    } else {
      run();
    }
  };

  useEffect(() => {
    if (route !== 'home') return;
    const ids = ['hero', 'orgs', 'practice', 'work', 'timeline', 'footer'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [route]);

  return (
    <>
      <LiquidGlassDefs />
      <FigmaChrome look={look} activeSection={activeSection} />

      <Header
        look={look}
        onToggleLook={setLook}
        route={route}
        onNavigate={navigate}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((v) => !v)}
      />

      <main style={{ minHeight: '68vh' }}>
        {route === 'home' && (
          <>
            <Hero look={look} onNavigate={navigate} />
            <PracticeMatrix look={look} />
            <FolderWork look={look} onNavigate={navigate} />
            <ExperienceSection look={look} />
          </>
        )}
        {route === 'work' && <WorkPage look={look} />}
        {route === 'process' && <ProcessPage look={look} />}
        {route === 'about' && <AboutPage look={look} />}
        {route === 'credentials' && <CredentialsPage look={look} />}
        {route === 'contact' && <ContactPage look={look} />}
      </main>

      <KeyboardFooter3D onNavigate={navigate} />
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
