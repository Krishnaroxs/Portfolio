import { useMemo, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Music2,
  Pause,
  Phone,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  AWARDS,
  CASE_STUDIES,
  CaseStudy,
  CERTIFICATIONS,
  EXPERIENCES,
  PROCESS_STEPS,
  PROFILE,
  SPOTIFY_TRACKS,
} from '../data/krishna';
import { useSpotify } from '../context/SpotifyContext';
import { CaseStudyModal } from './FolderWork';
import { useMumbaiTime } from './Header';

/* ==========================================================================
   WORK ARCHIVE PAGE (Filterable Case Studies)
   ========================================================================== */
export function WorkPage({ look }: { look: 'glass' | 'paper' }) {
  const [filter, setFilter] = useState<string>('All');
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const isGlass = look === 'glass';

  const categories = ['All', 'Enterprise Analytics', 'Data & Governance', 'Agile & UAT', 'Campaign & Growth'];
  const filtered = useMemo(
    () => (filter === 'All' ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.category === filter)),
    [filter]
  );

  return (
    <section
      className={isGlass ? 'donalky-section' : ''}
      style={{ paddingTop: 32, paddingBottom: 48, minHeight: '72vh' }}
    >
      <div className="container-wide">
        <div className="kicker">Work Archive · Case Studies</div>
        <h1
          style={{
            fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
            fontSize: 'clamp(2rem, 1.4rem + 2vw, 3rem)',
            fontWeight: isGlass ? 300 : 680,
            letterSpacing: '-0.02em',
            margin: '10px 0 8px',
          }}
        >
          Enterprise analytics, data governance &amp; delivery craft.
        </h1>
        <p style={{ color: 'var(--g-ink-2)', maxWidth: 640, marginBottom: 24 }}>
          Selected programs delivered for Tata Motors passenger vehicles (via Tata Technologies) and
          growth operations at Adfluence Hub. Click any card for the full breakdown.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 26 }}>
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                style={{
                  padding: '7px 14px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                  background: active
                    ? isGlass
                      ? '#ffffff'
                      : 'var(--coral)'
                    : isGlass
                    ? 'rgba(255,255,255,0.04)'
                    : 'var(--paper-3)',
                  color: active ? (isGlass ? '#000000' : '#ffffff') : 'inherit',
                  border: isGlass ? '1px solid rgba(255,255,255,0.12)' : '1.5px solid var(--ink)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid-folders">
          {filtered.map((cs) => (
            <article
              key={cs.slug}
              className={isGlass ? 'donalky-card' : 'paper-card'}
              onClick={() => setSelected(cs)}
              style={{
                padding: 24,
                borderRadius: 18,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span
                    className="mono"
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: isGlass ? 'rgba(255,255,255,0.06)' : cs.folderColor,
                      color: isGlass ? 'rgba(255,255,255,0.8)' : cs.folderAccent,
                    }}
                  >
                    {cs.id} · {cs.category}
                  </span>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>
                    {cs.timeframe}
                  </span>
                </div>
                <h2
                  style={{
                    fontSize: 20,
                    margin: '8px 0 6px',
                    letterSpacing: '-0.02em',
                    fontFamily: isGlass ? 'var(--font-glass-display)' : 'inherit',
                    fontWeight: isGlass ? 400 : 700,
                  }}
                >
                  {cs.title}
                </h2>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--g-ink-2)' }}>{cs.summary}</p>
              </div>

              <div>
                <div
                  className="mono"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: isGlass ? '#93c5fd' : cs.folderAccent,
                    marginBottom: 10,
                  }}
                >
                  {cs.impactHeadline}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {cs.tags.map((t) => (
                    <span
                      key={t}
                      className="mono"
                      style={{
                        fontSize: 10.5,
                        padding: '3px 9px',
                        borderRadius: 999,
                        background: isGlass ? 'rgba(255,255,255,0.05)' : 'var(--paper-2)',
                        border: isGlass ? '1px solid rgba(255,255,255,0.1)' : '1px solid var(--g-line-2)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CaseStudyModal study={selected} look={look} onClose={() => setSelected(null)} />
    </section>
  );
}

/* ==========================================================================
   PROCESS / STUDIO PAGE (8-Step Delivery Timeline)
   ========================================================================== */
export function ProcessPage({ look }: { look: 'glass' | 'paper' }) {
  const isGlass = look === 'glass';

  return (
    <section
      className={isGlass ? 'donalky-section' : ''}
      style={{ paddingTop: 32, paddingBottom: 48, minHeight: '72vh' }}
    >
      <div className="container-wide">
        <div className="kicker">Process · How Krishna Delivers</div>
        <h1
          style={{
            fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
            fontSize: 'clamp(2rem, 1.4rem + 2vw, 3rem)',
            fontWeight: isGlass ? 300 : 680,
            letterSpacing: '-0.02em',
            margin: '10px 0 8px',
          }}
        >
          From messy enterprise data to zero-escalation sprints.
        </h1>
        <p style={{ color: 'var(--g-ink-2)', maxWidth: 640, marginBottom: 30 }}>
          An 8-step repeatable operating rhythm combining stakeholder discovery, BRD/FRD clarity,
          Medallion data lineage, 15-day sprints, and TBEM governance.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
          }}
        >
          {PROCESS_STEPS.map((st) => (
            <div
              key={st.step}
              className={isGlass ? 'donalky-card' : 'paper-card'}
              style={{ padding: 20, borderRadius: 18, position: 'relative' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: 'var(--g-accent)',
                    border: !isGlass ? '1.5px solid var(--ink)' : 'none',
                  }}
                />
                <span className="mono" style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--g-ink-3)' }}>
                  STEP {st.step}
                </span>
              </div>
              <h2 style={{ fontSize: 17.5, margin: '0 0 6px', fontFamily: isGlass ? 'var(--font-glass-display)' : 'inherit', fontWeight: isGlass ? 500 : 700 }}>
                {st.title}
              </h2>
              <p style={{ margin: 0, fontSize: 13.8, color: 'var(--g-ink-2)' }}>{st.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   ABOUT PAGE (Includes Portrait & Synced Spotify Samples)
   ========================================================================== */
export function AboutPage({ look }: { look: 'glass' | 'paper' }) {
  const mumbaiTime = useMumbaiTime();
  const { trackIndex, isPlaying, covers, selectTrack, togglePlay } = useSpotify();
  const isGlass = look === 'glass';

  return (
    <section
      className={isGlass ? 'donalky-section' : ''}
      style={{ paddingTop: 32, paddingBottom: 48, minHeight: '72vh' }}
    >
      <div className="container-col">
        <div className="kicker">About · Point of View</div>
        <h1
          style={{
            fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
            fontSize: 'clamp(2rem, 1.4rem + 1.8vw, 2.8rem)',
            fontWeight: isGlass ? 300 : 680,
            letterSpacing: '-0.02em',
            margin: '10px 0 14px',
          }}
        >
          Techno-functional clarity, collaborative momentum.
        </h1>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20,
            alignItems: 'stretch',
            marginBottom: 22,
          }}
        >
          <div
            className={isGlass ? 'g-glass' : 'paper-card'}
            style={{
              padding: 12,
              borderRadius: 20,
              maxWidth: 280,
              justifySelf: 'center',
              width: '100%',
            }}
          >
            <img
              src={PROFILE.avatarUrl}
              alt="Krishna Telang"
              style={{
                width: '100%',
                aspectRatio: '4 / 4.4',
                objectFit: 'cover',
                objectPosition: 'center 18%',
                borderRadius: 14,
                display: 'block',
              }}
            />
            <div style={{ padding: '10px 6px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>{PROFILE.name}</span>
              <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>{PROFILE.personality}</span>
            </div>
          </div>

          <div className={isGlass ? 'g-glass' : 'paper-card'} style={{ padding: 24, borderRadius: 20 }}>
            <p style={{ marginTop: 0 }}>
              I&apos;m <strong>Krishna Telang</strong>, a Business Analyst &amp; Agile Project
              Coordinator based in <strong>Mumbai, India</strong> ({mumbaiTime} IST). Currently at{' '}
              <strong>Tata Technologies</strong> supporting <strong>Tata Motors Passenger Vehicles</strong>,
              I sit at the intersection of business stakeholders, data engineers, and UI/UX teams.
            </p>
            <p>
              With an <strong>MBA in Marketing &amp; International Business (8.79 CGPA)</strong> from
              Amity University and a <strong>BA in History &amp; Political Science</strong> from the
              University of Delhi, I pair structured analytical rigor (SQL, Databricks Medallion
              Architecture, Elasticsearch/Kibana, Power BI, TBEM governance) with human-centered
              communication.
            </p>
            <p style={{ marginBottom: 0 }}>
              Earlier roles spanning affiliate growth (GrowPartner), podcasting (Swell), content
              writing (Pubcrawlers Delhi), business development (TecTree), and influencer campaign ops
              (Adfluence Hub) shaped my <strong>ENFJ-A</strong> collaborative style — turning complex
              requests into persuasive narratives and zero-escalation delivery.
            </p>
          </div>
        </div>

        {/* Spotify Samples on Profile Page */}
        <div
          className={isGlass ? 'g-glass' : 'paper-card'}
          style={{ padding: 22, borderRadius: 20, marginBottom: 22 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
            <div>
              <div className="mono" style={{ fontSize: 11, color: '#5dff97', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Music2 size={13} /> ON REPEAT · SPOTIFY SAMPLES
              </div>
              <h2 style={{ fontSize: 19, margin: '4px 0 0', fontFamily: isGlass ? 'var(--font-glass-display)' : 'inherit', fontWeight: isGlass ? 400 : 700 }}>
                Soundtracks for deep analysis &amp; sprint execution
              </h2>
            </div>
            <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>
              Synced with Macropad CRT
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
            {SPOTIFY_TRACKS.map((track, idx) => {
              const active = trackIndex === idx;
              const playingThis = active && isPlaying;
              return (
                <div
                  key={track.id}
                  style={{
                    borderRadius: 16,
                    background: '#111216',
                    color: '#ffffff',
                    padding: 12,
                    border: active ? '1.5px solid #5dff97' : '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <img
                      src={covers[track.id] ?? track.fallbackCover}
                      alt={`${track.title} cover`}
                      style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {track.title}
                      </div>
                      <div style={{ fontSize: 12, color: '#a1a1aa', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {track.artist}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => (active ? togglePlay() : selectTrack(idx, true))}
                      aria-label={playingThis ? `Pause ${track.title}` : `Play ${track.title}`}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 999,
                        background: playingThis ? '#5dff97' : '#ff6a45',
                        color: '#111216',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {playingThis ? <Pause size={15} /> : <Play size={15} />}
                    </button>
                  </div>

                  <iframe
                    title={`Spotify embed: ${track.title}`}
                    src={track.embedUrl}
                    width="100%"
                    height="80"
                    style={{ border: 0, borderRadius: 10, display: 'block' }}
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          {EXPERIENCES.map((e) => (
            <div
              key={`${e.company}-${e.period}`}
              className={isGlass ? 'g-soft' : 'paper-card'}
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              <div>
                <strong>{e.company}</strong> — <span style={{ color: 'var(--g-ink-2)' }}>{e.role}</span>
              </div>
              <span className="mono" style={{ fontSize: 11.5, color: 'var(--g-ink-3)' }}>
                {e.period}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   CREDENTIALS PAGE (11 Certifications, 3 Awards, Education)
   ========================================================================== */
export function CredentialsPage({ look }: { look: 'glass' | 'paper' }) {
  const [cat, setCat] = useState<'All' | 'Data & AI' | 'Agile & Delivery' | 'Marketing & Product'>('All');
  const isGlass = look === 'glass';
  const filtered =
    cat === 'All' ? CERTIFICATIONS : CERTIFICATIONS.filter((c) => c.category === cat);

  return (
    <section
      className={isGlass ? 'donalky-section' : ''}
      style={{ paddingTop: 32, paddingBottom: 48, minHeight: '72vh' }}
    >
      <div className="container-wide">
        <div className="kicker">Credentials · Education, Awards &amp; Certifications</div>
        <h1
          style={{
            fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
            fontSize: 'clamp(2rem, 1.4rem + 2vw, 3rem)',
            fontWeight: isGlass ? 300 : 680,
            letterSpacing: '-0.02em',
            margin: '10px 0 22px',
          }}
        >
          Verified academic, Agile, and Data/AI credentials.
        </h1>

        {/* Awards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 14,
            marginBottom: 28,
          }}
        >
          {AWARDS.map((a) => (
            <div key={a.title} className={isGlass ? 'donalky-card' : 'paper-card'} style={{ padding: 20, borderRadius: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Award size={17} color="var(--g-accent)" />
                <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>{a.period}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{a.title}</div>
              <div className="mono" style={{ fontSize: 11.5, color: isGlass ? '#93c5fd' : 'var(--g-blue)', margin: '4px 0 8px' }}>{a.org}</div>
              <div style={{ fontSize: 13.5, color: 'var(--g-ink-2)' }}>{a.detail}</div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 14,
            marginBottom: 32,
          }}
        >
          <div className={isGlass ? 'g-soft' : 'paper-card'} style={{ padding: 20, borderRadius: 18 }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>2022 – 2024 · 8.79 CGPA</div>
            <h3 style={{ margin: '6px 0 4px' }}>MBA — Marketing &amp; International Business</h3>
            <div style={{ color: 'var(--g-ink-2)', fontSize: 14 }}>Amity University, Noida</div>
          </div>
          <div className={isGlass ? 'g-soft' : 'paper-card'} style={{ padding: 20, borderRadius: 18 }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>2019 – 2022 · 7.0 CGPA</div>
            <h3 style={{ margin: '6px 0 4px' }}>BA — History &amp; Political Science</h3>
            <div style={{ color: 'var(--g-ink-2)', fontSize: 14 }}>University of Delhi, New Delhi</div>
          </div>
        </div>

        {/* Certifications Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {(['All', 'Data & AI', 'Agile & Delivery', 'Marketing & Product'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                fontSize: 12.5,
                fontWeight: 600,
                background: cat === c
                  ? isGlass
                    ? '#ffffff'
                    : 'var(--g-ink)'
                  : isGlass
                  ? 'rgba(255,255,255,0.04)'
                  : '#ffffff',
                color: cat === c
                  ? isGlass
                    ? '#000000'
                    : '#ffffff'
                  : isGlass
                  ? 'rgba(255,255,255,0.8)'
                  : 'var(--g-ink)',
                border: isGlass ? '1px solid rgba(255,255,255,0.12)' : '1.5px solid var(--ink)',
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 12,
          }}
        >
          {filtered.map((cert) => (
            <div
              key={`${cert.title}-${cert.issuer}`}
              className={isGlass ? 'donalky-card' : 'paper-card'}
              style={{ padding: 16, borderRadius: 16 }}
            >
              <div className="mono" style={{ fontSize: 10.5, color: isGlass ? '#93c5fd' : 'var(--g-blue)', fontWeight: 600 }}>
                {cert.issuer} · {cert.category}
              </div>
              <div style={{ fontWeight: 650, fontSize: 14.5, marginTop: 6 }}>{cert.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   CONTACT PAGE + INTERACTIVE ADMIT ONE KEEPSAKE STUB (PNG Download)
   ========================================================================== */
export function ContactPage({ look }: { look: 'glass' | 'paper' }) {
  const [copied, setCopied] = useState(false);
  const mumbaiTime = useMumbaiTime();
  const [visitorName, setVisitorName] = useState('Guest Reviewer');
  const isGlass = look === 'glass';

  const platform = typeof navigator !== 'undefined' ? navigator.platform || 'Web Client' : 'Web Client';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const downloadStubPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 760;
    canvas.height = 340;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#fbf8f2';
    ctx.fillRect(0, 0, 760, 340);

    ctx.strokeStyle = '#1d1b18';
    ctx.lineWidth = 4;
    ctx.strokeRect(16, 16, 728, 308);

    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(540, 24);
    ctx.lineTo(540, 316);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#e4664a';
    ctx.font = '700 18px monospace';
    ctx.fillText('ADMIT ONE · PORTFOLIO KEEPSAKE STUB', 42, 62);

    ctx.fillStyle = '#1d1b18';
    ctx.font = '700 38px sans-serif';
    ctx.fillText('KRISHNA TELANG', 42, 120);

    ctx.fillStyle = '#4a453e';
    ctx.font = '500 20px sans-serif';
    ctx.fillText('Business Analyst | Agile Project Coordinator', 42, 158);

    ctx.font = '16px monospace';
    ctx.fillText(`VISITOR: ${visitorName || 'Guest'}`, 42, 215);
    ctx.fillText(`CLIENT OS: ${platform}`, 42, 244);
    ctx.fillText(`MUMBAI TIME: ${mumbaiTime} IST`, 42, 273);

    ctx.fillStyle = '#2f6bff';
    ctx.font = '700 22px monospace';
    ctx.fillText('NO. 2026-KT', 572, 120);
    ctx.fillStyle = '#1d1b18';
    ctx.font = '14px monospace';
    ctx.fillText('MUMBAI · INDIA', 572, 160);
    ctx.fillText('VERIFIED', 572, 190);

    const finalize = () => {
      const link = document.createElement('a');
      link.download = 'krishna-telang-keepsake-stub.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };

    const avatar = new Image();
    avatar.src = PROFILE.avatarUrl;
    avatar.onload = () => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(636, 252, 34, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(avatar, 602, 218, 68, 68);
      ctx.restore();
      ctx.strokeStyle = '#1d1b18';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(636, 252, 34, 0, Math.PI * 2);
      ctx.stroke();
      finalize();
    };
    avatar.onerror = finalize;
  };

  return (
    <section
      className={isGlass ? 'donalky-section' : ''}
      style={{ paddingTop: 32, paddingBottom: 48, minHeight: '72vh' }}
    >
      <div className="container-wide">
        <div className="kicker">Contact · Let&apos;s Connect</div>
        <h1
          style={{
            fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
            fontSize: 'clamp(2rem, 1.4rem + 2vw, 3rem)',
            fontWeight: isGlass ? 300 : 680,
            letterSpacing: '-0.02em',
            margin: '10px 0 24px',
          }}
        >
          Open to Business Analysis, Product &amp; Analytics Leadership conversations.
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 22 }}>
          {/* Direct Contact Details */}
          <div className={isGlass ? 'g-glass' : 'paper-card'} style={{ padding: 24, borderRadius: 22 }}>
            <h2 style={{ margin: '0 0 16px', fontSize: 20 }}>Direct Channels</h2>
            <div style={{ display: 'grid', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Mail size={17} color={isGlass ? '#93c5fd' : 'var(--g-blue)'} />
                  <span>{PROFILE.email}</span>
                </div>
                <button type="button" className="btn-secondary" style={{ padding: '6px 12px', fontSize: 12 }} onClick={copyEmail}>
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Phone size={17} color="var(--g-accent)" />
                <a href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MapPin size={17} color="#5dff97" />
                <span>{PROFILE.region} · {mumbaiTime} IST</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn-primary">
                LinkedIn Profile <ExternalLink size={14} />
              </a>
              <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="btn-secondary">
                <Download size={14} /> Download Resume PDF
              </a>
            </div>
          </div>

          {/* Visitor Keepsake Stub */}
          <div
            className={isGlass ? 'g-glass' : 'paper-card'}
            style={{
              padding: 24,
              borderRadius: 22,
              borderStyle: 'dashed',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span className="mono" style={{ fontSize: 11, color: 'var(--g-accent)', fontWeight: 700 }}>
                ADMIT ONE · KEEPSAKE STUB
              </span>
              <Sparkles size={16} color="var(--g-accent)" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img
                src={PROFILE.avatarUrl}
                alt="Krishna Telang"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  objectFit: 'cover',
                  objectPosition: 'center 18%',
                  border: '1.5px solid var(--g-ink)',
                  flexShrink: 0,
                }}
              />
              <div style={{ fontWeight: 750, fontSize: 20 }}>Krishna Telang · Portfolio Pass</div>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--g-ink-2)', margin: '6px 0 14px' }}>
              Personalize and download a commemorative portfolio ticket stub as a PNG.
            </p>

            <label className="mono" style={{ fontSize: 11, display: 'block', marginBottom: 6 }}>
              YOUR NAME ON THE STUB
            </label>
            <input
              type="text"
              value={visitorName}
              onChange={(e) => setVisitorName(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 10,
                border: isGlass ? '1px solid rgba(255,255,255,0.16)' : '1px solid var(--g-line-2)',
                fontSize: 14,
                marginBottom: 12,
                background: isGlass ? 'rgba(255,255,255,0.06)' : '#fff',
                color: isGlass ? '#ffffff' : '#121212',
              }}
            />

            <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)', marginBottom: 14 }}>
              CLIENT: {platform} · TIME: {mumbaiTime} IST · NO. 2026-KT
            </div>

            <button type="button" className="btn-primary" onClick={downloadStubPng}>
              <Download size={14} /> Download Stub PNG
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
