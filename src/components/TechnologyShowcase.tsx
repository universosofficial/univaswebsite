import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROPRIETARY_TECH } from '../data/univasosData';
import { TechArt } from './TechArt';
import './TechnologyShowcase.css';

gsap.registerPlugin(ScrollTrigger);

export const TechnologyShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll<HTMLElement>('.technology-card');
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: (i % 2) * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="technologies"
      ref={sectionRef}
      data-nav-theme="dark"
      className="technologies"
      aria-labelledby="technologies-title"
    >
      <div className="technologies__inner">
        <h2 className="technologies__title" id="technologies-title">
          How our tech works
        </h2>
        <div className="technologies__grid">
          {PROPRIETARY_TECH.map((tool) => (
            <article key={tool.id} className="technology-card">
              <div className="technology-card__copy">
                <span className="technology-card__tag">{tool.usedBy}</span>
                <h3>{tool.name}</h3>
                <p className="technology-card__category">{tool.category}</p>
                <p className="technology-card__description">{tool.description}</p>
              </div>
              <div className="technology-card__art">
                <TechArt id={tool.id} />
              </div>
            </article>
          ))}
        </div>
        <div className="technologies__more-wrap">
          <span className="technologies__more-line technologies__more-line--left" aria-hidden="true" />
          <p className="technologies__more">All working together inside UnivasOS</p>
          <span className="technologies__more-line technologies__more-line--right" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
