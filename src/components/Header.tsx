import { useEffect, useState } from 'react';
import { FileText, Layers, Menu, Pause, Play, X } from 'lucide-react';
import { PROFILE } from '../data/krishna';
import { prefetchLook, prefetchRoute } from '../utils/loaders';

export type PageRoute = 'home' | 'work' | 'process' | 'about' | 'credentials' | 'contact';

interface HeaderProps {
  look: 'glass' | 'paper';
  onToggleLook: (look: 'glass' | 'paper') => void;
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export function useMumbaiTime() {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
      setTimeStr(formatted);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return timeStr;
}

export function Header({
  look,
  onToggleLook,
  route,
  onNavigate,
  motionPaused,
  onToggleMotion,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const mumbaiTime = useMumbaiTime();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="site-header-wrap">
      <header className={`site-header ${scrolled ? 'scrolled' : ''} ${look === 'glass' ? 'g-glass' : ''}`}>
        {/* Left: Brand mark + Look Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '4px 10px',
              fontWeight: 650,
              fontSize: 14.5,
              letterSpacing: look === 'glass' ? '0.1em' : '-0.03em',
              fontFamily: look === 'glass' ? 'var(--font-glass-display)' : 'inherit',
            }}
            aria-label="Krishna Telang Home"
          >
            {look === 'glass' ? (
              <>
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 999,
                    background: '#ffffff',
                    boxShadow: '0 0 10px rgba(255,255,255,0.85)',
                  }}
                />
                <span>KRISHNA</span>
              </>
            ) : (
              <>
                <span>K</span>
                <span style={{ color: 'var(--g-accent)' }}>.</span>
                <span>T</span>
              </>
            )}
          </button>

          <div className="look-switch" role="group" aria-label="Theme look switcher">
            <button
              type="button"
              className={`look-btn ${look === 'paper' ? 'active' : ''}`}
              onClick={() => onToggleLook('paper')}
              onMouseEnter={() => prefetchLook('paper')}
              onFocus={() => prefetchLook('paper')}
              aria-pressed={look === 'paper'}
            >
              <FileText size={13} />
              <span>Paper</span>
            </button>
            <button
              type="button"
              className={`look-btn ${look === 'glass' ? 'active' : ''}`}
              onClick={() => onToggleLook('glass')}
              onMouseEnter={() => prefetchLook('glass')}
              onFocus={() => prefetchLook('glass')}
              aria-pressed={look === 'glass'}
            >
              <Layers size={13} />
              <span>Glass</span>
            </button>
          </div>
        </div>

        {/* Center/Right: Desktop Navigation */}
        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${route === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
              onMouseEnter={() => prefetchRoute(item.id)}
              onFocus={() => prefetchRoute(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls: Motion toggle (Paper) / Quick LinkedIn or Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {look === 'paper' && (
            <button
              type="button"
              onClick={onToggleMotion}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 999,
                border: '1.5px solid var(--ink)',
                background: 'var(--paper-2)',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  background: motionPaused ? 'var(--ink-3)' : 'var(--coral)',
                }}
              />
              {motionPaused ? <Play size={11} /> : <Pause size={11} />}
              <span>{motionPaused ? 'Resume' : 'Pause Motion'}</span>
            </button>
          )}

          {look === 'glass' && (
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="mono"
              style={{
                display: 'none',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                fontSize: 11,
                color: 'rgba(255,255,255,0.75)',
              }}
            >
              LinkedIn ↗
            </a>
          )}

          <button
            type="button"
            className="menu-toggle-btn"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 12px',
              borderRadius: 999,
              border: look === 'paper' ? '1.5px solid var(--ink)' : '1px solid rgba(255,255,255,0.14)',
              background: look === 'paper' ? 'var(--paper-2)' : 'rgba(255,255,255,0.06)',
              color: look === 'paper' ? 'var(--ink)' : '#ffffff',
              fontSize: 12.5,
              fontWeight: 600,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {drawerOpen ? <X size={15} /> : <Menu size={15} />}
            <span className="mono" style={{ fontSize: 11 }}>
              Menu
            </span>
          </button>
        </div>
      </header>

      {/* Dropdown Menu Drawer */}
      {drawerOpen && (
        <div
          className={look === 'paper' ? 'paper-card' : 'g-glass'}
          style={{
            maxWidth: 340,
            marginLeft: 'auto',
            marginRight: 'max(24px, calc((100vw - 1120px) / 2))',
            marginTop: 10,
            padding: 16,
            borderRadius: 18,
            pointerEvents: 'auto',
            background: look === 'glass' ? 'rgba(12, 12, 14, 0.92)' : undefined,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: 10,
              marginBottom: 10,
              borderBottom: '1px solid var(--g-line)',
            }}
          >
            <span className="mono" style={{ fontSize: 11, color: 'var(--g-ink-3)' }}>
              MUMBAI · {mumbaiTime} IST
            </span>
            <span className="live-dot" title="Online" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  setDrawerOpen(false);
                }}
                onMouseEnter={() => prefetchRoute(item.id)}
                onFocus={() => prefetchRoute(item.id)}
                style={{
                  textAlign: 'left',
                  padding: '9px 12px',
                  borderRadius: 10,
                  fontWeight: route === item.id ? 700 : 500,
                  background:
                    route === item.id
                      ? look === 'paper'
                        ? 'var(--coral)'
                        : 'rgba(255,255,255,0.14)'
                      : 'transparent',
                  color: route === item.id ? '#fff' : 'inherit',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            style={{
              marginTop: 12,
              paddingTop: 10,
              borderTop: '1px solid var(--g-line)',
              display: 'flex',
              gap: 8,
            }}
          >
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              style={{ flex: 1, justifyContent: 'center', padding: '7px 10px', fontSize: 12 }}
            >
              Resume PDF
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              style={{ flex: 1, justifyContent: 'center', padding: '7px 10px', fontSize: 12 }}
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
