import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="chapter">
      <div className="chapter-inner">
        <div className="chapter-header">
          <h2 className="chapter-title">Contact</h2>
          <span className="chapter-index">Open to engineering roles</span>
        </div>

        <div className="finale-body">
          <p className="finale-prompt">Let’s build something fast and reliable.</p>
          <p className="finale-headline">Reach out directly by email.</p>

          <div className="finale-email-row">
            <a href={`mailto:${PROFILE.email}`} className="finale-email-link">
              {PROFILE.email}
            </a>

            <button
              type="button"
              className="btn-flood"
              data-copied={copied}
              onClick={handleCopy}
            >
              <span className="btn-flood-bg" aria-hidden="true" />
              <span>{copied ? 'Copied' : 'Copy address'}</span>
            </button>
          </div>
        </div>

        <footer className="finale-footer">
          <span>
            {PROFILE.name}, {PROFILE.location}
          </span>

          <div className="finale-links">
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a>
            {PROFILE.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer noopener">
                {link.label}
              </a>
            ))}
            <a href="#hero">Back to top ↑</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
