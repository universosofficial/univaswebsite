import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCALE_METRICS } from '../data/univasosData';
import './ScaleMetrics.css';

gsap.registerPlugin(ScrollTrigger);

export const ScaleMetrics: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const outerRingRef = useRef<SVGGElement>(null);
  const innerRingRef = useRef<SVGGElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const emblem = emblemRef.current;
    const outerRing = outerRingRef.current;
    const innerRing = innerRingRef.current;
    const divider = dividerRef.current;
    const list = listRef.current;
    if (!section || !emblem || !outerRing || !innerRing || !divider || !list) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const items = list.querySelectorAll<HTMLElement>('.scale-metrics__item');

      /* Desktop: Zero scroll pinning or scrub — plays smoothly & automatically on view
         1) Centered U logo appears first
         2) Circles spin & emblem glides smoothly left
         3) Divider draws & all 3 stats slide cleanly in on the right */
      mm.add('(min-width: 52rem)', () => {
        const stage = section.querySelector<HTMLElement>('.scale-metrics__stage');
        gsap.set(emblem, { x: 0, scale: 1 });
        const stageRect = stage?.getBoundingClientRect();
        const emblemRect = emblem.getBoundingClientRect();
        const centerOffsetX =
          stageRect && emblemRect
            ? stageRect.left + stageRect.width / 2 - (emblemRect.left + emblemRect.width / 2)
            : 240;

        gsap.set(emblem, { x: centerOffsetX, scale: 1.18, opacity: 0 });
        gsap.set(divider, { scaleY: 0, opacity: 0, transformOrigin: 'top center' });
        gsap.set(items, { opacity: 0, x: 36 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
        });

        tl.to(emblem, {
          opacity: 1,
          duration: 0.35,
          ease: 'power2.out',
        })
          .to(
            outerRing,
            {
              rotation: 360,
              transformOrigin: '50% 50%',
              duration: 0.95,
              ease: 'power2.inOut',
            },
            0.05
          )
          .to(
            innerRing,
            {
              rotation: -270,
              transformOrigin: '50% 50%',
              duration: 0.95,
              ease: 'power2.inOut',
            },
            0.05
          )
          .to(
            emblem,
            {
              x: 0,
              scale: 1,
              duration: 0.65,
              ease: 'power3.inOut',
            },
            0.35
          )
          .to(
            divider,
            {
              scaleY: 1,
              opacity: 1,
              duration: 0.4,
              ease: 'power2.out',
            },
            0.72
          )
          .to(
            items,
            {
              opacity: 1,
              x: 0,
              duration: 0.48,
              stagger: 0.09,
              ease: 'power3.out',
            },
            0.78
          );

        return () => {
          tl.kill();
        };
      });

      /* Mobile / narrow screens: Clean quick vertical entrance */
      mm.add('(max-width: 51.999rem)', () => {
        gsap.set(emblem, { opacity: 0, scale: 0.9, y: 18 });
        gsap.set(items, { opacity: 0, y: 24 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        });

        tl.to(emblem, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: 'power3.out' })
          .to(
            outerRing,
            { rotation: 360, transformOrigin: '50% 50%', duration: 0.95, ease: 'power2.inOut' },
            '<'
          )
          .to(
            innerRing,
            { rotation: -270, transformOrigin: '50% 50%', duration: 0.95, ease: 'power2.inOut' },
            '<'
          )
          .to(
            items,
            { opacity: 1, y: 0, duration: 0.48, stagger: 0.1, ease: 'power3.out' },
            '-=0.45'
          );

        return () => {
          tl.kill();
        };
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="scale-metrics"
      aria-label="UnivasOS at a glance"
    >
      <div className="scale-metrics__inner">
        <div className="scale-metrics__stage">
          {/* Left column: Sculpted UnivasOS Orbital U Emblem (starts centered, circles & slides left) */}
          <div className="scale-metrics__emblem-col">
            <div className="u-orbit" ref={emblemRef} aria-hidden="true">
              <div className="u-orbit__glow" />
              <svg
                className="u-orbit__svg"
                viewBox="0 0 320 320"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Outer rotating orbit ring in crisp deep forest */}
                <g ref={outerRingRef} className="u-orbit__ring-outer">
                  <circle
                    cx="160"
                    cy="160"
                    r="146"
                    stroke="rgba(7,30,20,0.18)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M160 14 A146 146 0 0 1 286 87"
                    stroke="#071E14"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <circle cx="160" cy="14" r="5.5" fill="#071E14" />
                  <circle cx="160" cy="306" r="4" fill="#058C52" />
                </g>

                {/* Inner counter-rotating dashed precision orbit */}
                <g ref={innerRingRef} className="u-orbit__ring-inner">
                  <circle
                    cx="160"
                    cy="160"
                    r="116"
                    stroke="rgba(7,30,20,0.3)"
                    strokeWidth="1.4"
                    strokeDasharray="6 10"
                  />
                  <circle cx="276" cy="160" r="4.5" fill="#058C52" />
                </g>

                {/* Deep Forest Core Medallion with Luminous UnivasOS Lime U */}
                <circle
                  cx="160"
                  cy="160"
                  r="86"
                  fill="#071E14"
                  stroke="rgba(7,30,20,0.22)"
                  strokeWidth="2"
                />

                {/* Iconic UnivasOS U Mark */}
                <path
                  d="M126 122V166C126 184.778 141.222 200 160 200C178.778 200 194 184.778 194 166V122"
                  stroke="#C7FF9F"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                <circle cx="160" cy="136" r="10" fill="#FFFFFF" />
              </svg>
              <span className="u-orbit__caption">UNIVASOS</span>
            </div>
          </div>

          {/* Hairline vertical divider that draws in as the U lands left */}
          <div className="scale-metrics__divider" ref={dividerRef} aria-hidden="true" />

          {/* Right column: The 3 plain-English UnivasOS proof points */}
          <div className="scale-metrics__list" ref={listRef}>
            {SCALE_METRICS.map((metric) => (
              <div key={metric.label} className="scale-metrics__item">
                <p className="scale-metrics__headline">
                  <span className="scale-metrics__number">{metric.number}</span>
                  <span className="scale-metrics__plus">{metric.suffix}</span>
                  <span className="scale-metrics__unit">&nbsp;{metric.unit}</span>
                </p>
                <p className="scale-metrics__label">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
