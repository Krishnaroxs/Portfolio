import { useState } from 'react';
import { ArrowUpRight, BarChart3, Database, GitBranch, Home, Megaphone, X } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/krishna';
import { PageRoute } from './Header';

interface FolderWorkProps {
  look: 'glass' | 'paper';
  onNavigate?: (route: PageRoute) => void;
  showAllHeader?: boolean;
  onModalColors?: (colors: { c1: string; c2: string } | null) => void;
}

function getStudyIcon(category: CaseStudy['category']) {
  switch (category) {
    case 'Enterprise Analytics':
      return BarChart3;
    case 'Data & Governance':
      return Database;
    case 'Agile & UAT':
      return GitBranch;
    default:
      return Megaphone;
  }
}

export function CaseStudyModal({
  study,
  look = 'glass',
  onClose,
}: {
  study: CaseStudy | null;
  look?: 'glass' | 'paper';
  onClose: () => void;
}) {
  if (!study) return null;
  const isGlass = look === 'glass';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={study.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: isGlass ? 'rgba(0, 0, 0, 0.78)' : 'rgba(18, 18, 18, 0.45)',
        backdropFilter: isGlass ? 'blur(24px)' : 'blur(8px)',
        display: 'grid',
        placeItems: 'center',
        padding: 20,
        overflowY: 'auto',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 800,
          maxHeight: '88vh',
          overflowY: 'auto',
          borderRadius: 20,
          background: isGlass ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
          color: isGlass ? '#ffffff' : '#121212',
          padding: '32px 32px 36px',
          boxShadow: isGlass
            ? '0 32px 80px rgba(0,0,0,0.85)'
            : '0 30px 70px -20px rgba(18,18,18,0.45)',
          border: isGlass ? '1px solid rgba(255,255,255,0.1)' : '1px solid var(--g-line)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
          <div>
            <span
              className="mono"
              style={{
                fontSize: 11,
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: 999,
                background: isGlass ? 'rgba(255,255,255,0.06)' : study.folderColor,
                color: isGlass ? 'rgba(255,255,255,0.75)' : study.folderAccent,
                border: isGlass ? '1px solid rgba(255,255,255,0.1)' : 'none',
              }}
            >
              CASE STUDY {study.id} · {study.category}
            </span>
            <h2
              style={{
                fontFamily: isGlass ? 'var(--font-glass-display)' : 'inherit',
                fontWeight: isGlass ? 300 : 700,
                fontSize: 'clamp(1.6rem, 1.2rem + 1vw, 2.2rem)',
                margin: '12px 0 6px',
                letterSpacing: '-0.02em',
              }}
            >
              {study.title}
            </h2>
            <p style={{ margin: 0, color: isGlass ? 'rgba(255,255,255,0.62)' : 'var(--g-ink-2)' }}>
              {study.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 14px',
              borderRadius: 999,
              border: isGlass ? '1px solid rgba(255,255,255,0.18)' : '1px solid var(--g-line-2)',
              background: isGlass ? 'rgba(255,255,255,0.06)' : '#fff',
              fontSize: 11,
              flexShrink: 0,
            }}
          >
            {isGlass ? <Home size={13} /> : <X size={16} />}
            <span>{isGlass ? 'HOME' : ''}</span>
          </button>
        </div>

        {/* Metadata Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 12,
            marginTop: 22,
            padding: 16,
            borderRadius: 16,
            background: isGlass ? 'rgba(255,255,255,0.03)' : '#fbfbfa',
            border: isGlass ? '1px solid rgba(255,255,255,0.08)' : '1px solid var(--g-line)',
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--g-ink-3)' }}>CLIENT</div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{study.client}</div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--g-ink-3)' }}>ROLE</div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{study.role}</div>
          </div>
          <div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--g-ink-3)' }}>TIMEFRAME</div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{study.timeframe}</div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: 10,
            marginTop: 16,
          }}
        >
          {study.metrics.map((m) => (
            <div
              key={m.label}
              style={{
                padding: 14,
                borderRadius: 14,
                background: isGlass ? 'rgba(255,255,255,0.04)' : study.folderColor,
                border: isGlass ? '1px solid rgba(255,255,255,0.09)' : '1px solid rgba(18,18,18,0.06)',
              }}
            >
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: isGlass ? '#ffffff' : study.folderAccent,
                }}
              >
                {m.value}
              </div>
              <div style={{ fontSize: 12, color: isGlass ? 'rgba(255,255,255,0.62)' : '#2b2b2b', fontWeight: 500 }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Narrative Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 24 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)', marginBottom: 6 }}>
              01 · OVERVIEW
            </div>
            <p style={{ margin: 0, color: 'var(--g-ink-2)' }}>{study.overview}</p>
          </div>

          <div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)', marginBottom: 6 }}>
              02 · THE CHALLENGE
            </div>
            <p style={{ margin: 0, color: 'var(--g-ink-2)' }}>{study.problem}</p>
          </div>

          <div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)', marginBottom: 8 }}>
              03 · EXECUTION &amp; APPROACH
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--g-ink-2)', display: 'grid', gap: 6 }}>
              {study.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)', marginBottom: 8 }}>
              04 · DELIVERY FLOW
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              {study.architectureOrFlow.map((step, i) => (
                <span
                  key={step}
                  className="mono"
                  style={{
                    fontSize: 11.5,
                    padding: '6px 11px',
                    borderRadius: 10,
                    background: isGlass ? 'rgba(255,255,255,0.05)' : '#f5f5f4',
                    border: isGlass ? '1px solid rgba(255,255,255,0.1)' : '1px solid var(--g-line-2)',
                  }}
                >
                  {i + 1}. {step}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)', marginBottom: 8 }}>
              05 · MEASURED OUTCOMES
            </div>
            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                color: isGlass ? '#ffffff' : '#121212',
                fontWeight: 500,
                display: 'grid',
                gap: 6,
              }}
            >
              {study.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              paddingTop: 12,
              borderTop: isGlass ? '1px solid rgba(255,255,255,0.08)' : '1px solid var(--g-line)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 7,
            }}
          >
            {study.tools.map((t) => (
              <span
                key={t}
                className="mono"
                style={{
                  fontSize: 11,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: isGlass ? 'rgba(255,255,255,0.05)' : '#fbfbfa',
                  border: isGlass ? '1px solid rgba(255,255,255,0.1)' : '1px solid var(--g-line-2)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FolderWork({ look, onNavigate, showAllHeader = true, onModalColors }: FolderWorkProps) {
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const isGlass = look === 'glass';

  const openStudy = (cs: CaseStudy) => {
    setSelected(cs);
    onModalColors?.({ c1: cs.folderAccent, c2: '#000000' });
  };

  const closeStudy = () => {
    setSelected(null);
    onModalColors?.(null);
  };

  return (
    <section
      id="work"
      className={isGlass ? 'donalky-section' : ''}
      style={{ paddingBlock: 56 }}
    >
      <div className="container-wide">
        {showAllHeader && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 28,
            }}
          >
            <div>
              <div className="kicker">Selected Work · Case Studies</div>
              <h2
                style={{
                  fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
                  fontSize: 'clamp(1.75rem, 1.2rem + 1.5vw, 2.5rem)',
                  fontWeight: isGlass ? 300 : 650,
                  letterSpacing: '-0.02em',
                  margin: '8px 0 0',
                }}
              >
                Enterprise analytics, governance &amp; Agile delivery.
              </h2>
            </div>

            {onNavigate && (
              <button type="button" className="btn-secondary" onClick={() => onNavigate('work')}>
                Explore full work archive <ArrowUpRight size={15} />
              </button>
            )}
          </div>
        )}

        {/* GLASS LOOK: donalky.online Monochrome Frosted Cards Grid */}
        {isGlass ? (
          <div className="donalky-projects-grid">
            {CASE_STUDIES.map((cs) => {
              const Icon = getStudyIcon(cs.category);
              const isHov = hoveredSlug === cs.slug;
              return (
                <article
                  key={cs.slug}
                  className="donalky-card"
                  onClick={() => openStudy(cs)}
                  onMouseEnter={() => setHoveredSlug(cs.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openStudy(cs);
                    }
                  }}
                  style={{
                    padding: 28,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 18,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          display: 'grid',
                          placeItems: 'center',
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: isHov ? cs.folderAccent : 'rgba(255,255,255,0.75)',
                          transition: 'color 0.25s ease',
                        }}
                      >
                        <Icon size={19} />
                      </div>
                      <ArrowUpRight size={17} style={{ color: isHov ? '#ffffff' : 'rgba(255,255,255,0.35)' }} />
                    </div>

                    <div
                      className="mono"
                      style={{
                        fontSize: 10.5,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.48)',
                        marginBottom: 6,
                      }}
                    >
                      {cs.category}
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-glass-display)',
                        fontSize: 20,
                        fontWeight: 400,
                        letterSpacing: '-0.01em',
                        margin: '0 0 8px',
                        color: '#ffffff',
                      }}
                    >
                      {cs.title}
                    </h3>

                    <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'rgba(255,255,255,0.56)' }}>
                      {cs.summary}
                    </p>
                  </div>

                  <div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 11.5,
                        fontWeight: 600,
                        color: isHov ? cs.folderAccent : 'rgba(255,255,255,0.82)',
                        marginBottom: 12,
                        transition: 'color 0.25s ease',
                      }}
                    >
                      {cs.impactHeadline}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="mono"
                          style={{
                            fontSize: 10,
                            padding: '4px 10px',
                            borderRadius: 999,
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            color: 'rgba(255,255,255,0.62)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* PAPER LOOK: 100% Preserved Version 1 Pastel Folders */
          <div className="grid-folders">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.slug}
                className="folder-card"
                onClick={() => openStudy(cs)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openStudy(cs);
                  }
                }}
              >
                <div className="folder-sheet">
                  <div className="mono" style={{ fontSize: 9.5, color: 'var(--g-ink-3)' }}>
                    {cs.client} · {cs.timeframe}
                  </div>
                </div>
                <div className="folder-sheet-2" />

                <div
                  className="folder-tab"
                  style={{
                    background: cs.folderColor,
                    color: cs.folderAccent,
                  }}
                >
                  <span>{cs.id}</span>
                  <span>·</span>
                  <span>{cs.category}</span>
                </div>

                <div
                  className="folder-body"
                  style={{
                    background: cs.folderColor,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                      <h3
                        style={{
                          fontFamily: 'var(--font-paper-serif)',
                          fontSize: 20,
                          fontWeight: 680,
                          letterSpacing: '-0.02em',
                          margin: '0 0 8px',
                        }}
                      >
                        {cs.title}
                      </h3>
                      <ArrowUpRight size={18} style={{ color: cs.folderAccent, flexShrink: 0 }} />
                    </div>

                    <p style={{ margin: '0 0 14px', fontSize: 14, color: 'var(--g-ink-2)' }}>
                      {cs.summary}
                    </p>
                  </div>

                  <div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 11.5,
                        fontWeight: 600,
                        color: cs.folderAccent,
                        marginBottom: 10,
                      }}
                    >
                      {cs.impactHeadline}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {cs.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="mono"
                          style={{
                            fontSize: 10.5,
                            padding: '3px 9px',
                            borderRadius: 999,
                            background: 'rgba(255,255,255,0.82)',
                            border: '1px solid rgba(18,18,18,0.09)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <CaseStudyModal study={selected} look={look} onClose={closeStudy} />
    </section>
  );
}
