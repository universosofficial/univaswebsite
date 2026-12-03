import React, { useEffect, useState } from 'react';
import { UnivasWordmark } from './BrandMarks';
import './Navbar.css';

interface NavbarProps {
  onOpenCareers: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCareers }) => {
  const [navTheme, setNavTheme] = useState<'dark' | 'light'>('light');

  useEffect(() => {
    const updateTheme = () => {
      if (window.scrollY < 40) {
        setNavTheme('light');
        return;
      }
      const probeY = 44;
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let active: 'dark' | 'light' = 'light';
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const theme = sec.getAttribute('data-nav-theme');
          if (theme === 'light' || theme === 'dark') {
            active = theme;
          }
        }
      });
      setNavTheme(active);
    };

    updateTheme();
    window.addEventListener('scroll', updateTheme, { passive: true });
    window.addEventListener('resize', updateTheme, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTheme);
      window.removeEventListener('resize', updateTheme);
    };
  }, []);

  return (
    <header className={`site-header site-header--${navTheme}`}>
      <div className="site-header__inner">
        <a className="site-header__brand" href="#top" aria-label="UnivasOS home">
          <UnivasWordmark className="site-header__wordmark" />
        </a>

        <nav className="site-header__nav" aria-label="Primary navigation">
          <a className="site-header__link" href="#products">
            Our Apps
          </a>
          <a className="site-header__link" href="#technologies">
            How It Works
          </a>
        </nav>

        <button
          type="button"
          className="site-header__careers"
          onClick={onOpenCareers}
        >
          See jobs
        </button>
      </div>
    </header>
  );
};
