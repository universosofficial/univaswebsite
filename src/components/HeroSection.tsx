import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ProductId } from '../data/univasosData';
import './HeroSection.css';

interface HeroSectionProps {
  onSelectProduct: (id: ProductId) => void;
}

type CreativeReelKind =
  | 'wd-montage'
  | 'cm-montage'
  | 'wws-wetransfer'
  | 'vh-remini'
  | 'wd-airtable'
  | 'cm-eventbrite'
  | 'wws-montage'
  | 'vh-evernote'
  | 'wd-aol'
  | 'cm-airtable'
  | 'wws-evernote'
  | 'vh-wetransfer';

interface HeroCreativeCard {
  id: string;
  appId: ProductId;
  appName: string;
  kind: CreativeReelKind;
  darkLogo?: boolean;
}

const HERO_CREATIVE_CARDS: HeroCreativeCard[] = [
  { id: 'c1', appId: 'watchdog', appName: 'Watchdog', kind: 'wd-montage' },
  { id: 'c2', appId: 'callme', appName: 'CallMe', kind: 'cm-montage' },
  { id: 'c3', appId: 'wws', appName: 'World Wide Security', kind: 'wws-wetransfer' },
  { id: 'c4', appId: 'virtual-human', appName: 'Virtual Human', kind: 'vh-remini' },
  { id: 'c5', appId: 'watchdog', appName: 'Watchdog', kind: 'wd-airtable', darkLogo: true },
  { id: 'c6', appId: 'callme', appName: 'CallMe', kind: 'cm-eventbrite' },
  { id: 'c7', appId: 'wws', appName: 'World Wide Security', kind: 'wws-montage' },
  { id: 'c8', appId: 'virtual-human', appName: 'Virtual Human', kind: 'vh-evernote' },
  { id: 'c9', appId: 'watchdog', appName: 'Watchdog', kind: 'wd-aol' },
  { id: 'c10', appId: 'callme', appName: 'CallMe', kind: 'cm-airtable', darkLogo: true },
  { id: 'c11', appId: 'wws', appName: 'World Wide Security', kind: 'wws-evernote' },
  { id: 'c12', appId: 'virtual-human', appName: 'Virtual Human', kind: 'vh-wetransfer' },
];

/**
 * Rock-steady horizontal [Icon + Wordmark] centered in every card,
 * matching Bending Spoons' Vimeo, Evernote, Airtable, Brightcove, Komoot & Remini lockups.
 */
const CenteredLockup: React.FC<{ appId: ProductId; dark?: boolean; kind: CreativeReelKind }> = ({
  appId,
  dark = false,
  kind,
}) => {
  const animateIcon =
    kind === 'wd-airtable' || kind === 'wd-aol' || kind === 'cm-eventbrite';

  switch (appId) {
    case 'watchdog':
      return (
        <div className={`bs-lockup ${dark ? 'bs-lockup--dark' : 'bs-lockup--light'}`}>
          <img
            src="/assets/logos/watchdog-mark.png"
            alt=""
            className={`bs-lockup__wd-mark ${dark ? 'is-dark' : 'is-light'} ${
              animateIcon ? 'bs-icon-snap' : ''
            }`}
          />
          <span className="bs-lockup__text bs-lockup__text--wd">watchdog</span>
        </div>
      );

    case 'callme':
      return (
        <div className={`bs-lockup ${dark ? 'bs-lockup--dark' : 'bs-lockup--light'}`}>
          <img
            src={
              dark
                ? '/assets/logos/callme-logo-light.png'
                : '/assets/logos/callme-logo-dark.png'
            }
            alt="CallMe"
            className={`bs-lockup__callme ${
              kind === 'cm-eventbrite' ? 'bs-lockup__callme--white' : ''
            }`}
          />
        </div>
      );

    case 'wws':
      return (
        <div className={`bs-lockup ${dark ? 'bs-lockup--dark' : 'bs-lockup--light'}`}>
          <svg
            className="bs-lockup__wws-icon"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M32 56s20-10 20-25V13L32 5 12 13v18c0 15 20 25 20 25z"
              stroke="currentColor"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M23 31l6 6 12-12"
              stroke="currentColor"
              strokeWidth="4.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="bs-lockup__text bs-lockup__text--wws">
            World Wide
            <br />
            Security
          </span>
        </div>
      );

    case 'virtual-human':
      return (
        <div className={`bs-lockup ${dark ? 'bs-lockup--dark' : 'bs-lockup--light'}`}>
          <svg
            className="bs-lockup__vh-icon"
            viewBox="0 0 44 44"
            fill="none"
            aria-hidden="true"
          >
            <rect width="44" height="44" rx="12" fill="rgba(255,255,255,0.18)" />
            <circle cx="22" cy="15" r="5" fill="#FFFFFF" />
            <path
              d="M11 34C11 27.9 15.9 23 22 23C28.1 23 33 27.9 33 34"
              stroke="#FFFFFF"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M32.5 7L33.6 9.9L36.5 11L33.6 12.1L32.5 15L31.4 12.1L28.5 11L31.4 9.9L32.5 7Z"
              fill="#FFFFFF"
            />
          </svg>
          <span className="bs-lockup__text bs-lockup__text--vh">Virtual Human</span>
        </div>
      );
  }
};

/**
 * Creative video-style motion layers modeled 1-to-1 after Bending Spoons' actual hero videos:
 * - Photographic / Editorial multi-cut film montages (Komoot, Brightcove, Vimeo)
 * - Clean vertical split-screen portrait reveal (Remini)
 * - Matte vector kinetic card-to-ring sequences (WeTransfer)
 * - Painterly corner shapes on matte charcoal (Evernote)
 * - Minimal Swiss paper & solid brand color reveals (Airtable, Eventbrite, AOL)
 */
const CreativeBackdrop: React.FC<{ kind: CreativeReelKind }> = ({ kind }) => {
  switch (kind) {
    /* Watchdog warm illustrated editorial montage (Komoot/Vimeo style) */
    case 'wd-montage':
      return (
        <div className="bs-bg bs-bg--montage">
          <img src="/assets/editorial/hero-commerce.jpg" alt="" className="bs-cut bs-cut--1" />
          <img src="/assets/editorial/hero-logistics.jpg" alt="" className="bs-cut bs-cut--2" />
          <img src="/assets/editorial/hero-electronics.jpg" alt="" className="bs-cut bs-cut--3" />
          <img src="/assets/editorial/hero-property.jpg" alt="" className="bs-cut bs-cut--4" />
          <div className="bs-flash bs-flash--wd" />
          <div className="bs-scrim" />
        </div>
      );

    /* CallMe real 35mm human lifestyle montage (Komoot/Brightcove style) */
    case 'cm-montage':
      return (
        <div className="bs-bg bs-bg--montage">
          <img src="/assets/editorial/cm-life-1.jpg" alt="" className="bs-cut3 bs-cut3--1" />
          <img src="/assets/editorial/cm-life-2.jpg" alt="" className="bs-cut3 bs-cut3--2" />
          <img src="/assets/generated/story-offline-voice.jpg" alt="" className="bs-cut3 bs-cut3--3" />
          <div className="bs-scrim bs-scrim--warm" />
        </div>
      );

    /* World Wide Security flat Swiss vector sequence (WeTransfer style) */
    case 'wws-wetransfer':
      return (
        <div className="bs-bg bs-bg--wt-cobalt">
          <div className="bs-wt-stage">
            <div className="bs-wt-ring" />
            <div className="bs-wt-cards">
              <span className="bs-wt-doc bs-wt-doc--a">SAFE</span>
              <span className="bs-wt-doc bs-wt-doc--b">CASE</span>
              <span className="bs-wt-doc bs-wt-doc--c">HELP</span>
            </div>
            <div className="bs-wt-folder" />
          </div>
        </div>
      );

    /* Virtual Human clean vertical before/after reveal wipe (Remini style) */
    case 'vh-remini':
      return (
        <div className="bs-bg bs-bg--remini">
          <img
            src="/assets/generated/virtual-human-card.jpg"
            alt=""
            className="bs-remini-img bs-remini-img--before"
          />
          <div className="bs-remini-after-wrap">
            <img
              src="/assets/generated/virtual-human-card.jpg"
              alt=""
              className="bs-remini-img bs-remini-img--after"
            />
          </div>
          <div className="bs-remini-line" />
          <div className="bs-scrim bs-scrim--soft" />
        </div>
      );

    /* Watchdog crisp ivory paper geometric card (Airtable style) */
    case 'wd-airtable':
      return <div className="bs-bg bs-bg--ivory" />;

    /* CallMe bold matte emerald card with crisp subtle pulse (Eventbrite/AOL style) */
    case 'cm-eventbrite':
      return (
        <div className="bs-bg bs-bg--emerald">
          <span className="bs-flat-ring bs-flat-ring--1" />
          <span className="bs-flat-ring bs-flat-ring--2" />
        </div>
      );

    /* WWS crisp documentary footage montage (Brightcove style) */
    case 'wws-montage':
      return (
        <div className="bs-bg bs-bg--montage">
          <img src="/assets/generated/story-trust-bridge.jpg" alt="" className="bs-cut3 bs-cut3--1" />
          <img src="/assets/generated/wws-card.jpg" alt="" className="bs-cut3 bs-cut3--2" />
          <img src="/assets/generated/story-founder.jpg" alt="" className="bs-cut3 bs-cut3--3" />
          <div className="bs-scrim" />
        </div>
      );

    /* Virtual Human painterly corner shapes on matte charcoal (Evernote style) */
    case 'vh-evernote':
      return (
        <div className="bs-bg bs-bg--evernote">
          <span className="bs-corner bs-corner--tl bs-corner--lavender" />
          <span className="bs-corner bs-corner--tr bs-corner--amber" />
          <span className="bs-corner bs-corner--br bs-corner--mint" />
        </div>
      );

    /* Watchdog signature bold sky solid card (AOL style) */
    case 'wd-aol':
      return (
        <div className="bs-bg bs-bg--wd-sky">
          <span className="bs-aol-sweep" />
        </div>
      );

    /* CallMe clean pale-mint studio card (Airtable style) */
    case 'cm-airtable':
      return (
        <div className="bs-bg bs-bg--pale-mint">
          <span className="bs-mint-wave" />
        </div>
      );

    /* WWS matte charcoal corner shapes (Evernote style) */
    case 'wws-evernote':
      return (
        <div className="bs-bg bs-bg--evernote">
          <span className="bs-corner bs-corner--tl bs-corner--cobalt" />
          <span className="bs-corner bs-corner--tr bs-corner--sky" />
          <span className="bs-corner bs-corner--br bs-corner--lime" />
        </div>
      );

    /* Virtual Human flat vector kinetic card-to-ring sequence (WeTransfer style) */
    case 'vh-wetransfer':
      return (
        <div className="bs-bg bs-bg--wt-violet">
          <div className="bs-wt-stage">
            <div className="bs-wt-ring bs-wt-ring--violet" />
            <div className="bs-wt-cards">
              <span className="bs-wt-doc bs-wt-doc--a bs-wt-doc--v1">CHAT</span>
              <span className="bs-wt-doc bs-wt-doc--b bs-wt-doc--v2">TALK</span>
              <span className="bs-wt-doc bs-wt-doc--c bs-wt-doc--v3">CARE</span>
            </div>
            <div className="bs-wt-folder bs-wt-folder--violet" />
          </div>
        </div>
      );
  }
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectProduct }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselWidth, setCarouselWidth] = useState(0);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setCarouselWidth(el.clientWidth);
    });
    ro.observe(el);
    setCarouselWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const carousel = carouselRef.current;
    const heading = headingRef.current;
    if (!stage || !carousel || !heading) return;

    const cards = carousel.querySelectorAll<HTMLElement>('.hero-card');
    const count = cards.length;
    const width = carouselWidth || carousel.clientWidth;
    if (count === 0 || width === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gap = 0.05 * width;
    const radius = count <= 1 ? 0 : (width + gap) / (2 * Math.tan(Math.PI / count));

    stage.style.perspective = '1000px';

    const ctx = gsap.context(() => {
      gsap.set(cards, {
        rotateY: (i: number) => (-360 / count) * i,
        transformOrigin: `50% 50% ${radius}px`,
        z: -radius,
        backfaceVisibility: 'hidden',
      });

      if (prefersReducedMotion) {
        gsap.set([heading, stage], { opacity: 1, y: 0, filter: 'none' });
        return;
      }

      const state = { intro: 0, spin: 0 };
      const applyRotation = () => {
        gsap.set(carousel, { rotationY: state.intro + state.spin });
      };

      const tl = gsap.timeline();
      tl.set(stage, { opacity: 0, y: 140, filter: 'blur(4px) grayscale(100%)' }, 0)
        .set(heading, { opacity: 0, y: 48, filter: 'blur(8px)' }, 0)
        .to(heading, {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.05,
          ease: 'power2.out',
        })
        .to(
          stage,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px) grayscale(0%)',
            duration: 1.1,
            ease: 'power2.out',
          },
          '<45%'
        )
        .to(
          state,
          {
            spin: '+=360',
            duration: 60,
            ease: 'none',
            repeat: -1,
            repeatRefresh: true,
            onUpdate: applyRotation,
          },
          '<'
        )
        .to(
          state,
          {
            intro: 27,
            duration: 3,
            ease: 'circ.out',
            onUpdate: applyRotation,
          },
          '<'
        );
    }, stageRef);

    return () => ctx.revert();
  }, [carouselWidth]);

  return (
    <section
      id="top"
      data-nav-theme="light"
      className="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero__heading" ref={headingRef}>
        <h1 id="hero-title">
          The <em>operating system</em>
          <br />
          of the <em>universe</em>
        </h1>
        <p className="hero__tagline">
          Everyday apps built for safety, trust, voice, and human connection.
        </p>
      </div>

      <div className="hero__visual" ref={stageRef}>
        <div className="hero__carousel" ref={carouselRef}>
          {HERO_CREATIVE_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className="hero-card"
              onClick={() => onSelectProduct(card.appId)}
              aria-label={`Explore ${card.appName}`}
            >
              <CreativeBackdrop kind={card.kind} />
              <div className="hero-card__overlay">
                <CenteredLockup
                  appId={card.appId}
                  dark={card.darkLogo}
                  kind={card.kind}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
