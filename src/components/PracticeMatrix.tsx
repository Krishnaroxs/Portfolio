import { useState } from 'react';
import { CORE_STACK, PRACTICE_TABS } from '../data/krishna';

interface PracticeMatrixProps {
  look: 'glass' | 'paper';
}

export function PracticeMatrix({ look }: PracticeMatrixProps) {
  const [activeId, setActiveId] = useState(PRACTICE_TABS[0].id);
  const current = PRACTICE_TABS.find((t) => t.id === activeId) ?? PRACTICE_TABS[0];
  const isGlass = look === 'glass';

  return (
    <section
      id="practice"
      className={isGlass ? 'donalky-section' : ''}
      style={{ paddingBlock: 56 }}
    >
      <div className="container-wide">
        <div style={{ marginBottom: 22 }}>
          <div className="kicker">The Practice · 6 Disciplines</div>
          <h2
            style={{
              fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
              fontSize: 'clamp(1.75rem, 1.2rem + 1.5vw, 2.5rem)',
              fontWeight: isGlass ? 300 : 650,
              letterSpacing: '-0.02em',
              margin: '8px 0 6px',
            }}
          >
            Where business clarity meets technical execution.
          </h2>
          <p style={{ margin: 0, color: 'var(--g-ink-2)', maxWidth: 640 }}>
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
                      : isGlass
                      ? '#ffffff'
                      : 'var(--ink)'
                    : isGlass
                    ? 'rgba(255,255,255,0.04)'
                    : 'var(--paper-3)',
                  color: tool.primary
                    ? tool.name === 'Databricks'
                      ? '#ffffff'
                      : isGlass
                      ? '#000000'
                      : '#ffffff'
                    : 'inherit',
                  border: isGlass
                    ? tool.primary
                      ? '1px solid transparent'
                      : '1px solid rgba(255,255,255,0.12)'
                    : '1.5px solid var(--ink)',
                  boxShadow:
                    !isGlass && tool.primary ? '2px 2px 0 var(--ink)' : 'none',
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
                  border: isGlass
                    ? isActive
                      ? '1px solid #ffffff'
                      : '1px solid rgba(255,255,255,0.12)'
                    : '1.5px solid var(--ink)',
                  background: isActive
                    ? isGlass
                      ? '#ffffff'
                      : 'var(--coral)'
                    : isGlass
                    ? 'rgba(255,255,255,0.03)'
                    : 'var(--paper-3)',
                  color: isActive
                    ? isGlass
                      ? '#000000'
                      : '#ffffff'
                    : isGlass
                    ? 'rgba(255,255,255,0.72)'
                    : 'inherit',
                  boxShadow:
                    !isGlass && isActive ? '2.5px 2.5px 0 var(--ink)' : 'none',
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
          className={isGlass ? 'g-glass' : 'paper-card'}
          style={{
            padding: '26px 26px 28px',
            borderRadius: 20,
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
                fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
                fontSize: 22,
                fontWeight: isGlass ? 400 : 650,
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
                background: isGlass ? 'rgba(255,255,255,0.06)' : 'var(--paper-2)',
                color: isGlass ? '#ffffff' : 'var(--ink)',
                border: isGlass ? '1px solid rgba(255,255,255,0.14)' : '1px solid var(--ink)',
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
                border: isGlass ? '1px dashed rgba(255,255,255,0.18)' : '1.5px dashed var(--ink-3)',
                background: isGlass ? 'rgba(255,255,255,0.02)' : 'var(--paper)',
              }}
            >
              <svg viewBox="0 0 300 72" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <rect
                  x="6"
                  y="16"
                  width="76"
                  height="40"
                  rx="8"
                  fill={isGlass ? 'rgba(74,144,226,0.18)' : '#e6edff'}
                  stroke="#4a90e2"
                />
                <text
                  x="44"
                  y="40"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isGlass ? '#ffffff' : '#121212'}
                >
                  DISCOVER
                </text>
                <line x1="82" y1="36" x2="112" y2="36" stroke="#8a8378" strokeDasharray="3 3" />
                <rect
                  x="112"
                  y="16"
                  width="76"
                  height="40"
                  rx="8"
                  fill={isGlass ? 'rgba(228,102,74,0.18)' : '#fde6df'}
                  stroke="#e4664a"
                />
                <text
                  x="150"
                  y="40"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isGlass ? '#ffffff' : '#121212'}
                >
                  VALIDATE
                </text>
                <line x1="188" y1="36" x2="218" y2="36" stroke="#8a8378" strokeDasharray="3 3" />
                <rect
                  x="218"
                  y="16"
                  width="76"
                  height="40"
                  rx="8"
                  fill={isGlass ? 'rgba(80,227,194,0.18)' : '#d4ebe7'}
                  stroke="#2f7f7a"
                />
                <text
                  x="256"
                  y="40"
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isGlass ? '#ffffff' : '#121212'}
                >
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
                        background: isGlass ? 'rgba(255,255,255,0.04)' : 'var(--paper-2)',
                        border: isGlass
                          ? '1px solid rgba(255,255,255,0.1)'
                          : '1px solid rgba(29,27,24,0.28)',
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
                  borderTop: isGlass ? '1px solid rgba(255,255,255,0.08)' : '1px solid var(--g-line)',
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
                            ? isGlass
                              ? 'rgba(228,102,74,0.22)'
                              : '#fde6df'
                            : isProminent
                            ? isGlass
                              ? 'rgba(74,144,226,0.22)'
                              : '#e6edff'
                            : isGlass
                            ? 'rgba(255,255,255,0.04)'
                            : 'var(--paper-2)',
                        color:
                          tool === 'Databricks'
                            ? isGlass
                              ? '#ff9d87'
                              : '#c84327'
                            : isProminent
                            ? isGlass
                              ? '#93c5fd'
                              : '#1d4ed8'
                            : 'inherit',
                        border:
                          tool === 'Databricks'
                            ? '1px solid rgba(228,102,74,0.45)'
                            : isProminent
                            ? '1px solid rgba(74,144,226,0.38)'
                            : isGlass
                            ? '1px solid rgba(255,255,255,0.1)'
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
      </div>
    </section>
  );
}
