import { lazy, Suspense, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Music2,
  Pause,
  Play,
  Settings,
} from 'lucide-react';
import {
  DONALKY_SLIDES,
  ORGANIZATIONS,
  PROFILE,
  ROTATING_ROLES,
} from '../data/krishna';
import { useSpotify } from '../context/SpotifyContext';
import { PageRoute, useMumbaiTime } from './Header';
import type { ParticleHudConfig } from './DonalkyParticleCanvas';
import { loadPaperPullCanvas } from '../utils/loaders';

const PaperPullCanvas = lazy(() =>
  loadPaperPullCanvas().then((m) => ({ default: m.PaperPullCanvas }))
);

interface HeroProps {
  look: 'glass' | 'paper';
  onNavigate: (route: PageRoute) => void;
  slideIndex?: number;
  onSlideChange?: (idx: number) => void;
  hud?: ParticleHudConfig;
  onHudChange?: (next: ParticleHudConfig) => void;
}

export function Hero({
  look,
  onNavigate,
  slideIndex = 0,
  onSlideChange,
  hud,
  onHudChange,
}: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [autoplay, setAutoplay] = useState(true);

  const {
    tracks,
    trackIndex,
    currentTrack,
    isPlaying,
    covers,
    togglePlay,
    nextTrack,
    prevTrack,
    embedOpen,
    setEmbedOpen,
  } = useSpotify();
  const mumbaiTime = useMumbaiTime();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  // Rotating role carousel on Slide 01 (matching donalky.online 3.5s cadence)
  useEffect(() => {
    if (look !== 'glass') return;
    const id = setInterval(() => {
      setRoleIdx((r) => (r + 1) % ROTATING_ROLES.length);
    }, 3500);
    return () => clearInterval(id);
  }, [look]);

  // Slide autoplay (7000ms interval when enabled)
  useEffect(() => {
    if (look !== 'glass' || !autoplay || !onSlideChange) return;
    const id = setInterval(() => {
      onSlideChange((slideIndex + 1) % DONALKY_SLIDES.length);
    }, 7000);
    return () => clearInterval(id);
  }, [look, autoplay, slideIndex, onSlideChange]);

  const coverUrl = covers[currentTrack.id] ?? currentTrack.fallbackCover;

  /* ========================================================================
     PAPER LOOK HERO — 100% PRESERVED VERSION 1
     ======================================================================== */
  if (look === 'paper') {
    return (
      <section id="hero" className="container-wide" style={{ paddingTop: 16, paddingBottom: 92 }}>
        <div className="grid-2-hero">
          {/* Left Paper Editorial Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div
                className="paper-card"
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 16,
                  overflow: 'hidden',
                  transform: 'rotate(-3deg)',
                  flexShrink: 0,
                  padding: 3,
                  background: '#fff',
                }}
              >
                <img
                  src={PROFILE.avatarUrl}
                  alt="Krishna Telang"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 20%',
                    borderRadius: 11,
                    display: 'block',
                  }}
                />
              </div>
              <h1 className="hero-headline-paper" style={{ fontSize: 'clamp(2.35rem, 1.5rem + 2.6vw, 3.7rem)' }}>
                Krishna
                <br />
                <span style={{ paddingLeft: 20, display: 'inline-block' }}>
                  Telang{' '}
                  <span style={{ color: 'var(--ochre)', fontSize: '0.55em', verticalAlign: 'super' }}>
                    ★
                  </span>
                </span>
              </h1>
            </div>

            <div
              className="mono"
              style={{
                marginTop: 10,
                fontSize: 13,
                color: 'var(--ink-2)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <span style={{ color: 'var(--coral)', fontWeight: 700 }}>01 /</span>
              <span>Business Analyst</span>
              <span style={{ color: 'var(--coral)', fontStyle: 'italic' }}>&amp;</span>
              <span>Agile Project Coordinator</span>
            </div>

            <p
              style={{
                fontFamily: 'var(--font-paper-serif)',
                fontSize: 'clamp(1.2rem, 1rem + 0.9vw, 1.55rem)',
                lineHeight: 1.24,
                marginTop: 10,
                marginBottom: 14,
                maxWidth: 500,
              }}
            >
              Systems for the{' '}
              <span
                style={{
                  background: 'var(--pale-teal)',
                  padding: '2px 8px',
                  border: '1px dashed var(--teal)',
                  borderRadius: 6,
                }}
              >
                enterprise
              </span>
              .
              <br />
              Strategy for{' '}
              <span
                style={{
                  color: 'var(--coral)',
                  fontStyle: 'italic',
                  textDecoration: 'underline',
                  textDecorationThickness: '2.5px',
                  textUnderlineOffset: '5px',
                }}
              >
                growth
              </span>
              .
            </p>

            {/* Stacked Tactile Status Pills */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, maxWidth: 450 }}>
              <div
                className="paper-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                  borderRadius: 999,
                }}
              >
                <span
                  style={{
                    width: 36,
                    alignSelf: 'stretch',
                    background: 'var(--ochre)',
                    borderRight: '1.5px solid var(--ink)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      background: 'var(--paper-3)',
                      border: '1.5px solid var(--ink)',
                    }}
                  />
                </span>
                <div style={{ padding: '9px 16px' }}>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.07em' }}>
                    CURRENTLY
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{PROFILE.paperStatusText}</div>
                </div>
              </div>

              <div
                className="paper-card"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 16px',
                  borderRadius: 999,
                  alignSelf: 'flex-start',
                }}
              >
                <span className="live-dot" />
                <span className="mono" style={{ fontSize: 12 }}>
                  MUMBAI {mumbaiTime} IST · UTC+5:30
                </span>
              </div>

              {/* Taped WORKED WITH card */}
              <div
                className="paper-card"
                style={{
                  position: 'relative',
                  padding: '10px 14px',
                  marginTop: 2,
                  transform: 'rotate(-1deg)',
                }}
              >
                <span className="tape-strip" style={{ top: -9, left: '42%' }} />
                <div
                  className="mono"
                  style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.07em', marginBottom: 8 }}
                >
                  TEAMS &amp; ORGANIZATIONS · <span style={{ color: 'var(--coral)' }}>verified resume</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                  {ORGANIZATIONS.slice(0, 5).map((org) => (
                    <span
                      key={org.name}
                      style={{
                        fontWeight: 700,
                        fontSize: 13,
                        padding: '3px 9px',
                        borderRadius: 8,
                        background: 'var(--paper-2)',
                        border: '1px solid rgba(29,27,24,0.18)',
                      }}
                    >
                      {org.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 14 }}>
              <button type="button" className="btn-primary" onClick={() => onNavigate('work')}>
                See the work <ArrowRight size={15} />
              </button>
              <button type="button" className="btn-secondary" onClick={copyEmail}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied ✓' : 'Copy email'}
              </button>
            </div>
          </div>

          {/* Right Paper Column: Sticky Note + Pull Canvas + Mini Spotify Player */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              className="paper-card"
              style={{
                position: 'relative',
                alignSelf: 'flex-end',
                maxWidth: 270,
                padding: '16px 18px 12px',
                transform: 'rotate(2deg)',
                backgroundImage:
                  'repeating-linear-gradient(transparent, transparent 25px, rgba(47,127,122,0.16) 25px, rgba(47,127,122,0.16) 26px)',
              }}
            >
              <span className="tape-strip" style={{ top: -9, left: '34%', transform: 'rotate(2deg)' }} />
              <div className="hand" style={{ fontSize: 19.5, lineHeight: '26px', color: 'var(--ink)' }}>
                <p style={{ margin: 0 }}>{PROFILE.paperStickyNote[0]}</p>
                <p style={{ margin: '6px 0 0' }}>{PROFILE.paperStickyNote[1]}</p>
                <p style={{ margin: '6px 0 0', color: 'var(--coral)', fontWeight: 700 }}>
                  {PROFILE.paperStickyNote[2]}
                </p>
              </div>
            </div>

            <Suspense
              fallback={
                <div
                  className="paper-card"
                  style={{
                    minHeight: 280,
                    borderRadius: 20,
                    background: '#faeedd',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--ink-3)',
                  }}
                >
                  LOADING CONNECTOR CANVAS…
                </div>
              }
            >
              <PaperPullCanvas />
            </Suspense>

            {/* Paper-Styled Mini Spotify Player (Synced with Glass Hero, About & Macropad CRT) */}
            <div
              className="paper-card"
              style={{
                padding: '10px 14px',
                borderRadius: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                background: 'var(--paper-3)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
                  style={{
                    position: 'relative',
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    overflow: 'hidden',
                    flexShrink: 0,
                    border: '1.5px solid var(--ink)',
                  }}
                >
                  <img
                    src={coverUrl}
                    alt={`${currentTrack.title} cover`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(29,27,24,0.38)',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#ffffff',
                    }}
                  >
                    {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                  </span>
                </button>

                <div style={{ minWidth: 0 }}>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>
                    ON REPEAT · {trackIndex + 1} / {tracks.length} ·{' '}
                    <span style={{ color: isPlaying ? '#2f7f7a' : 'var(--coral)', fontWeight: 700 }}>
                      {isPlaying ? 'PLAYING' : 'SPOTIFY'}
                    </span>
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 13.5,
                      color: 'var(--ink)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {currentTrack.title} – {currentTrack.artist}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
                <button
                  type="button"
                  aria-label="Open Spotify Embed Player"
                  onClick={() => setEmbedOpen((v) => !v)}
                  className="mono"
                  style={{
                    padding: '4px 9px',
                    borderRadius: 999,
                    fontSize: 10,
                    background: embedOpen ? 'var(--teal)' : 'var(--paper-2)',
                    color: embedOpen ? '#ffffff' : 'var(--ink)',
                    border: '1.5px solid var(--ink)',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Music2 size={10} />
                  {embedOpen ? 'Open' : 'Player'}
                </button>
                <button
                  type="button"
                  aria-label="Previous Spotify track"
                  onClick={prevTrack}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 999,
                    border: '1.5px solid var(--ink)',
                    background: 'var(--paper-2)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--ink)',
                  }}
                >
                  <ChevronLeft size={13} />
                </button>
                <button
                  type="button"
                  aria-label="Next Spotify track"
                  onClick={nextTrack}
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 999,
                    border: '1.5px solid var(--ink)',
                    background: 'var(--paper-2)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--ink)',
                  }}
                >
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ========================================================================
     GLASS LOOK HERO — DONALKY.ONLINE PARTICLE UNIVERSE + MONOCHROME GLASS
     ======================================================================== */
  const slide = DONALKY_SLIDES[slideIndex] ?? DONALKY_SLIDES[0];

  return (
    <section
      id="hero"
      className="container-wide"
      style={{
        position: 'relative',
        zIndex: 2,
        minHeight: 'calc(100vh - 82px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 28,
        paddingBottom: 28,
      }}
    >
      {/* Top Quick Contacts Row (matching donalky.online frosted right contact pill) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div
          className="g-soft"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '5px 12px',
            borderRadius: 999,
            fontSize: 11.5,
          }}
        >
          <span className="live-dot" />
          <span className="mono" style={{ color: 'rgba(255,255,255,0.75)' }}>
            MUMBAI {mumbaiTime} IST · {PROFILE.personality}
          </span>
        </div>

        <div
          className="g-soft mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            padding: '6px 14px',
            borderRadius: 999,
            fontSize: 11,
            color: 'rgba(255,255,255,0.65)',
          }}
        >
          <button type="button" onClick={copyEmail} style={{ color: copied ? '#5dff97' : '#ffffff' }}>
            {copied ? 'Copied email ✓' : PROFILE.email}
          </button>
          <span style={{ opacity: 0.3 }}>|</span>
          <span>{PROFILE.phone}</span>
          <span style={{ opacity: 0.3 }}>|</span>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ color: '#ffffff' }}>
            LinkedIn
          </a>
        </div>
      </div>

      {/* Main Left Slide Info Overlay (particle portrait renders on the right in WebGL) */}
      <div
        style={{
          maxWidth: 510,
          marginBlock: 'auto',
          paddingBlock: 24,
          background: 'radial-gradient(ellipse at 20% 50%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 78%)',
          borderRadius: 20,
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: 12,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.52)',
            marginBottom: 10,
          }}
        >
          {slide.kicker}
        </div>

        <h1 className="donalky-h1" key={slide.id} style={{ animation: 'g-word-rise 0.55s var(--g-ease)' }}>
          {slide.title}
        </h1>

        {slide.id === 'profile' ? (
          <div
            className="mono"
            key={roleIdx}
            style={{
              marginTop: 10,
              fontSize: 14,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.88)',
              animation: 'g-word-rise 0.45s var(--g-ease)',
            }}
          >
            {ROTATING_ROLES[roleIdx]}
          </div>
        ) : (
          slide.subtitle && (
            <div
              style={{
                marginTop: 8,
                fontSize: 14,
                fontWeight: 500,
                color: '#ffffff',
              }}
            >
              {slide.subtitle}
            </div>
          )
        )}

        {slide.body && (
          <p
            style={{
              marginTop: 14,
              fontSize: 14.5,
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.62)',
            }}
          >
            {slide.body}
          </p>
        )}

        {slide.bullets && (
          <ul
            style={{
              marginTop: 14,
              paddingLeft: 18,
              display: 'grid',
              gap: 8,
              fontSize: 13.8,
              lineHeight: 1.55,
              color: 'rgba(255,255,255,0.68)',
            }}
          >
            {slide.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}

        {/* Primary Action Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              const el =
                document.getElementById('practice') ??
                document.getElementById('practice-lazy-wrap');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Stack &amp; Work <ArrowRight size={14} />
          </button>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="btn-secondary">
            <Download size={14} /> Resume PDF
          </a>
        </div>

        {/* Preserved Synced Spotify "On Repeat" Glass Capsule (AC/DC & Cornfield Chase) */}
        <div
          className="g-glass"
          style={{
            marginTop: 18,
            padding: '10px 12px',
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
              style={{
                position: 'relative',
                width: 40,
                height: 40,
                borderRadius: 9,
                overflow: 'hidden',
                flexShrink: 0,
                border: '1px solid rgba(255,255,255,0.18)',
              }}
            >
              <img
                src={coverUrl}
                alt={`${currentTrack.title} cover`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <span
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.42)',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#fff',
                }}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              </span>
            </button>

            <div style={{ minWidth: 0 }}>
              <div className="mono" style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.5)' }}>
                ON REPEAT · {trackIndex + 1} / {tracks.length} ·{' '}
                <span style={{ color: '#5dff97' }}>{isPlaying ? 'PLAYING' : 'SPOTIFY'}</span>
              </div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 13.5,
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {currentTrack.title} – {currentTrack.artist}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
            <button
              type="button"
              aria-label="Open Spotify Embed Player"
              onClick={() => setEmbedOpen((v) => !v)}
              className="mono"
              style={{
                padding: '4px 8px',
                borderRadius: 999,
                fontSize: 10,
                background: embedOpen ? '#5dff97' : 'rgba(255,255,255,0.08)',
                color: embedOpen ? '#000000' : '#ffffff',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <Music2 size={10} />
              {embedOpen ? 'Open' : 'Player'}
            </button>
            <button
              type="button"
              aria-label="Previous Spotify track"
              onClick={prevTrack}
              style={{
                width: 26,
                height: 26,
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.16)',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
              }}
            >
              <ChevronLeft size={13} />
            </button>
            <button
              type="button"
              aria-label="Next Spotify track"
              onClick={nextTrack}
              style={{
                width: 26,
                height: 26,
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.16)',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
              }}
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Particle Controls Bar + HUD Drawer */}
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        {/* Left: Prev, Next, Settings Gear */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="donalky-circle-btn"
            aria-label="Previous slide"
            onClick={() =>
              onSlideChange?.((slideIndex - 1 + DONALKY_SLIDES.length) % DONALKY_SLIDES.length)
            }
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            className="donalky-circle-btn"
            aria-label="Next slide"
            onClick={() => onSlideChange?.((slideIndex + 1) % DONALKY_SLIDES.length)}
          >
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className={`donalky-circle-btn ${controlsOpen ? 'active' : ''}`}
            aria-label="Toggle particle controls HUD"
            aria-expanded={controlsOpen}
            onClick={() => setControlsOpen((v) => !v)}
          >
            <Settings size={16} />
          </button>
        </div>

        {/* Center: Scroll Hint */}
        <button
          type="button"
          className="mono"
          onClick={() =>
            (
              document.getElementById('practice') ??
              document.getElementById('practice-lazy-wrap')
            )?.scrollIntoView({ behavior: 'smooth' })
          }
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            fontSize: 10,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.52)',
          }}
        >
          <span>PROJECTS &amp; STACK</span>
          <ArrowDown size={13} />
        </button>

        {/* Right: 6 Pagination Dots + 01 / 06 Counter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {DONALKY_SLIDES.map((s, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}: ${s.title}`}
                  onClick={() => onSlideChange?.(idx)}
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    background: active ? '#ffffff' : 'rgba(255,255,255,0.28)',
                    transform: active ? 'scale(1.8)' : 'scale(1)',
                    boxShadow: active ? '0 0 12px rgba(255,255,255,0.85)' : 'none',
                    transition: 'all 0.25s var(--g-ease)',
                  }}
                />
              );
            })}
          </div>
          <span className="mono" style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>
            0{slideIndex + 1} / 0{DONALKY_SLIDES.length}
          </span>
        </div>

        {/* Settings HUD Panel (donalky.online style) */}
        {controlsOpen && hud && onHudChange && (
          <div
            className="g-glass"
            style={{
              position: 'absolute',
              bottom: 60,
              left: 0,
              width: 260,
              padding: 16,
              borderRadius: 14,
              background: 'rgba(10, 10, 12, 0.86)',
              zIndex: 20,
              display: 'grid',
              gap: 12,
            }}
          >
            <div className="mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: '#ffffff' }}>
              CONTROLS · CLICK &amp; HOLD = GRAVITY
            </div>

            {[
              { key: 'particleSize', label: 'PARTICLE SIZE', min: 0.15, max: 2.0, step: 0.05 },
              { key: 'scatter', label: 'SCATTER', min: 0, max: 5.0, step: 0.1 },
              { key: 'mouseRadius', label: 'MOUSE RADIUS', min: 0.5, max: 4.0, step: 0.1 },
              { key: 'floatAmp', label: 'FLOAT AMPLITUDE', min: 0, max: 0.4, step: 0.01 },
            ].map((item) => {
              const val = hud[item.key as keyof ParticleHudConfig];
              return (
                <div key={item.key}>
                  <div
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 10,
                      color: 'rgba(255,255,255,0.6)',
                      marginBottom: 4,
                    }}
                  >
                    <span>{item.label}</span>
                    <span>{val.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    className="donalky-slider"
                    min={item.min}
                    max={item.max}
                    step={item.step}
                    value={val}
                    onChange={(e) =>
                      onHudChange({ ...hud, [item.key]: parseFloat(e.target.value) })
                    }
                  />
                </div>
              );
            })}

            <button
              type="button"
              className="mono"
              onClick={() => setAutoplay((v) => !v)}
              style={{
                padding: '7px 10px',
                borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.2)',
                fontSize: 10.5,
                color: '#ffffff',
                background: autoplay ? 'rgba(255,255,255,0.1)' : 'transparent',
              }}
            >
              {autoplay ? 'II AUTOPLAY ON' : '▶ AUTOPLAY OFF'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
