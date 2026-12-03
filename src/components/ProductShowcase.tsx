import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  Mic,
  PhoneCall,
  Lock,
  Flashlight,
  Globe2,
} from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/univasosData';
import { VirtualHumanLogo, WWSLogo } from './BrandMarks';
import './ProductShowcase.css';

gsap.registerPlugin(ScrollTrigger);

interface ProductShowcaseProps {
  onOpenProduct: (product: ProductItem) => void;
}

const ProductCardLogo: React.FC<{ product: ProductItem }> = ({ product }) => {
  switch (product.id) {
    case 'watchdog':
      return (
        <img
          className="product-card__logo product-card__logo--watchdog"
          src="/assets/logos/watchdog-logo.png"
          alt="Watchdog — part of UnivasOS"
          loading="lazy"
        />
      );
    case 'callme':
      return (
        <img
          className="product-card__logo product-card__logo--callme"
          src="/assets/logos/callme-logo-light.png"
          alt="CallMe logo"
          loading="lazy"
        />
      );
    case 'wws':
      return <WWSLogo inverted />;
    case 'virtual-human':
      return <VirtualHumanLogo />;
    default:
      return null;
  }
};

/**
 * Clean, authentic real-product UI previews rising flush from the bottom of each card—
 * crisp light-mode native surfaces, zero dark glowing AI boxes or sci-fi overlays.
 */
const ProductUiPreview: React.FC<{ product: ProductItem }> = ({ product }) => {
  if (product.id === 'watchdog') {
    return (
      <div className="ui-preview ui-preview--watchdog" aria-hidden="true">
        {/* Floating secondary confirmation note */}
        <div className="ui-float ui-float--wd">
          <span className="ui-float__dot ui-float__dot--green" />
          <div>
            <strong>WhatsApp Alert</strong>
            <span>Both sides signed · Proof locked</span>
          </div>
        </div>

        {/* Main crisp white Watchdog Deal sheet */}
        <div className="ui-sheet">
          <div className="ui-sheet__top">
            <span className="ui-sheet__ref">Deal #WD-8419</span>
            <span className="ui-chip ui-chip--green">
              <Check size={12} strokeWidth={3} /> Verified Seller
            </span>
          </div>

          <div className="ui-wd-person">
            <div className="ui-avatar ui-avatar--blue">KA</div>
            <div className="ui-wd-person__info">
              <strong>
                Kolawole Adeyemi <ShieldCheck size={14} className="ui-tick-blue" />
              </strong>
              <span>Face &amp; Government ID checked in 48s</span>
            </div>
          </div>

          <div className="ui-wd-summary">
            <div>
              <small>Direct Bank Transfer</small>
              <strong>₦450,000</strong>
            </div>
            <div className="ui-wd-fee">
              <small>Holding Fee</small>
              <strong>₦0 (Free)</strong>
            </div>
          </div>

          <div className="ui-btn-bar ui-btn-bar--blue">
            <Lock size={14} /> Agreement &amp; Receipt Locked
          </div>
        </div>
      </div>
    );
  }

  if (product.id === 'callme') {
    return (
      <div className="ui-preview ui-preview--callme" aria-hidden="true">
        {/* Floating crisp settings note */}
        <div className="ui-float ui-float--cm">
          <Flashlight size={15} className="ui-cm-torch" />
          <div>
            <strong>Silent Mode Active</strong>
            <span>Rings loud + flashes light</span>
          </div>
        </div>

        {/* Main crisp white CallMe mobile card */}
        <div className="ui-sheet ui-sheet--phone">
          <div className="ui-sheet__top">
            <span className="ui-sheet__ref">CallMe · Offline</span>
            <span className="ui-chip ui-chip--green">0% Data</span>
          </div>

          <div className="ui-cm-center">
            <div className="ui-cm-ring ui-cm-ring--outer">
              <div className="ui-cm-ring ui-cm-ring--inner">
                <div className="ui-cm-orb">
                  <Mic size={22} />
                </div>
              </div>
            </div>
            <strong>Say “Call me”</strong>
            <span>Listening quietly on your phone</span>
          </div>

          <div className="ui-cm-pills">
            <span>Any language</span>
            <span>Say “Stop” to silence</span>
          </div>
        </div>
      </div>
    );
  }

  if (product.id === 'wws') {
    return (
      <div className="ui-preview ui-preview--wws" aria-hidden="true">
        {/* Floating crisp truth-in-advertising badge */}
        <div className="ui-float ui-float--wws">
          <Globe2 size={15} className="ui-wws-globe" />
          <div>
            <strong>4 Honest Tiers</strong>
            <span>Listed vs. officially partnered</span>
          </div>
        </div>

        {/* Main crisp white Case Referral sheet */}
        <div className="ui-sheet">
          <div className="ui-sheet__top">
            <span className="ui-sheet__ref">Case #WWS-2041</span>
            <span className="ui-chip ui-chip--blue">Officer Confirmed</span>
          </div>

          <div className="ui-wws-steps">
            <div className="ui-wws-row">
              <span className="ui-wws-check">
                <Check size={11} strokeWidth={3} />
              </span>
              <div>
                <strong>Watchdog report verified</strong>
                <span>Proof folder received · 10:14 AM</span>
              </div>
            </div>

            <div className="ui-wws-row">
              <span className="ui-wws-check">
                <Check size={11} strokeWidth={3} />
              </span>
              <div>
                <strong>Reviewed by WWS desk</strong>
                <span>Sent to partner office · 10:28 AM</span>
              </div>
            </div>

            <div className="ui-wws-row ui-wws-row--last">
              <span className="ui-wws-check ui-wws-check--green">
                <Check size={11} strokeWidth={3} />
              </span>
              <div>
                <strong>Officer logged receipt</strong>
                <span>Badge #4092 · Case file opened</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ui-preview ui-preview--vh" aria-hidden="true">
      {/* Floating live voice call pill */}
      <div className="ui-float ui-float--vh">
        <span className="ui-vh-call-badge">
          <PhoneCall size={13} />
        </span>
        <div>
          <strong>Voice Call · 04:12</strong>
          <span>Natural voice · Private</span>
        </div>
      </div>

      {/* Main crisp white Virtual Human chat card */}
      <div className="ui-sheet">
        <div className="ui-vh-header">
          <img
            src="/assets/generated/virtual-human-card.jpg"
            alt=""
            className="ui-vh-avatar"
          />
          <div>
            <strong>Elena</strong>
            <span>Your private AI friend · Locked</span>
          </div>
          <span className="ui-chip ui-chip--purple">Remembers</span>
        </div>

        <div className="ui-vh-chat">
          <div className="ui-bubble ui-bubble--them">
            How did your big meeting go this morning? You prepared all week for it.
          </div>
          <div className="ui-bubble ui-bubble--me">
            It went really well! Thanks for checking in on me.
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({ onOpenProduct }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll<HTMLElement>('.product-card');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0.15, y: 42, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            delay: (index % 2) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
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
      id="products"
      ref={sectionRef}
      data-nav-theme="light"
      className="products"
      aria-labelledby="products-title"
    >
      <div className="products__inner">
        <h2 className="products__title" id="products-title">
          Our Apps
        </h2>
        <div className="products__grid">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              id={`product-${product.id}`}
              className={`product-card ${product.invertColor ? 'product-card--inverted' : ''}`}
              style={{ '--card-color': product.bgColor } as React.CSSProperties}
              aria-labelledby={`product-heading-${product.id}`}
            >
              <div className="product-card__details">
                <div className="product-card__header">
                  <ProductCardLogo product={product} />
                  <button
                    type="button"
                    className="product-card__updates product-card__updates--desktop"
                    onClick={() => onOpenProduct(product)}
                  >
                    <span>{product.ctaLabel}</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>

                <h3 className="visually-hidden" id={`product-heading-${product.id}`}>
                  {product.name}
                </h3>

                <p className="product-card__acquired">{product.launched}</p>

                <ul className="product-card__highlights">
                  {product.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="product-card__updates product-card__updates--mobile"
                  onClick={() => onOpenProduct(product)}
                >
                  <span>{product.mobileCtaLabel}</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="product-card__lower">
                <ProductUiPreview product={product} />
              </div>
            </article>
          ))}
        </div>

        <div className="products__more-wrap">
          <span className="products__more-line products__more-line--left" aria-hidden="true" />
          <p className="products__more">More apps coming soon</p>
          <span className="products__more-line products__more-line--right" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
