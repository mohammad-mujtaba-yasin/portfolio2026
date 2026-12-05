import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  items: NavItem[];
  activeId: string;
}

export function Navbar({ items, activeId }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <nav aria-label="Main" className={`ref-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="ref-nav-inner">
          <a href="#home" className="ref-brand" onClick={() => setMenuOpen(false)}>
            <span>{PROFILE.firstName}</span>
            <span className="ref-brand-last">{PROFILE.lastName}</span>
          </a>

          <ul className="ref-nav-links">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`ref-nav-link ${activeId === item.id ? 'is-active' : ''}`}
                  aria-current={activeId === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="ref-hamburger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="ref-hamburger-line" />
            <span className="ref-hamburger-line" />
          </button>
        </div>

        <div
          className="ref-scroll-progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </nav>

      <div id="mobile-menu" className={`ref-mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <span className="ref-mobile-brand">{PROFILE.firstName}</span>

        <button
          type="button"
          className="ref-mobile-close"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <X size={28} strokeWidth={1.5} aria-hidden="true" />
        </button>

        {items.map((item, idx) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`ref-mobile-link ${activeId === item.id ? 'is-active' : ''}`}
            style={{ transitionDelay: menuOpen ? `${100 + idx * 50}ms` : '0ms' }}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}
