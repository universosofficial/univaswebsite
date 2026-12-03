import React from 'react';
import { TechTool } from '../data/univasosData';

/**
 * Bespoke animated geometric/isometric SVG illustrations styled in the exact
 * Bending Spoons proprietary technology art direction (pure black ground,
 * crisp white wireframes, subtle #C7FF9F lime luminescence).
 */
export const TechArt: React.FC<{ id: TechTool['id'] }> = ({ id }) => {
  switch (id) {
    case 'proof-ledger':
      return (
        <svg className="tech-svg tech-svg--ledger" viewBox="0 0 360 220" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="glLedger" cx="50%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#C7FF9F" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C7FF9F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="140" rx="140" ry="64" fill="url(#glLedger)" />
          {/* Bottom isometric ledger block */}
          <g className="tech-float-slow">
            <polygon points="180,108 258,144 180,180 102,144" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.2" fill="#0B0F0B" />
            <polygon points="180,92 258,128 180,164 102,128" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" fill="#090D09" />
            <polygon points="180,74 258,110 180,146 102,110" stroke="#C7FF9F" strokeWidth="1.5" fill="rgba(199,255,159,0.08)" />
            {/* Inner verification seal */}
            <polygon points="180,92 214,108 180,124 146,108" stroke="#C7FF9F" strokeDasharray="3 3" strokeWidth="1.2" />
            <path d="M170 108L177 115L192 100" stroke="#C7FF9F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Floating node connectors */}
          <circle cx="96" cy="92" r="4" fill="#C7FF9F" className="tech-pulse" />
          <circle cx="264" cy="92" r="4" fill="#FFFFFF" className="tech-pulse-delay" />
          <line x1="100" y1="94" x2="146" y2="108" stroke="#FFFFFF" strokeOpacity="0.3" strokeDasharray="4 4" />
          <line x1="260" y1="94" x2="214" y2="108" stroke="#C7FF9F" strokeOpacity="0.45" strokeDasharray="4 4" />
        </svg>
      );

    case 'sherpa-bpe':
      return (
        <svg className="tech-svg tech-svg--sherpa" viewBox="0 0 360 220" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="glSherpa" cx="50%" cy="60%" r="46%">
              <stop offset="0%" stopColor="#C7FF9F" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#C7FF9F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="130" rx="138" ry="62" fill="url(#glSherpa)" />
          {/* Perspective acoustic rings */}
          <ellipse cx="180" cy="138" rx="126" ry="42" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.2" />
          <ellipse cx="180" cy="138" rx="92" ry="30" stroke="#C7FF9F" strokeOpacity="0.4" strokeWidth="1.2" className="tech-pulse" />
          <ellipse cx="180" cy="138" rx="56" ry="18" stroke="#C7FF9F" strokeOpacity="0.75" strokeWidth="1.4" />
          {/* Acoustic bars rising from center */}
          {[
            { x: 132, h: 24, d: '0s' },
            { x: 148, h: 46, d: '0.12s' },
            { x: 164, h: 70, d: '0.24s' },
            { x: 180, h: 88, d: '0.36s' },
            { x: 196, h: 66, d: '0.48s' },
            { x: 212, h: 42, d: '0.6s' },
            { x: 228, h: 22, d: '0.72s' },
          ].map((bar) => (
            <rect
              key={bar.x}
              x={bar.x - 2.5}
              y={138 - bar.h}
              width="5"
              height={bar.h}
              rx="2.5"
              fill={bar.x === 180 || bar.x === 164 || bar.x === 196 ? '#C7FF9F' : '#FFFFFF'}
              fillOpacity={bar.x === 180 ? 0.95 : 0.65}
              className="tech-bar"
              style={{ animationDelay: bar.d, transformOrigin: `${bar.x}px 138px` }}
            />
          ))}
        </svg>
      );

    case 'hmac-bridge':
      return (
        <svg className="tech-svg tech-svg--hmac" viewBox="0 0 360 220" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="hmacLine" x1="80" y1="115" x2="280" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#C7FF9F" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          {/* Left isometric cube (Watchdog) */}
          <g className="tech-float-slow">
            <polygon points="86,78 122,96 86,114 50,96" stroke="#FFFFFF" strokeOpacity="0.7" fill="rgba(255,255,255,0.04)" />
            <polygon points="50,96 86,114 86,154 50,136" stroke="#FFFFFF" strokeOpacity="0.35" fill="rgba(255,255,255,0.02)" />
            <polygon points="122,96 86,114 86,154 122,136" stroke="#C7FF9F" strokeOpacity="0.65" fill="rgba(199,255,159,0.07)" />
          </g>
          {/* Right isometric cube (WWS) */}
          <g className="tech-float-delay">
            <polygon points="274,78 310,96 274,114 238,96" stroke="#C7FF9F" strokeOpacity="0.9" fill="rgba(199,255,159,0.1)" />
            <polygon points="238,96 274,114 274,154 238,136" stroke="#C7FF9F" strokeOpacity="0.55" fill="rgba(199,255,159,0.05)" />
            <polygon points="310,96 274,114 274,154 310,136" stroke="#FFFFFF" strokeOpacity="0.35" fill="rgba(255,255,255,0.02)" />
          </g>
          {/* Center cryptographic gate */}
          <path d="M122 115H238" stroke="url(#hmacLine)" strokeWidth="2" strokeDasharray="6 6" className="tech-dash" />
          <polygon points="180,82 208,115 180,148 152,115" stroke="#C7FF9F" strokeWidth="1.5" fill="#040804" />
          <circle cx="180" cy="115" r="8" fill="#C7FF9F" className="tech-pulse" />
        </svg>
      );

    case 'sanctuary-memory':
      return (
        <svg className="tech-svg tech-svg--sanctuary" viewBox="0 0 360 220" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="sphereGrad" cx="42%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#94A3B8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1E293B" stopOpacity="0.18" />
            </radialGradient>
            <radialGradient id="domeGlow" cx="50%" cy="65%" r="48%">
              <stop offset="0%" stopColor="#C7FF9F" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#C7FF9F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="148" rx="135" ry="54" fill="url(#domeGlow)" />
          {/* Galf-inspired architectural dome */}
          <path d="M72 152 A108 108 0 0 1 288 152" stroke="#C7FF9F" strokeOpacity="0.7" strokeWidth="1.4" />
          <ellipse cx="180" cy="152" rx="108" ry="26" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
          <ellipse cx="180" cy="96" rx="76" ry="18" stroke="#C7FF9F" strokeOpacity="0.3" strokeWidth="1" />
          <ellipse cx="180" cy="70" rx="46" ry="11" stroke="#C7FF9F" strokeOpacity="0.25" strokeWidth="1" />
          {/* Luminous core sphere */}
          <circle cx="180" cy="134" r="42" fill="url(#sphereGrad)" className="tech-float-slow" />
        </svg>
      );

    case 'f5-voice':
      return (
        <svg className="tech-svg tech-svg--voice" viewBox="0 0 360 220" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="waveStroke" x1="36" y1="115" x2="324" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#C7FF9F" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          {/* Layered neural voice ribbons */}
          <path
            d="M36 122 C84 62, 128 176, 180 112 C232 48, 276 168, 324 108"
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            className="tech-wave-1"
          />
          <path
            d="M36 112 C90 166, 134 52, 180 114 C226 176, 270 58, 324 118"
            stroke="url(#waveStroke)"
            strokeWidth="2.2"
            className="tech-wave-2"
          />
          <path
            d="M36 116 C96 92, 140 144, 180 116 C220 88, 264 140, 324 116"
            stroke="#C7FF9F"
            strokeOpacity="0.42"
            strokeWidth="1.2"
            strokeDasharray="4 5"
          />
          <circle cx="180" cy="114" r="6" fill="#C7FF9F" className="tech-pulse" />
        </svg>
      );

    case 'telecom-mesh':
    default:
      return (
        <svg className="tech-svg tech-svg--mesh" viewBox="0 0 360 220" fill="none" aria-hidden="true">
          {/* Hexagonal carrier routing lattice inspired by AI SRE */}
          <polygon points="180,46 254,88 254,158 180,196 106,158 106,88" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.2" />
          <polygon points="180,74 226,100 226,144 180,170 134,144 134,100" stroke="#C7FF9F" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* 4 MNO Carrier Nodes (MTN, Airtel, Glo, T2) */}
          <line x1="180" y1="122" x2="106" y2="88" stroke="#C7FF9F" strokeOpacity="0.5" />
          <line x1="180" y1="122" x2="254" y2="88" stroke="#FFFFFF" strokeOpacity="0.35" />
          <line x1="180" y1="122" x2="106" y2="158" stroke="#FFFFFF" strokeOpacity="0.35" />
          <line x1="180" y1="122" x2="254" y2="158" stroke="#C7FF9F" strokeOpacity="0.5" />
          <circle cx="106" cy="88" r="7" fill="#0B0F0B" stroke="#C7FF9F" strokeWidth="1.8" className="tech-pulse" />
          <circle cx="254" cy="88" r="7" fill="#0B0F0B" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="106" cy="158" r="7" fill="#0B0F0B" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="254" cy="158" r="7" fill="#0B0F0B" stroke="#C7FF9F" strokeWidth="1.8" className="tech-pulse-delay" />
          {/* Central UnivasOS Sender Core */}
          <polygon points="180,98 202,110 180,122 158,110" fill="rgba(199,255,159,0.2)" stroke="#C7FF9F" strokeWidth="1.5" />
          <polygon points="158,110 180,122 180,146 158,134" fill="rgba(255,255,255,0.06)" stroke="#FFFFFF" strokeOpacity="0.4" />
          <polygon points="202,110 180,122 180,146 202,134" fill="rgba(199,255,159,0.12)" stroke="#C7FF9F" strokeOpacity="0.6" />
        </svg>
      );
  }
};
