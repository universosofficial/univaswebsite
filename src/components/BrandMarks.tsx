import React from 'react';

interface WordmarkProps {
  className?: string;
}

/**
 * Clean geometric UnivasOS wordmark crafted to mirror the typographic poise
 * of the Bending Spoons header and oversized footer logotype.
 */
export const UnivasWordmark: React.FC<WordmarkProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 248 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="UnivasOS"
  >
    {/* Deep forest emblem badge with iconic UnivasOS lime U mark */}
    <rect x="0" y="6" width="32" height="32" rx="9" fill="#071E14" />
    <path
      d="M9 14.5V23.2C9 27.1 12.134 30.2 16 30.2C19.866 30.2 23 27.1 23 23.2V14.5"
      stroke="#C7FF9F"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="16" cy="17.5" r="2.2" fill="#FFFFFF" />
    {/* Wordmark text */}
    <text
      x="44"
      y="32"
      fill="currentColor"
      fontFamily="'Instrument Sans', Arial, sans-serif"
      fontWeight="600"
      fontSize="30"
      letterSpacing="-0.04em"
    >
      Univas
    </text>
    <text
      x="136"
      y="32"
      className="univas-os-accent"
      fill="#058C52"
      fontFamily="'Instrument Serif', Georgia, serif"
      fontStyle="italic"
      fontWeight="400"
      fontSize="33"
      letterSpacing="-0.02em"
    >
      OS
    </text>
  </svg>
);

export const UnivasFooterWordmark: React.FC<WordmarkProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 920 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="UnivasOS"
  >
    <text
      x="0"
      y="156"
      fill="#FFFFFF"
      fontFamily="'Instrument Sans', Arial, sans-serif"
      fontWeight="500"
      fontSize="178"
      letterSpacing="-0.055em"
    >
      Univas
    </text>
    <text
      x="505"
      y="156"
      fill="#FFFFFF"
      fontFamily="'Instrument Serif', Georgia, serif"
      fontStyle="italic"
      fontWeight="400"
      fontSize="192"
      letterSpacing="-0.03em"
    >
      OS
    </text>
    <circle cx="712" cy="142" r="14" fill="#C7FF9F" />
  </svg>
);

export const VirtualHumanLogo: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
    <svg width="36" height="36" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vhCardLogoGrad" x1="2" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8357FF" />
          <stop offset="100%" stopColor="#6035D0" />
        </linearGradient>
      </defs>
      <rect width="28" height="28" rx="8" fill="url(#vhCardLogoGrad)" />
      <circle cx="14" cy="9.5" r="3.25" fill="#FFFFFF" />
      <path
        d="M7 21.5C7 17.634 10.134 14.5 14 14.5C17.866 14.5 21 17.634 21 21.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M20.5 4.5L21.2 6.3L23 7L21.2 7.7L20.5 9.5L19.8 7.7L18 7L19.8 6.3L20.5 4.5Z"
        fill="#FFFFFF"
      />
    </svg>
    <span
      style={{
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: '1.55rem',
        letterSpacing: '-0.04em',
        color: dark ? '#FFFFFF' : '#140E26',
        lineHeight: 1,
      }}
    >
      Virtual Human
    </span>
  </div>
);

export const WWSLogo: React.FC<{ inverted?: boolean }> = ({ inverted = true }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
    <img
      src="/assets/logos/wws-icon.svg"
      alt=""
      width={36}
      height={36}
      style={{
        borderRadius: '9px',
        boxShadow: inverted ? '0 4px 16px rgba(0,0,0,0.22)' : 'none',
      }}
    />
    <span
      style={{
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: '1.45rem',
        letterSpacing: '-0.035em',
        color: inverted ? '#FFFFFF' : '#0F172A',
        lineHeight: 1,
      }}
    >
      World Wide Security
    </span>
  </div>
);
