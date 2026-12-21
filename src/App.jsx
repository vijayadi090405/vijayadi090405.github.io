import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import VDial from './components/VDial';
import ProjectExplorer from './components/ProjectExplorer';
import CaseStudyModal from './components/CaseStudyModal';
import {
  SparkArrowIcon,
  PortalLaunchIcon,
  CodeOrbitIcon,
  SealedMailIcon,
  CopyPrismIcon,
  VMarkLogo,
} from './components/icons/VMarkIcons';
import { PROFILE } from './data/profile';
import { EXPERIENCE } from './data/experience';
import { SKILL_GROUPS, SPOKEN_LANGUAGES, SOFT_SKILLS } from './data/skills';
import { CREATIVE_PILLARS, LEADERSHIP } from './data/creative';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('va-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [caseStudy, setCaseStudy] = useState(null);
  const [copied, setCopied] = useState(false);
  const [iris, setIris] = useState({ active: false, x: '50%', y: '50%' });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('va-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const handleMove = (e) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  const navigateWithIris = (sectionId, event) => {
    const x = event?.clientX ? `${event.clientX}px` : '50%';
    const y = event?.clientY ? `${event.clientY}px` : '50%';
    setIris({ active: true, x, y });
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    setTimeout(() => {
      setIris((prev) => ({ ...prev, active: false }));
    }, 720);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div id="top" className="app-shell">
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
      </div>
      <div className="cursor-spotlight" aria-hidden="true" />
      <div
        className={`iris-overlay ${iris.active ? 'active' : ''}`}
        style={{ '--ox': iris.x, '--oy': iris.y }}
        aria-hidden="true"
      />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onNavigate={navigateWithIris}
      />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="availability-pill">
                <span className="pulse-dot" />
                {PROFILE.availability}
              </div>

              <h1 className="hero-title">
                {PROFILE.fullName.split(' ').slice(0, 2).join(' ')}
                <br />
                <span className="gradient-text">{PROFILE.headline}</span>
              </h1>

              <p className="hero-subtitle">{PROFILE.subheadline}</p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={(e) => navigateWithIris('projects', e)}
                >
                  Explore Live Work
                  <SparkArrowIcon size={16} />
                </button>
                <a href={`mailto:${PROFILE.email}`} className="btn-glass">
                  <SealedMailIcon size={16} />
                  Get in Touch
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <CodeOrbitIcon size={16} />
                  GitHub
                </a>
              </div>

              <div className="hero-stats">
                {PROFILE.stats.map((s) => (
                  <div key={s.label} className="stat-card">
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                    <div className="stat-detail">{s.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <VDial onSelectSection={navigateWithIris} />
          </div>
        </section>

        {/* Projects + Live Mini-Window Explorer */}
        <ProjectExplorer onOpenCaseStudy={setCaseStudy} />

        {/* Experience Timeline */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Track Record</span>
              <h2 className="section-title">Internships &amp; Research</h2>
              <p className="section-subtitle">
                Defence simulation, telecom geospatial systems, and academic NLP security research.
              </p>
            </div>

            <div className="timeline">
              {EXPERIENCE.map((exp) => (
                <article key={exp.id} className="timeline-item glass-panel">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-head">
                    <div>
                      <h3 className="timeline-org">{exp.org}</h3>
                      <div className="timeline-role">{exp.role}</div>
                      {exp.mentor && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                          {exp.mentor}
                        </div>
                      )}
                    </div>
                    <div className="timeline-meta">
                      <div>{exp.period}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', marginBottom: '0.85rem', fontSize: '0.94rem' }}>
                    {exp.summary}
                  </p>

                  <ul className="bullet-list" style={{ marginBottom: '1rem' }}>
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <div className="skill-tags">
                    {exp.tech.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About & Education */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Identity</span>
              <h2 className="section-title">About &amp; Education</h2>
            </div>

            <div className="about-grid">
              <div className="about-card glass-panel">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--champagne)' }}>
                  Engineering with taste
                </h3>
                {PROFILE.bio.map((paragraph, idx) => (
                  <p key={idx} style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                    {paragraph}
                  </p>
                ))}
                <div className="skill-tags" style={{ marginTop: '0.4rem' }}>
                  <span className="chip chip-accent">{PROFILE.location}</span>
                  <span className="chip">Full-Stack</span>
                  <span className="chip">Applied AI</span>
                  <span className="chip">IoT Systems</span>
                </div>
              </div>

              <div className="edu-card glass-panel">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--champagne)' }}>
                  Education
                </h3>
                {PROFILE.education.map((edu) => (
                  <div key={edu.institution} className="edu-item">
                    <div className="edu-top">
                      <h4>{edu.institution}</h4>
                      <span className="edu-score">{edu.score}</span>
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{edu.degree}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {edu.period} · {edu.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Languages */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Capabilities</span>
              <h2 className="section-title">Technical Arsenal</h2>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="skill-card glass-panel">
                  <h3>{group.category}</h3>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item} className="chip">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="lang-row glass-panel">
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: 'var(--champagne)', marginBottom: '0.75rem' }}>
                  Spoken Languages
                </h3>
                <div className="lang-list">
                  {SPOKEN_LANGUAGES.map((l) => (
                    <div key={l.name} className="lang-item">
                      <span>{l.name}</span>
                      <div className="lang-dots" aria-label={`${l.level} out of 5`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <i key={n} className={n <= l.level ? 'filled' : ''} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', color: 'var(--champagne)', marginBottom: '0.75rem' }}>
                  Core Strengths
                </h3>
                <div className="skill-tags">
                  {SOFT_SKILLS.map((s) => (
                    <span key={s} className="chip chip-accent">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Creative Lab & Leadership */}
        <section id="creative" className="section">
          <div className="container">
            <div className="section-header">
              <span className="eyebrow">Beyond Code</span>
              <h2 className="section-title">Creative Lab &amp; Leadership</h2>
              <p className="section-subtitle">
                Classical percussion, visual craft, and leading university cultural communities.
              </p>
            </div>

            <div className="creative-grid">
              {CREATIVE_PILLARS.map((item) => (
                <article key={item.id} className="creative-card glass-panel">
                  <span className="chip chip-accent" style={{ alignSelf: 'flex-start' }}>{item.badge}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div className="leadership-grid">
              {LEADERSHIP.map((lead) => (
                <div key={lead.org} className="leader-card glass-panel">
                  <div className="leader-head">
                    <h4>{lead.org}</h4>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--champagne)' }}>
                      {lead.period}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{lead.sub}</div>
                  <div className="leader-roles">
                    {lead.roles.map((r) => (
                      <div key={r}>— {r}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <div className="contact-card glass-panel">
              <div>
                <span className="eyebrow">Get in Touch</span>
                <h2 className="section-title" style={{ marginTop: '0.5rem', marginBottom: '0.75rem' }}>
                  Let&apos;s build something memorable.
                </h2>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '480px', marginBottom: '1.4rem' }}>
                  Available for software engineering internships, applied AI research collaborations, and select freelance builds.
                </p>
                <div className="hero-cta-row">
                  <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                    <SealedMailIcon size={16} />
                    Email Me
                  </a>
                  <button type="button" className="btn-glass" onClick={copyEmail}>
                    <CopyPrismIcon size={15} />
                    {copied ? 'Email Copied!' : 'Copy Address'}
                  </button>
                </div>
              </div>

              <div className="contact-links">
                <a href={`mailto:${PROFILE.email}`} className="contact-row">
                  <span>{PROFILE.email}</span>
                  <PortalLaunchIcon size={15} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="contact-row">
                  <span>linkedin.com/in/vijayadi090405</span>
                  <PortalLaunchIcon size={15} />
                </a>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="contact-row">
                  <span>github.com/vijayadi090405</span>
                  <PortalLaunchIcon size={15} />
                </a>
                <a href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`} className="contact-row">
                  <span>{PROFILE.phone}</span>
                  <PortalLaunchIcon size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <VMarkLogo size={24} />
            <span>Designed &amp; engineered by {PROFILE.fullName}</span>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
            Dark Plum × Champagne · 2026
          </span>
        </div>
      </footer>

      <CaseStudyModal project={caseStudy} onClose={() => setCaseStudy(null)} />
    </div>
  );
}
