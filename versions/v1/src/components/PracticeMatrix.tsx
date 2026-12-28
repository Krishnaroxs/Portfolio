import { useState } from 'react';
import { CORE_STACK, PRACTICE_TABS } from '../data/krishna';

interface PracticeMatrixProps {
  look: 'glass' | 'paper';
}

export function PracticeMatrix({ look }: PracticeMatrixProps) {
  const [activeId, setActiveId] = useState(PRACTICE_TABS[0].id);
  const current = PRACTICE_TABS.find((t) => t.id === activeId) ?? PRACTICE_TABS[0];

  return (
    <section id="practice" className="container-wide" style={{ paddingBlock: 52 }}>
      <div style={{ marginBottom: 22 }}>
        <div className="kicker">The Practice · 6 Disciplines</div>
        <h2
          style={{
            fontFamily: look === 'paper' ? 'var(--font-paper-serif)' : 'var(--font-glass-sans)',
            fontSize: 'clamp(1.65rem, 1.2rem + 1.4vw, 2.3rem)',
            fontWeight: 650,
            letterSpacing: '-0.03em',
            margin: '8px 0 6px',
          }}
        >
          Where business clarity meets technical execution.
        </h2>
        <p style={{ margin: 0, color: 'var(--g-ink-2)', maxWidth: 620 }}>
          Switch tabs to inspect Krishna&apos;s verified capabilities across requirements
          engineering, Databricks &amp; BI, Agile UAT, UI/UX &amp; MarTech, GenAI, and credentials.
        </p>

        {/* Prominent Core Stack & Tools Strip */}
        <div
          style={{
            marginTop: 16,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)', marginRight: 4 }}>
            CORE STACK:
          </span>
          {CORE_STACK.map((tool) => (
            <span
              key={tool.name}
              title={tool.role}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 999,
                fontSize: 12.5,
                fontWeight: tool.primary ? 700 : 600,
                background: tool.primary
                  ? tool.name === 'Databricks'
                    ? '#e4664a'
                    : look === 'paper'
                    ? 'var(--ink)'
                    : '#121212'
                  : look === 'paper'
                  ? 'var(--paper-3)'
                  : '#ffffff',
                color: tool.primary ? '#ffffff' : 'inherit',
                border:
                  look === 'paper'
                    ? '1.5px solid var(--ink)'
                    : tool.primary
                    ? '1px solid transparent'
                    : '1px solid var(--g-line-2)',
                boxShadow:
                  look === 'paper' && tool.primary ? '2px 2px 0 var(--ink)' : 'none',
              }}
            >
              <span>{tool.name}</span>
              {tool.name === 'Databricks' && (
                <span
                  className="mono"
                  style={{
                    fontSize: 9.5,
                    padding: '1px 6px',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.22)',
                    letterSpacing: '0.04em',
                  }}
                >
                  PRIMARY
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Tablist */}
      <div
        role="tablist"
        aria-label="Practice disciplines"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          paddingBottom: 6,
          marginBottom: 16,
        }}
      >
        {PRACTICE_TABS.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              style={{
                padding: '9px 15px',
                borderRadius: 999,
                whiteSpace: 'nowrap',
                fontSize: 13.5,
                fontWeight: 600,
                border:
                  look === 'paper'
                    ? '1.5px solid var(--ink)'
                    : isActive
                    ? '1px solid var(--g-ink)'
                    : '1px solid var(--g-line-2)',
                background: isActive
                  ? look === 'paper'
                    ? 'var(--coral)'
                    : 'var(--g-ink)'
                  : look === 'paper'
                  ? 'var(--paper-3)'
                  : 'rgba(255,255,255,0.8)',
                color: isActive ? '#ffffff' : 'inherit',
                boxShadow:
                  look === 'paper' && isActive ? '2.5px 2.5px 0 var(--ink)' : 'none',
                transition: 'all 0.2s var(--g-ease)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <div
        role="tabpanel"
        className={look === 'paper' ? 'paper-card' : 'g-glass'}
        style={{
          padding: '26px 26px 28px',
          borderRadius: 22,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 28,
          alignItems: 'start',
        }}
      >
        {/* Left: Schematic Illustration + Summary */}
        <div>
          <div className="mono" style={{ fontSize: 11.5, color: 'var(--g-accent)', fontWeight: 600 }}>
            {current.kicker}
          </div>
          <h3
            style={{
              fontFamily: look === 'paper' ? 'var(--font-paper-serif)' : 'var(--font-glass-sans)',
              fontSize: 22,
              margin: '6px 0 10px',
              letterSpacing: '-0.02em',
            }}
          >
            {current.label}
          </h3>
          <p style={{ margin: '0 0 14px', color: 'var(--g-ink-2)', fontSize: 14.5 }}>
            {current.summary}
          </p>
          <div
            className="mono"
            style={{
              display: 'inline-block',
              padding: '6px 12px',
              borderRadius: 999,
              fontSize: 11.5,
              background: look === 'paper' ? 'var(--paper-2)' : 'var(--g-blue-soft)',
              color: look === 'paper' ? 'var(--ink)' : 'var(--g-blue)',
              border: look === 'paper' ? '1px solid var(--ink)' : '1px solid rgba(47,107,255,0.2)',
            }}
          >
            {current.statText}
          </div>

          {/* Schematic Mini Diagram */}
          <div
            style={{
              marginTop: 18,
              padding: 14,
              borderRadius: 14,
              border: look === 'paper' ? '1.5px dashed var(--ink-3)' : '1px dashed var(--g-line-2)',
              background: look === 'paper' ? 'var(--paper)' : 'rgba(251,251,250,0.65)',
            }}
          >
            <svg viewBox="0 0 300 72" style={{ width: '100%', height: 'auto', display: 'block' }}>
              <rect x="6" y="16" width="76" height="40" rx="8" fill="#e6edff" stroke="#2f6bff" />
              <text x="44" y="40" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#121212">
                DISCOVER
              </text>
              <line x1="82" y1="36" x2="112" y2="36" stroke="#8a8378" strokeDasharray="3 3" />
              <rect x="112" y="16" width="76" height="40" rx="8" fill="#fde6df" stroke="#e4664a" />
              <text x="150" y="40" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#121212">
                VALIDATE
              </text>
              <line x1="188" y1="36" x2="218" y2="36" stroke="#8a8378" strokeDasharray="3 3" />
              <rect x="218" y="16" width="76" height="40" rx="8" fill="#d4ebe7" stroke="#0f5257" />
              <text x="256" y="40" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#121212">
                DELIVER
              </text>
            </svg>
          </div>
        </div>

        {/* Right: Categorized Skill Chips */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {current.groups.map((grp) => (
            <div key={grp.title}>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  color: 'var(--g-ink-3)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  marginBottom: 8,
                }}
              >
                {grp.title}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {grp.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      padding: '5px 11px',
                      borderRadius: 999,
                      fontSize: 12.5,
                      fontWeight: 500,
                      background: look === 'paper' ? 'var(--paper-2)' : '#ffffff',
                      border:
                        look === 'paper'
                          ? '1px solid rgba(29,27,24,0.28)'
                          : '1px solid var(--g-line-2)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {current.tools && (
            <div
              style={{
                paddingTop: 12,
                borderTop: '1px solid var(--g-line)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)', marginRight: 2 }}>
                STACK &amp; TOOLS:
              </span>
              {current.tools.map((tool) => {
                const isProminent =
                  tool === 'Databricks' || tool === 'SQL' || tool === 'Power BI';
                return (
                  <span
                    key={tool}
                    className="mono"
                    style={{
                      fontSize: 11,
                      fontWeight: isProminent ? 700 : 500,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background:
                        tool === 'Databricks'
                          ? '#fde6df'
                          : isProminent
                          ? '#e6edff'
                          : look === 'paper'
                          ? 'var(--paper-2)'
                          : '#fbfbfa',
                      color:
                        tool === 'Databricks'
                          ? '#c84327'
                          : isProminent
                          ? '#1d4ed8'
                          : 'inherit',
                      border:
                        tool === 'Databricks'
                          ? '1px solid rgba(228,102,74,0.45)'
                          : isProminent
                          ? '1px solid rgba(47,107,255,0.32)'
                          : '1px solid var(--g-line-2)',
                    }}
                  >
                    {tool}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
