import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export type SectionId =
  | 'hero'
  | 'experience'
  | 'work'
  | 'skills'
  | 'recognition'
  | 'education'
  | 'contact';

interface NavProps {
  activeSection: SectionId;
}

const MENU_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'hero', label: 'Overview' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Selected Works' },
  { id: 'skills', label: 'Technical Stack' },
  { id: 'recognition', label: 'Honors & Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

function formatIST() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function Nav({ activeSection }: NavProps) {
  const [timeIST, setTimeIST] = useState(formatIST);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setTimeIST(formatIST()), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="corner-hud">
        <a href="#hero" className="hud-wordmark">
          anv.
        </a>

        <div className="hud-clock" aria-label={`Local time in Kolkata: ${timeIST} IST`}>
          <span className="hud-clock-dot" aria-hidden="true" />
          <span>KOLKATA · {timeIST} IST</span>
        </div>

        <div className="hud-actions">
          <a href="#contact" className="tactile-btn tactile-btn-cyan">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>CONTACT</span>
          </a>

          <button
            type="button"
            className="tactile-btn tactile-btn-icon"
            aria-expanded={menuOpen}
            aria-controls="nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`hamburger ${menuOpen ? 'is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        id="nav-drawer"
        className={`drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setMenuOpen(false);
        }}
      >
        <nav className="drawer-panel" aria-label="Section navigation">
          <div className="drawer-head">
            <span className="drawer-label">NAVIGATION</span>
            <button
              type="button"
              className="drawer-close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              ESC
            </button>
          </div>

          <ul className="drawer-list">
            {MENU_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="drawer-link"
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="drawer-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="drawer-foot">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <div className="drawer-socials">
              {PROFILE.links.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer noopener">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
