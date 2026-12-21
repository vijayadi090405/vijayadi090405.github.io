import React, { useEffect, useMemo, useState } from 'react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import {
  ProjectEmblem,
  OrbitalRefreshIcon,
  PortalLaunchIcon,
  ApertureEyeIcon,
  CodeOrbitIcon,
  MiniWindowIcon,
} from './icons/VMarkIcons';

export default function ProjectExplorer({ onOpenCaseStudy }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [reloadKey, setReloadKey] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catMatch = category === 'All' || p.categories.includes(category);
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [category, query]);

  const selected = useMemo(
    () => filtered.find((p) => p.id === selectedId) || filtered[0] || PROJECTS[0],
    [filtered, selectedId]
  );

  useEffect(() => {
    setIframeLoaded(false);
  }, [selected.id, reloadKey]);

  const displayHost = selected.liveUrl
    ? selected.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'local / source only';

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Interactive Explorer</span>
          <h2 className="section-title">Selected Builds &amp; Live Previews</h2>
          <p className="section-subtitle">
            Click any project to operate its hosted deployment right inside the live mini-window beside it, or launch it in a dedicated full-screen tab.
          </p>
        </div>

        <div className="explorer-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or stack..."
              aria-label="Search projects"
            />
          </div>
        </div>

        <div className="explorer-grid">
          <div className="project-list" aria-label="Project list">
            {filtered.length === 0 ? (
              <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No projects match &ldquo;{query}&rdquo;.
              </div>
            ) : (
              filtered.map((proj) => {
                const isActive = proj.id === selected.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    className={`project-card ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedId(proj.id)}
                  >
                    <div className="project-card-top">
                      <div className="project-identity">
                        <div className="project-emblem-wrap">
                          <ProjectEmblem iconKey={proj.iconKey} size={22} color={proj.accent} />
                        </div>
                        <div>
                          <div className="project-card-title">{proj.title}</div>
                          <div className="project-card-context">{proj.context}</div>
                        </div>
                      </div>
                      <span className={`live-badge ${proj.liveUrl ? '' : 'offline'}`}>
                        {proj.liveUrl ? 'Live' : 'Source'}
                      </span>
                    </div>

                    <p className="project-card-summary">{proj.subtitle}</p>

                    <div className="project-card-tags">
                      {proj.tech.slice(0, 4).map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                      {proj.tech.length > 4 && (
                        <span className="chip chip-accent">+{proj.tech.length - 4}</span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          <div className="preview-window glass-panel" aria-label={`Live preview for ${selected.title}`}>
            <div className="preview-chrome">
              <div className="chrome-left">
                <div className="chrome-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="chrome-url-pill" title={selected.liveUrl || selected.githubUrl}>
                  <ProjectEmblem iconKey={selected.iconKey} size={14} color="var(--champagne)" />
                  <span>{displayHost}</span>
                </div>
              </div>

              <div className="chrome-actions">
                {selected.liveUrl && (
                  <>
                    <button
                      type="button"
                      className="chrome-btn"
                      onClick={() => setReloadKey((k) => k + 1)}
                      title="Reload live preview"
                      aria-label="Reload live preview"
                    >
                      <OrbitalRefreshIcon size={15} />
                    </button>
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chrome-btn launch"
                      title="Open full screen in new tab"
                    >
                      <PortalLaunchIcon size={14} />
                      <span>Full View</span>
                    </a>
                  </>
                )}
              </div>
            </div>

            <div className="preview-stage">
              {selected.liveUrl ? (
                <>
                  {!iframeLoaded && (
                    <div className="preview-loading">
                      <div className="spinner-ring" />
                      <div>
                        <strong style={{ fontFamily: 'var(--font-display)', color: 'var(--champagne)' }}>
                          Launching {selected.title}...
                        </strong>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.35rem', maxWidth: '330px' }}>
                          {selected.hostType === 'render'
                            ? 'Hosted on Render free tier — sleeping instances may take ~30–50 seconds to wake up.'
                            : 'Loading live hosted application inside the mini-window.'}
                        </p>
                      </div>
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glass"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                      >
                        <PortalLaunchIcon size={14} />
                        Open directly in new tab
                      </a>
                    </div>
                  )}
                  <iframe
                    key={`${selected.id}-${reloadKey}`}
                    src={selected.liveUrl}
                    title={`${selected.title} live preview`}
                    className="preview-iframe"
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    onLoad={() => setIframeLoaded(true)}
                  />
                </>
              ) : (
                <div className="preview-placeholder">
                  <div className="project-emblem-wrap" style={{ width: 64, height: 64, borderRadius: 20 }}>
                    <ProjectEmblem iconKey={selected.iconKey} size={34} color={selected.accent} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                      {selected.hostType === 'hardware'
                        ? 'Hardware-Hosted Web Interface'
                        : 'Private Infrastructure / Source Repository'}
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '380px', marginTop: '0.45rem' }}>
                      {selected.note}
                    </p>
                  </div>
                  <div className="preview-action-row" style={{ justifyContent: 'center' }}>
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ padding: '0.68rem 1.2rem', fontSize: '0.86rem' }}
                    >
                      <CodeOrbitIcon size={15} />
                      Inspect on GitHub
                    </a>
                    <button
                      type="button"
                      className="btn-glass"
                      style={{ padding: '0.68rem 1.2rem', fontSize: '0.86rem' }}
                      onClick={() => onOpenCaseStudy(selected)}
                    >
                      <ApertureEyeIcon size={15} />
                      Case Study
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="preview-footer">
              <div className="preview-footer-head">
                <div>
                  <h3>{selected.title}</h3>
                  <p>{selected.summary}</p>
                </div>
                <span className="chip chip-accent" style={{ whiteSpace: 'nowrap' }}>{selected.period}</span>
              </div>

              {selected.note && selected.liveUrl && (
                <div className="preview-note">{selected.note}</div>
              )}

              <div className="preview-action-row">
                <button
                  type="button"
                  className="btn-primary"
                  style={{ padding: '0.65rem 1.15rem', fontSize: '0.85rem' }}
                  onClick={() => onOpenCaseStudy(selected)}
                >
                  <ApertureEyeIcon size={15} />
                  Open Case Study
                </button>
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                  style={{ padding: '0.65rem 1.15rem', fontSize: '0.85rem' }}
                >
                  <CodeOrbitIcon size={15} />
                  GitHub Repo
                </a>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass"
                    style={{ padding: '0.65rem 1.15rem', fontSize: '0.85rem' }}
                  >
                    <MiniWindowIcon size={15} />
                    {selected.liveLabel}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
