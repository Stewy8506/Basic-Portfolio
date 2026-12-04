import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { TopoBackground } from './TopoBackground';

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
    <section id="contact" className="chapter finale-chapter">
      <TopoBackground className="topo-bg-subtle" />

      <div className="chapter-inner finale-inner">
        <div className="finale-body">
          <div className="tactile-pill">AVAILABLE FOR SELECT ROLES &amp; COLLABORATIONS</div>

          <h2 className="finale-headline">
            <span className="serif-italic">Let’s build</span> something real.
          </h2>

          <div className="finale-email-row">
            <a href={`mailto:${PROFILE.email}`} className="finale-email-link">
              {PROFILE.email}
            </a>

            <button
              type="button"
              className="tactile-btn tactile-btn-cyan tactile-btn-lg"
              onClick={handleCopy}
            >
              <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY EMAIL'}</span>
            </button>
          </div>
        </div>

        <footer className="finale-footer">
          <span>ANUVAB DAS · KOLKATA, INDIA</span>

          <div className="finale-links">
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a>
            {PROFILE.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer noopener">
                {link.label.toUpperCase()} ↗
              </a>
            ))}
            <a href="#hero">TOP ↑</a>
          </div>
        </footer>
      </div>
    </section>
  );
}
