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

const NAV_ITEMS: { id: SectionId; label: string; hideXs?: boolean }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills', hideXs: true },
  { id: 'recognition', label: 'Honors', hideXs: true },
  { id: 'education', label: 'Education', hideXs: true },
  { id: 'contact', label: 'Contact' },
];

export function Nav({ activeSection }: NavProps) {
  return (
    <header className="corner-nav">
      <div className="corner-nav-inner">
        <a href="#hero" className="nav-brand">
          <span>{PROFILE.name}</span>
        </a>

        <nav className="nav-menu" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`roll-link ${item.hideXs ? 'nav-hide-xs' : ''}`}
              aria-current={activeSection === item.id ? 'true' : undefined}
            >
              <span>{item.label}</span>
              <span aria-hidden="true">{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
