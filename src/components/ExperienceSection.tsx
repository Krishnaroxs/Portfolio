import { useState } from 'react';
import { Award, Briefcase, ChevronDown, ChevronUp, GraduationCap } from 'lucide-react';
import { AWARDS, EXPERIENCES } from '../data/krishna';

interface ExperienceSectionProps {
  look: 'glass' | 'paper';
}

export function ExperienceSection({ look }: ExperienceSectionProps) {
  const [showEarly, setShowEarly] = useState(false);
  const isGlass = look === 'glass';
  const visibleExperiences = showEarly
    ? EXPERIENCES
    : EXPERIENCES.filter((e) => e.type !== 'early');

  return (
    <section
      id="timeline"
      className={isGlass ? 'donalky-section' : ''}
      style={{ paddingBlock: 56 }}
    >
      <div className="container-wide">
        <div style={{ marginBottom: 24 }}>
          <div className="kicker">Track Record · Experience &amp; Recognition</div>
          <h2
            style={{
              fontFamily: isGlass ? 'var(--font-glass-display)' : 'var(--font-paper-serif)',
              fontSize: 'clamp(1.75rem, 1.2rem + 1.5vw, 2.5rem)',
              fontWeight: isGlass ? 300 : 650,
              letterSpacing: '-0.02em',
              margin: '8px 0 0',
            }}
          >
            From campus leadership &amp; growth to enterprise automotive analytics.
          </h2>
        </div>

        {/* Awards Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: 14,
            marginBottom: 24,
          }}
        >
          {AWARDS.map((award) => (
            <div
              key={award.title}
              className={isGlass ? 'donalky-card' : 'paper-card'}
              style={{ padding: 18, borderRadius: 18 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Award size={16} color="var(--g-accent)" />
                <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>
                  {award.period}
                </span>
              </div>
              <div style={{ fontWeight: 650, fontSize: 15.5, marginBottom: 4 }}>{award.title}</div>
              <div style={{ fontSize: 13, color: 'var(--g-ink-2)' }}>{award.detail}</div>
            </div>
          ))}
        </div>

        {/* Experience Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {visibleExperiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className={isGlass ? 'donalky-card' : 'paper-card'}
              style={{ padding: 22, borderRadius: 18 }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <Briefcase size={15} color={isGlass ? '#4a90e2' : 'var(--g-blue)'} />
                    <h3
                      style={{
                        margin: 0,
                        fontSize: 18,
                        fontWeight: isGlass ? 500 : 700,
                        fontFamily: isGlass ? 'var(--font-glass-display)' : 'inherit',
                      }}
                    >
                      {exp.company}
                    </h3>
                    {exp.client && (
                      <span
                        className="mono"
                        style={{
                          fontSize: 11,
                          padding: '3px 9px',
                          borderRadius: 999,
                          background: isGlass ? 'rgba(74,144,226,0.18)' : 'var(--g-blue-soft)',
                          color: isGlass ? '#93c5fd' : 'var(--g-blue)',
                          border: isGlass ? '1px solid rgba(74,144,226,0.3)' : 'none',
                          fontWeight: 600,
                        }}
                      >
                        Client: {exp.client}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--g-ink-2)', marginTop: 2 }}>
                    {exp.role}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="mono" style={{ fontSize: 12, fontWeight: 600 }}>
                    {exp.period}
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>
                    {exp.location}
                  </div>
                </div>
              </div>

              <ul
                style={{
                  margin: '10px 0 12px',
                  paddingLeft: 18,
                  color: 'var(--g-ink-2)',
                  display: 'grid',
                  gap: 6,
                  fontSize: 14,
                }}
              >
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="mono"
                    style={{
                      fontSize: 10.5,
                      padding: '3px 9px',
                      borderRadius: 999,
                      background: isGlass ? 'rgba(255,255,255,0.05)' : 'var(--paper-2)',
                      border: isGlass ? '1px solid rgba(255,255,255,0.1)' : '1px solid var(--g-line-2)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowEarly((v) => !v)}
          >
            {showEarly ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            {showEarly ? 'Hide early ventures (2020–2023)' : 'Show 5 earlier roles (TecTree, GrowPartner, Swell, Pubcrawlers, IMUN)'}
          </button>

          {/* Quick Education Pill */}
          <div
            className={isGlass ? 'g-soft' : 'paper-card'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 14px',
              borderRadius: 999,
              fontSize: 13,
            }}
          >
            <GraduationCap size={16} color="var(--g-accent)" />
            <span>
              <strong>MBA</strong> (Amity, 8.79 CGPA) · <strong>BA</strong> (Delhi University, 7.0 CGPA)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
