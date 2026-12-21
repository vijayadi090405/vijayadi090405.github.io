import React, { useState } from 'react';
import {
  VMarkLogo,
  SolarCrownIcon,
  CrescentHaloIcon,
  CloseDiamondIcon,
} from './icons/VMarkIcons';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'creative', label: 'Creative' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, onNavigate }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(id, e);
  };

  return (
    <>
      <header className="navbar" role="banner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <VMarkLogo size={32} />
          <span>
            Vijay Aditya
            <small>Portfolio</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? <SolarCrownIcon size={17} /> : <CrescentHaloIcon size={17} />}
          </button>

          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? (
              <CloseDiamondIcon size={16} />
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4.5 7.5H19.5M4.5 12H15.5M4.5 16.5H19.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {drawerOpen && (
        <div className="mobile-drawer glass-panel" role="dialog" aria-label="Mobile menu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
