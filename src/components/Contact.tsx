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
        <div className="finale-body">
          <span className="sec-eyebrow">Contact</span>
          <h2 className="finale-headline">Let’s build something fast and reliable.</h2>

          <div className="finale-email-row">
            <a href={`mailto:${PROFILE.email}`} className="finale-email-link">
              {PROFILE.email}
            </a>

            <button
              type="button"
              className="btn-flood btn-flood-solid"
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
