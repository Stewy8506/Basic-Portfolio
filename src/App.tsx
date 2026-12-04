import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Nav, type SectionId } from './components/Nav';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Recognition } from './components/Recognition';
import { Education } from './components/Education';
import { Contact } from './components/Contact';

const SECTION_IDS: SectionId[] = [
  'hero',
  'experience',
  'work',
  'skills',
  'recognition',
  'education',
  'contact',
];

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = reducedMotion
      ? null
      : new Lenis({
          autoRaf: true,
          lerp: 0.09,
          smoothWheel: true,
          anchors: true,
        });

    const cutout = document.querySelector<HTMLElement>('[data-hero-parallax]');
    const hero = document.getElementById('hero');

    const updateParallax = (scrollY: number) => {
      if (!cutout || !hero) return;
      const clamped = Math.max(0, Math.min(scrollY, hero.offsetHeight));
      cutout.style.setProperty('--parallax-y', `${(clamped * 0.22).toFixed(2)}px`);
    };

    const unsubscribeScroll = lenis?.on('scroll', ({ scroll }) => {
      updateParallax(scroll);
    });

    const hash = window.location.hash.replace('#', '') as SectionId;
    if (hash && SECTION_IDS.includes(hash)) {
      const target = document.getElementById(hash);
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { immediate: true });
          updateParallax(target.offsetTop);
        } else {
          target.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
        }
      }
    }

    return () => {
      unsubscribeScroll?.();
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav activeSection={activeSection} />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Recognition />
        <Education />
        <Contact />
      </main>
    </>
  );
}

export default App;
