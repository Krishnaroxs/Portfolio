import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/krishna';
import { PageRoute } from './Header';

interface FolderWorkProps {
  look: 'glass' | 'paper';
  onNavigate?: (route: PageRoute) => void;
  showAllHeader?: boolean;
}

export function CaseStudyModal({
  study,
  onClose,
}: {
  study: CaseStudy | null;
  onClose: () => void;
}) {
  if (!study) return null;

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
        background: 'rgba(18, 18, 18, 0.45)',
        backdropFilter: 'blur(8px)',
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
          maxWidth: 780,
          maxHeight: '88vh',
          overflowY: 'auto',
          borderRadius: 24,
          background: '#ffffff',
          color: '#121212',
          padding: '28px 28px 32px',
          boxShadow: '0 30px 70px -20px rgba(18,18,18,0.45)',
          border: '1px solid var(--g-line)',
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
                background: study.folderColor,
                color: study.folderAccent,
              }}
            >
              CASE STUDY {study.id} · {study.category}
            </span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 1.2rem + 1vw, 2rem)', margin: '12px 0 6px', letterSpacing: '-0.03em' }}>
              {study.title}
            </h2>
            <p style={{ margin: 0, color: 'var(--g-ink-2)' }}>{study.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            style={{
              width: 36,
              height: 36,
              borderRadius: 999,
              border: '1px solid var(--g-line-2)',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            <X size={18} />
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
            background: '#fbfbfa',
            border: '1px solid var(--g-line)',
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
                background: study.folderColor,
                border: '1px solid rgba(18,18,18,0.06)',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 750, color: study.folderAccent }}>{m.value}</div>
              <div style={{ fontSize: 12, color: '#2b2b2b', fontWeight: 500 }}>{m.label}</div>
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
                    background: '#f5f5f4',
                    border: '1px solid var(--g-line-2)',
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
            <ul style={{ margin: 0, paddingLeft: 18, color: '#121212', fontWeight: 500, display: 'grid', gap: 6 }}>
              {study.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>

          <div style={{ paddingTop: 12, borderTop: '1px solid var(--g-line)', display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {study.tools.map((t) => (
              <span
                key={t}
                className="mono"
                style={{
                  fontSize: 11,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: '#fbfbfa',
                  border: '1px solid var(--g-line-2)',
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

export function FolderWork({ look, onNavigate, showAllHeader = true }: FolderWorkProps) {
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  return (
    <section id="work" className="container-wide" style={{ paddingBlock: 52 }}>
      {showAllHeader && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 16,
            marginBottom: 26,
          }}
        >
          <div>
            <div className="kicker">Selected Work · Case Studies</div>
            <h2
              style={{
                fontFamily: look === 'paper' ? 'var(--font-paper-serif)' : 'var(--font-glass-sans)',
                fontSize: 'clamp(1.65rem, 1.2rem + 1.4vw, 2.3rem)',
                fontWeight: 650,
                letterSpacing: '-0.03em',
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

      <div className="grid-folders">
        {CASE_STUDIES.map((cs) => (
          <article
            key={cs.slug}
            className="folder-card"
            onClick={() => setSelected(cs)}
            tabIndex={0}
            role="button"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(cs);
              }
            }}
          >
            {/* Angled Peeking Document Sheets */}
            <div className="folder-sheet">
              <div className="mono" style={{ fontSize: 9.5, color: 'var(--g-ink-3)' }}>
                {cs.client} · {cs.timeframe}
              </div>
            </div>
            <div className="folder-sheet-2" />

            {/* Folder Tab */}
            <div
              className="folder-tab"
              style={{
                background: cs.folderColor,
                color: cs.folderAccent,
                border: look === 'glass' ? '1px solid rgba(255,255,255,0.85)' : undefined,
              }}
            >
              <span>{cs.id}</span>
              <span>·</span>
              <span>{cs.category}</span>
            </div>

            {/* Folder Body */}
            <div
              className="folder-body"
              style={{
                background:
                  look === 'paper'
                    ? cs.folderColor
                    : `linear-gradient(180deg, ${cs.folderColor} 0%, rgba(255,255,255,0.92) 100%)`,
                border: look === 'glass' ? '1px solid rgba(255,255,255,0.9)' : undefined,
                boxShadow:
                  look === 'glass'
                    ? '0 16px 34px -22px rgba(18,18,18,0.28), inset 0 1px 0 rgba(255,255,255,0.95)'
                    : undefined,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                  <h3
                    style={{
                      fontFamily: look === 'paper' ? 'var(--font-paper-serif)' : 'var(--font-glass-sans)',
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

      <CaseStudyModal study={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
