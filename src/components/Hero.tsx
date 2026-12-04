import { useState, type CSSProperties } from 'react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="hero" className="chapter">
      <div className="chapter-inner hero-inner">
        <div className="grid-12 hero-split">
          <div className="hero-copy-col">
            <p className="hero-kicker hero-enter" style={{ '--i': 0 } as CSSProperties}>
              B.Tech ECE ’28, {PROFILE.location}
            </p>

            <h1 className="hero-title hero-enter" style={{ '--i': 1 } as CSSProperties}>
              {PROFILE.name}
            </h1>

            <p className="hero-subtitle hero-enter" style={{ '--i': 2 } as CSSProperties}>
              Full-Stack Software <strong>&amp;</strong> Embedded Systems Engineer
            </p>

            <p className="hero-bio hero-enter" style={{ '--i': 3 } as CSSProperties}>
              {PROFILE.bio}
            </p>

            <div className="hero-buttons hero-enter" style={{ '--i': 4 } as CSSProperties}>
              <button
                type="button"
                className="btn-flood btn-flood-solid"
                data-copied={copied}
                onClick={handleCopyEmail}
              >
                <span className="btn-flood-bg" aria-hidden="true" />
                <span>{copied ? 'Email copied' : 'Copy email'}</span>
              </button>

              <div className="hero-text-links">
                {PROFILE.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-arrow-link"
                  >
                    <span>{link.label}</span>
                    <span className="glyph" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-visual-col hero-enter" style={{ '--i': 2 } as CSSProperties}>
            <div className="hero-figure">
              <div className="hero-figure-aura" aria-hidden="true" />
              <img
                src="/anuvab-character.png"
                alt="Anuvab Das"
                className="hero-figure-img"
              />
            </div>
          </div>
        </div>

        <div className="hero-footer-bar hero-enter" style={{ '--i': 5 } as CSSProperties}>
          <span className="hero-footer-note">Volvo Eicher Intern ’26 / Rust, Next.js, ESP32</span>
          <a href="#experience" className="scroll-cue">
            <span>Scroll to explore</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
