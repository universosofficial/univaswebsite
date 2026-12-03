import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2, Mail, MapPin, Briefcase } from 'lucide-react';
import { COMPANY_INFO, OPEN_ROLES, ProductItem } from '../data/univasosData';
import './Modals.css';

interface ModalShellProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ onClose, title, children }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
};

export const ProductModal: React.FC<{
  product: ProductItem;
  onClose: () => void;
}> = ({ product, onClose }) => (
  <ModalShell onClose={onClose} title={product.name}>
    <div
      className="modal-hero"
      style={{ background: product.bgColor, color: product.invertColor ? '#FFFFFF' : '#000000' }}
    >
      <span className="modal-pill">{product.subsidiaryLabel}</span>
      <h2>{product.name}</h2>
      <p className="modal-tagline">{product.tagline}</p>
      <div className="modal-platforms">
        {product.platforms.map((p) => (
          <span key={p} className="modal-platform-chip">
            {p}
          </span>
        ))}
      </div>
    </div>

    <div className="modal-body">
      <div className="modal-metrics">
        {product.deepDive.metrics.map((m) => (
          <div key={m.label} className="modal-metric-box">
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>

      <p className="modal-overview">{product.deepDive.overview}</p>

      <h3 className="modal-subhead">How It Helps You</h3>
      <ul className="modal-list">
        {product.deepDive.architecture.map((line) => (
          <li key={line}>
            <CheckCircle2 size={17} className="modal-check" />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      <div className="modal-actions">
        {product.deepDive.liveUrl && (
          <a
            href={product.deepDive.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="modal-btn modal-btn--primary"
          >
            <span>Open {product.name}</span>
            <ArrowUpRight size={16} />
          </a>
        )}
        <a
          href={`mailto:${COMPANY_INFO.partnershipsEmail}?subject=${encodeURIComponent(
            `UnivasOS — ${product.name} Question`
          )}`}
          className="modal-btn modal-btn--secondary"
        >
          <Mail size={16} />
          <span>Talk to Our Team</span>
        </a>
      </div>
    </div>
  </ModalShell>
);

export const CareersModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <ModalShell onClose={onClose} title="Careers at UnivasOS">
    <div className="modal-hero modal-hero--careers">
      <span className="modal-pill">UNIVASOS LTD · {COMPANY_INFO.rcNumber}</span>
      <h2>
        Build the <em>future</em> with us.
      </h2>
      <p className="modal-tagline">
        Small, caring teams building Watchdog, CallMe, World Wide Security, and Virtual Human.
      </p>
    </div>

    <div className="modal-body">
      <div className="roles-list">
        {OPEN_ROLES.map((role) => (
          <div key={role.title} className="role-row">
            <div>
              <strong>{role.title}</strong>
              <div className="role-meta">
                <span>
                  <Briefcase size={13} /> {role.team}
                </span>
                <span>
                  <MapPin size={13} /> {role.location}
                </span>
              </div>
            </div>
            <a
              className="role-apply"
              href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                `Application: ${role.title}`
              )}`}
            >
              Apply <ArrowUpRight size={14} />
            </a>
          </div>
        ))}
      </div>

      <p className="modal-careers-note">
        Don’t see your exact role? Send your portfolio or GitHub directly to{' '}
        <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>.
      </p>
    </div>
  </ModalShell>
);
