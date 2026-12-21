import React from 'react';

/**
 * Custom V-Mark SVG Icon System
 * Bespoke geometric line-work crafted for the Dark Plum + Champagne palette.
 */
export function VMarkLogo({ size = 28, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vmark-gold" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--champagne-bright)" />
          <stop offset="60%" stopColor="var(--champagne)" />
          <stop offset="100%" stopColor="var(--champagne-deep)" />
        </linearGradient>
      </defs>
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="18"
        fill="var(--surface-glass-strong)"
        stroke="url(#vmark-gold)"
        strokeWidth="1.6"
        strokeOpacity="0.55"
      />
      <circle
        cx="32"
        cy="32"
        r="21"
        stroke="url(#vmark-gold)"
        strokeWidth="0.9"
        strokeDasharray="3 4"
        strokeOpacity="0.45"
      />
      <path
        d="M19 21.5L32 44.5L45 21.5"
        stroke="url(#vmark-gold)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 21.5L32 32.8L38.5 21.5"
        stroke="var(--rose-muted)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="15.5" r="2.2" fill="var(--champagne)" />
    </svg>
  );
}

/* Custom distinct Fullscreen / Portal-Out Icon (replaces standard box-arrow) */
export function PortalLaunchIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="11" cy="13" r="7" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.5" strokeOpacity="0.7" />
      <path d="M9.5 14.5L18.5 5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M13 5.5H18.5V11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="15" r="1.5" fill="currentColor" />
    </svg>
  );
}

/* Custom Orbital Refresh Icon */
export function OrbitalRefreshIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4.8 11.2A7.3 7.3 0 0 1 17.5 6.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19.2 12.8A7.3 7.3 0 0 1 6.5 17.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M15.6 7.4H18.3V4.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.4 16.6H5.7V19.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.7" fill="currentColor" />
    </svg>
  );
}

/* Custom Case-Study Aperture Icon */
export function ApertureEyeIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 12C5.6 7.6 8.6 5.6 12 5.6C15.4 5.6 18.4 7.6 21 12C18.4 16.4 15.4 18.4 12 18.4C8.6 18.4 5.6 16.4 3 12Z" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="12,8.5 15,12 12,15.5 9,12" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

/* Custom Code Orbit Icon */
export function CodeOrbitIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M8.2 8.2L4.2 12L8.2 15.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.8 8.2L19.8 12L15.8 15.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.2 6L10.8 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.8" />
    </svg>
  );
}

/* Custom Sun/Moon Celestial Toggle Icons */
export function SolarCrownIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 2.8V5.2M12 18.8V21.2M2.8 12H5.2M18.8 12H21.2M5.5 5.5L7.2 7.2M16.8 16.8L18.5 18.5M18.5 5.5L16.8 7.2M7.2 16.8L5.5 18.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CrescentHaloIcon({ size = 17 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18.6 14.9A7.3 7.3 0 0 1 9.1 5.4A7.6 7.6 0 1 0 18.6 14.9Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="16.5" cy="7.2" r="1.2" fill="currentColor" />
    </svg>
  );
}

/* Custom Live Window Stage Icon */
export function MiniWindowIcon({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 9.2H21" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="6.5" cy="6.85" r="0.9" fill="currentColor" />
      <circle cx="9.2" cy="6.85" r="0.9" fill="currentColor" fillOpacity="0.6" />
      <path d="M9.5 14.2L11.5 12.2L13.2 13.8L15.8 11.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Custom Close Diamond X */
export function CloseDiamondIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.5 7.5L16.5 16.5M16.5 7.5L7.5 16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/* Custom Arrow Forward */
export function SparkArrowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 12H19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.5 6.5L19.5 12L13.5 17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Custom Mail Icon */
export function SealedMailIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.2 7L12 13L19.8 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Custom Copy Icon */
export function CopyPrismIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="8.5" y="8.5" width="11" height="11" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M15.5 8.5V7A2.5 2.5 0 0 0 13 4.5H7A2.5 2.5 0 0 0 4.5 7V13A2.5 2.5 0 0 0 7 15.5H8.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* Bespoke Project Favicon Marks */
export function ProjectEmblem({ iconKey, size = 22, color = 'var(--champagne)' }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true };
  switch (iconKey) {
    case 'nautilus':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8.5" stroke={color} strokeWidth="1.4" strokeOpacity="0.6" />
          <path d="M5.5 12C8 8.5 14 7.5 18.5 12C14 16.5 8 15.5 5.5 12Z" stroke={color} strokeWidth="1.5" />
          <circle cx="14" cy="12" r="1.7" fill={color} />
        </svg>
      );
    case 'smartattend':
      return (
        <svg {...props}>
          <path d="M5 8V6.2A1.8 1.8 0 0 1 6.8 4.4H8.6M15.4 4.4H17.2A1.8 1.8 0 0 1 19 6.2V8M19 16V17.8A1.8 1.8 0 0 1 17.2 19.6H15.4M8.6 19.6H6.8A1.8 1.8 0 0 1 5 17.8V16" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="11" r="2.6" stroke={color} strokeWidth="1.5" />
          <path d="M8.5 16.2C9.4 14.5 10.6 13.8 12 13.8C13.4 13.8 14.6 14.5 15.5 16.2" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'dealit':
      return (
        <svg {...props}>
          <path d="M4.5 12.2L11.6 5.1H18.4V11.9L11.3 19L4.5 12.2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="15" cy="8.6" r="1.4" fill={color} />
          <path d="M8.6 12.8L11.4 15.6" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'auction':
      return (
        <svg {...props}>
          <path d="M10 6.5L17.5 14" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="7" y="9" width="6.5" height="3.2" rx="1.2" transform="rotate(-45 7 9)" stroke={color} strokeWidth="1.5" />
          <path d="M4.5 19H14.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="17.5" cy="6.5" r="1.6" fill={color} />
        </svg>
      );
    case 'passgen':
      return (
        <svg {...props}>
          <rect x="5.5" y="10.5" width="13" height="9" rx="2.5" stroke={color} strokeWidth="1.5" />
          <path d="M8.5 10.5V8A3.5 3.5 0 0 1 15.5 8V10.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="14.6" r="1.4" fill={color} />
          <path d="M12 16V17.4" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'telecom':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2" fill={color} />
          <circle cx="6" cy="7.5" r="1.6" stroke={color} strokeWidth="1.4" />
          <circle cx="18" cy="7.5" r="1.6" stroke={color} strokeWidth="1.4" />
          <circle cx="12" cy="19" r="1.6" stroke={color} strokeWidth="1.4" />
          <path d="M7.4 8.5L10.5 10.8M16.6 8.5L13.5 10.8M12 14V17.4" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'manugrip':
    default:
      return (
        <svg {...props}>
          <path d="M12 4.5C7.8 4.5 4.5 7.8 4.5 12C4.5 16.2 7.8 19.5 12 19.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 8C9.8 8 8 9.8 8 12C8 14.2 9.8 16 12 16" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="15" cy="12" r="3" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.2" />
        </svg>
      );
  }
}

/* Custom Radial V-Dial Segment Icons */
export function DialIcon({ id, size = 18 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true };
  switch (id) {
    case 'projects':
      return (
        <svg {...p}>
          <polygon points="12,3.5 20,8 20,16 12,20.5 4,16 4,8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'experience':
      return (
        <svg {...p}>
          <path d="M12 4V20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="6.5" r="2.1" fill="currentColor" />
          <circle cx="12" cy="12" r="2.1" stroke="currentColor" strokeWidth="1.5" fill="var(--bg-void)" />
          <circle cx="12" cy="17.5" r="2.1" fill="currentColor" />
        </svg>
      );
    case 'about':
      return (
        <svg {...p}>
          <circle cx="12" cy="8.5" r="3.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5.5 19.2C6.8 15.6 9.1 14 12 14C14.9 14 17.2 15.6 18.5 19.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'skills':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2.5" />
          <polygon points="12,7 16,12 12,17 8,12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'creative':
      return (
        <svg {...p}>
          <path d="M12 3.8L14 9.2L19.5 10L15.4 13.7L16.5 19.2L12 16.3L7.5 19.2L8.6 13.7L4.5 10L10 9.2L12 3.8Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'contact':
    default:
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 12L15.5 8.5L13 15.5L11.5 12.5L8.5 12Z" fill="currentColor" />
        </svg>
      );
  }
}
