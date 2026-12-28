import { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy, Download, Music2, Pause, Play } from 'lucide-react';
import { ORGANIZATIONS, PROFILE } from '../data/krishna';
import { useSpotify } from '../context/SpotifyContext';
import { AsciiPortrait } from './AsciiPortrait';
import { PaperPullCanvas } from './PaperPullCanvas';
import { PageRoute, useMumbaiTime } from './Header';

interface HeroProps {
  look: 'glass' | 'paper';
  onNavigate: (route: PageRoute) => void;
}

export function Hero({ look, onNavigate }: HeroProps) {
  const [copied, setCopied] = useState(false);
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

  const coverUrl = covers[currentTrack.id] ?? currentTrack.fallbackCover;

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

          {/* Right Paper Column: Sticky Note + Pull Canvas */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div
              className="paper-card"
              style={{
                position: 'relative',
                alignSelf: 'flex-end',
                maxWidth: 270,
                padding: '18px 18px 14px',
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

            <PaperPullCanvas />
          </div>
        </div>
      </section>
    );
  }

  /* ========================================================================
     GLASS LOOK HERO
     ======================================================================== */
  return (
    <section id="hero" className="g-aura" style={{ paddingTop: 34, paddingBottom: 44 }}>
      <div className="container-wide">
        <div className="grid-2-hero">
          {/* Left Hero Column */}
          <div>
            {/* Identity + Live Status */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10,
                marginBottom: 20,
              }}
            >
              <div
                className="g-soft"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '5px 14px 5px 6px',
                  borderRadius: 999,
                }}
              >
                <img
                  src={PROFILE.avatarUrl}
                  alt="Krishna Telang"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    objectFit: 'cover',
                    objectPosition: 'center 18%',
                    border: '1px solid rgba(18,18,18,0.12)',
                  }}
                />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{PROFILE.name}</span>
                <span style={{ color: 'var(--g-ink-3)', fontSize: 12.5 }}>·</span>
                <span className="mono" style={{ fontSize: 11.5, color: 'var(--g-ink-3)' }}>
                  Mumbai {mumbaiTime.slice(0, 5)}
                </span>
              </div>

              <div
                className="g-soft"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 13px',
                  borderRadius: 999,
                  fontSize: 12.5,
                  color: 'var(--g-ink-2)',
                }}
              >
                <span className="live-dot" />
                <span>{PROFILE.statusText}</span>
              </div>
            </div>

            {/* Word-by-word Blur-Rise Headline */}
            <h1 className="hero-headline-glass">
              <span className="word-rise" style={{ animationDelay: '0.02s' }}>
                Hi, I&apos;m Krishna.
              </span>{' '}
              <br />
              <span className="word-rise" style={{ animationDelay: '0.1s' }}>
                I connect{' '}
              </span>
              <span className="word-rise chip-systems" style={{ animationDelay: '0.18s' }}>
                systems
              </span>{' '}
              <span className="word-rise" style={{ animationDelay: '0.24s' }}>
                for the enterprise with{' '}
              </span>
              <span className="word-rise chip-craft" style={{ animationDelay: '0.32s' }}>
                strategy
              </span>{' '}
              <span className="word-rise" style={{ animationDelay: '0.38s' }}>
                for growth.
              </span>
            </h1>

            <p
              style={{
                marginTop: 18,
                fontSize: 16,
                color: 'var(--g-ink-2)',
                maxWidth: 560,
                lineHeight: 1.65,
              }}
            >
              Techno-Functional Business Analyst &amp; Agile Project Coordinator at{' '}
              <strong style={{ color: 'var(--g-ink)' }}>Tata Technologies</strong> (Client:{' '}
              <strong style={{ color: 'var(--g-ink)' }}>Tata Motors</strong>). Bridging BRDs,
              Databricks Medallion pipelines, Power BI KPIs, and 15-day Agile sprints.
            </p>

            {/* Primary CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
              <button type="button" className="btn-primary" onClick={() => onNavigate('work')}>
                See the work <ArrowRight size={15} />
              </button>
              <button type="button" className="btn-secondary" onClick={copyEmail}>
                {copied ? <Check size={15} color="#28c840" /> : <Copy size={15} />}
                {copied ? 'Copied ✓' : 'Copy email'}
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <Download size={14} /> Resume PDF
              </a>
            </div>

            {/* Interactive Spotify "On Repeat" 1 / 2 Card (AC/DC · Mozart) */}
            <div
              style={{
                marginTop: 24,
                padding: '11px 14px',
                borderRadius: 18,
                maxWidth: 520,
                background: '#222226',
                color: '#f5f5f7',
                boxShadow: '0 18px 34px -20px rgba(18,18,18,0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
                  style={{
                    position: 'relative',
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    overflow: 'hidden',
                    flexShrink: 0,
                    border: '1px solid rgba(255,255,255,0.16)',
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
                      background: 'rgba(0,0,0,0.38)',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#fff',
                    }}
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </span>
                </button>

                <div style={{ minWidth: 0 }}>
                  <div className="mono" style={{ fontSize: 10, color: '#9ca3af', letterSpacing: '0.04em' }}>
                    ON REPEAT · {trackIndex + 1} / {tracks.length} ·{' '}
                    <span style={{ color: '#1ed760' }}>{isPlaying ? 'PLAYING' : 'SPOTIFY'}</span>
                  </div>
                  <div
                    style={{
                      fontWeight: 650,
                      fontSize: 14,
                      color: '#ffffff',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {currentTrack.title} – {currentTrack.artist}
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: '#a1a1aa',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {currentTrack.subtitle}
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
                    padding: '5px 9px',
                    borderRadius: 999,
                    fontSize: 10.5,
                    background: embedOpen ? '#1ed760' : 'rgba(255,255,255,0.1)',
                    color: embedOpen ? '#0b0b0d' : '#e5e7eb',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <Music2 size={11} />
                  {embedOpen ? 'Open' : 'Player'}
                </button>
                <button
                  type="button"
                  aria-label="Previous Spotify track"
                  onClick={prevTrack}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    border: '1px solid rgba(255,255,255,0.18)',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#fff',
                  }}
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  aria-label="Next Spotify track"
                  onClick={nextTrack}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    border: '1px solid rgba(255,255,255,0.18)',
                    display: 'grid',
                    placeItems: 'center',
                    color: '#fff',
                  }}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive ASCII Portrait Card */}
          <div style={{ maxWidth: 310, width: '100%', justifySelf: 'center' }}>
            <AsciiPortrait />
          </div>
        </div>

        {/* Bottom Organization Strip */}
        <div
          id="orgs"
          className="g-soft marquee-wrap"
          style={{
            marginTop: 42,
            borderRadius: 18,
            padding: '14px 20px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <span
            className="mono"
            style={{
              fontSize: 10.5,
              color: 'var(--g-ink-3)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            Teams &amp; Credentials ·
          </span>
          <div style={{ overflow: 'hidden', flex: 1 }}>
            <div className="marquee-track">
              {[...ORGANIZATIONS, ...ORGANIZATIONS].map((org, idx) => (
                <div
                  key={`${org.name}-${idx}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: 8,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--g-ink)' }}>
                    {org.name}
                  </span>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>
                    {org.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
