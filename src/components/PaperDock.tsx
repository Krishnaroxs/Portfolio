import { Award, Briefcase, Compass, Home, Mail, User, Layers } from 'lucide-react';
import { PageRoute } from './Header';
import { prefetchRoute } from '../utils/loaders';

interface PaperDockProps {
  look: 'glass' | 'paper';
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const DOCK_ITEMS: { id: PageRoute; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'work', label: 'Work', Icon: Briefcase },
  { id: 'process', label: 'Process', Icon: Compass },
  { id: 'about', label: 'About', Icon: User },
  { id: 'credentials', label: 'Credentials', Icon: Award },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

export function PaperDock({ look, route, onNavigate }: PaperDockProps) {
  if (look !== 'paper') return null;

  return (
    <div className="paper-dock-wrap">
      <nav className="paper-dock" aria-label="Paper dock navigation">
        {DOCK_ITEMS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className={`dock-item ${route === id ? 'active' : ''}`}
            onClick={() => onNavigate(id)}
            onMouseEnter={() => prefetchRoute(id)}
            onFocus={() => prefetchRoute(id)}
            title={label}
            aria-label={label}
          >
            <Icon size={19} strokeWidth={2} />
          </button>
        ))}
        <span
          style={{
            width: 1.5,
            height: 24,
            background: 'rgba(29,27,24,0.18)',
            marginInline: 2,
          }}
        />
        <button
          type="button"
          className="dock-item"
          onClick={() => {
            const el =
              document.getElementById('practice') ??
              document.getElementById('practice-lazy-wrap');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            } else {
              onNavigate('home');
            }
          }}
          title="Skills Matrix"
          aria-label="Skills Matrix"
        >
          <Layers size={19} strokeWidth={2} />
        </button>
      </nav>
    </div>
  );
}
