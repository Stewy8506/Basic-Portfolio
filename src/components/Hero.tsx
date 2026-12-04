import type { CSSProperties } from 'react';
import { PROFILE } from '../data/portfolio';
import { TopoBackground } from './TopoBackground';

export function Hero() {
  return (
    <section id="hero" className="chapter hero-chapter">
      <TopoBackground />

      <div className="hero-stage">
        <div className="hero-cutout-wrap hero-enter" style={{ '--i': 1 } as CSSProperties}>
          <img
            src="/anuvab-character.png"
            alt="Anuvab Das"
            className="hero-cutout-img"
            data-hero-parallax
          />
        </div>

        <a href="#experience" className="hero-scroll-indicator hero-enter" style={{ '--i': 4 } as CSSProperties}>
          <span>SCROLL</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </a>

        <div className="hero-editorial-block">
          <div className="tactile-pill hero-enter" style={{ '--i': 0 } as CSSProperties}>
            CURRENTLY BUILDING · OPEN TO SELECT ROLES
          </div>

          <h1 className="hero-headline hero-enter" style={{ '--i': 2 } as CSSProperties}>
            <span className="hero-headline-serif">Systems &amp;</span>
            <span className="hero-headline-sans">
              Full-Stack
              <br />
              Engineer.
            </span>
          </h1>

          <p className="hero-summary hero-enter" style={{ '--i': 3 } as CSSProperties}>
            Shipping end-to-end systems from Kolkata — Rust AST tooling, shop-floor apps at Volvo
            Eicher, and ESP32 firmware.
          </p>

          <div className="hero-cta-row hero-enter" style={{ '--i': 4 } as CSSProperties}>
            <a href="#work" className="tactile-btn tactile-btn-cyan tactile-btn-lg">
              <span>EXPLORE WORKS</span>
              <span className="btn-arrow" aria-hidden="true">
                ↗
              </span>
            </a>

            <div className="hero-social-links">
              <a
                href={PROFILE.links[1].href}
                target="_blank"
                rel="noreferrer noopener"
                className="hero-text-cta"
              >
                <span>GITHUB</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={PROFILE.links[2].href}
                target="_blank"
                rel="noreferrer noopener"
                className="hero-text-cta"
              >
                <span>LINKEDIN</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
