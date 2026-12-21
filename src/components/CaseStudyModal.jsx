import React, { useEffect } from 'react';
import {
  ProjectEmblem,
  CloseDiamondIcon,
  PortalLaunchIcon,
  CodeOrbitIcon,
} from './icons/VMarkIcons';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card glass-panel">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div className="project-emblem-wrap" style={{ width: 48, height: 48, borderRadius: 14 }}>
              <ProjectEmblem iconKey={project.iconKey} size={26} color={project.accent} />
            </div>
            <div>
              <span className="eyebrow" style={{ fontSize: '0.68rem' }}>{project.context}</span>
              <h3 id="case-study-title">{project.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{project.subtitle}</p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close case study">
            <CloseDiamondIcon size={16} />
          </button>
        </div>

        <p style={{ color: 'var(--text-primary)', fontSize: '0.98rem' }}>{project.summary}</p>

        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem', color: 'var(--champagne)', marginBottom: '0.65rem' }}>
            Key Engineering Highlights
          </h4>
          <ul className="bullet-list">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem', color: 'var(--champagne)', marginBottom: '0.65rem' }}>
            Tech Stack
          </h4>
          <div className="skill-tags">
            {project.tech.map((t) => (
              <span key={t} className="chip chip-accent">{t}</span>
            ))}
          </div>
        </div>

        {project.note && <div className="preview-note">{project.note}</div>}

        <div className="preview-action-row" style={{ marginTop: '0.25rem' }}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <PortalLaunchIcon size={16} />
              Launch Live App
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass"
          >
            <CodeOrbitIcon size={16} />
            View Source on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
