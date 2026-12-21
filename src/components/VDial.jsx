import React, { useState } from 'react';
import { DialIcon, VMarkLogo } from './icons/VMarkIcons';

const DIAL_SEGMENTS = [
  { id: 'projects', label: 'Work', desc: 'Live mini-window explorer & case studies', angle: -90 },
  { id: 'experience', label: 'Exp', desc: 'NSTL–DRDO, Reliance Jio & CR Rao AIMSCS', angle: -30 },
  { id: 'skills', label: 'Stack', desc: 'Languages, AI/ML, Full-Stack & IoT', angle: 30 },
  { id: 'creative', label: 'Lab', desc: 'Mridangam, music, design & leadership', angle: 90 },
  { id: 'about', label: 'About', desc: 'Story, VIT-AP & academic background', angle: 150 },
  { id: 'contact', label: 'Ping', desc: 'Email, LinkedIn & GitHub links', angle: 210 },
];

export default function VDial({ onSelectSection }) {
  const [open, setOpen] = useState(false);
  const [coreHover, setCoreHover] = useState(false);
  const [activeSegment, setActiveSegment] = useState(null);

  const radius = 148;

  return (
    <div className="vdial-stage">
      <div className={`vdial-arena ${open ? 'open' : ''}`}>
        <div className="vdial-ring ring-outer" />
        <div className="vdial-ring ring-mid" />
        <div className="vdial-ring ring-inner" />

        {DIAL_SEGMENTS.map((seg) => {
          const rad = (seg.angle * Math.PI) / 180;
          const tx = Math.cos(rad) * radius;
          const ty = Math.sin(rad) * radius;

          return (
            <button
              key={seg.id}
              type="button"
              className="vdial-node"
              style={{
                '--tx': `${tx.toFixed(1)}px`,
                '--ty': `${ty.toFixed(1)}px`,
              }}
              onMouseEnter={() => setActiveSegment(seg)}
              onMouseLeave={() => setActiveSegment(null)}
              onFocus={() => setActiveSegment(seg)}
              onBlur={() => setActiveSegment(null)}
              onClick={(e) => {
                setOpen(false);
                setActiveSegment(null);
                onSelectSection(seg.id, e);
              }}
              aria-label={`Jump to ${seg.label}: ${seg.desc}`}
            >
              <DialIcon id={seg.id} size={18} />
              <span>{seg.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          className={`vdial-core ${open ? 'open' : ''}`}
          onClick={() => setOpen((prev) => !prev)}
          onMouseEnter={() => setCoreHover(true)}
          onMouseLeave={() => setCoreHover(false)}
          aria-expanded={open}
          aria-label={open ? 'Close V-Dial radial menu' : 'Open V-Dial radial menu'}
        >
          <VMarkLogo size={46} />
          <span className="vdial-core-label">
            {open ? 'Tap to Close' : coreHover ? 'Click to Explore' : 'V-Dial'}
          </span>
        </button>
      </div>

      <div className="vdial-caption glass-panel" aria-live="polite">
        {activeSegment ? (
          <>
            <strong>{activeSegment.label}</strong>
            {activeSegment.desc}
          </>
        ) : open ? (
          <>
            <strong>Select a portal</strong>
            Choose any orbital node for an iris transition
          </>
        ) : (
          <>
            <strong>Interactive V-Dial</strong>
            Hover &amp; click the core to expand radial navigation
          </>
        )}
      </div>
    </div>
  );
}
