import React from 'react';
import { COMPANY_INFO, PRODUCTS, ProductItem } from '../data/univasosData';
import { UnivasFooterWordmark } from './BrandMarks';
import './SiteFooter.css';

interface SiteFooterProps {
  onSelectProduct: (product: ProductItem) => void;
  onOpenCareers: () => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  onSelectProduct,
  onOpenCareers,
}) => {
  return (
    <footer data-nav-theme="dark" className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__columns">
          <section className="site-footer__group site-footer__group--company">
            <p className="site-footer__label">Company</p>
            <a className="site-footer__link" href="#top">
              About UnivasOS
            </a>
            <a className="site-footer__link" href="#products">
              Our Apps
            </a>
            <a className="site-footer__link" href="#technologies">
              How It Works
            </a>
            <button
              type="button"
              className="site-footer__link site-footer__link-btn"
              onClick={onOpenCareers}
            >
              Open Jobs
            </button>
          </section>

          <section className="site-footer__group site-footer__group--apps">
            <p className="site-footer__label">Our Apps</p>
            {PRODUCTS.map((product) => (
              <button
                key={product.id}
                type="button"
                className="site-footer__link site-footer__link-btn"
                onClick={() => onSelectProduct(product)}
              >
                {product.name}
              </button>
            ))}
          </section>

          <section className="site-footer__group site-footer__group--contacts">
            <p className="site-footer__label">Work with us</p>
            <a
              className="site-footer__link site-footer__partnership"
              href={`mailto:${COMPANY_INFO.partnershipsEmail}`}
            >
              {COMPANY_INFO.partnershipsEmail}
            </a>

            <p className="site-footer__label">Contact &amp; press</p>
            <a
              className="site-footer__link"
              href={`mailto:${COMPANY_INFO.email}`}
            >
              {COMPANY_INFO.email}
            </a>
            <a
              className="site-footer__link"
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
            >
              {COMPANY_INFO.phone}
            </a>
          </section>

          <section className="site-footer__group site-footer__group--legal">
            <p className="site-footer__legal-copy">
              © {new Date().getFullYear()} {COMPANY_INFO.legalName} | Registered in Nigeria ({COMPANY_INFO.rcNumber}) | Founded by {COMPANY_INFO.founder} | Official SMS Name: {COMPANY_INFO.senderId} | Parent company of Watchdog, CallMe, World Wide Security, and Virtual Human.
            </p>
            <div className="site-footer__policies">
              <a className="site-footer__link" href="#products">
                Privacy promise
              </a>
              <a
                className="site-footer__link"
                href={`mailto:${COMPANY_INFO.email}?subject=Safety%20Question`}
              >
                Safety &amp; trust
              </a>
            </div>
            <p className="site-footer__label site-footer__headquarters">Head Office</p>
            <p className="site-footer__address">{COMPANY_INFO.headquarters}</p>
          </section>
        </div>

        <div className="site-footer__brand">
          <div className="site-footer__wordmark-wrap">
            <UnivasFooterWordmark className="site-footer__wordmark" />
          </div>
          <p>
            The operating system of the <em>universe.</em>
          </p>
        </div>
      </div>
    </footer>
  );
};
