import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DATA } from '../data';
import { GithubIcon, ExternalIcon, ArrowIcon, CopyIcon } from '../icons';
import { Gallery, SpotlightCard, DotField, useToast } from '../widgets';

/* ═══════════════════════════════════════════════════════════
   Terminal card — "clone it" with typed lines + copy
═══════════════════════════════════════════════════════════ */
function TerminalCard({ github }) {
  const toast = useToast();
  const repo = github.replace(/\/$/, '').split('/').pop();
  const lines = [`git clone ${github}.git`, `cd ${repo}`];
  const full = lines.join(' && ');
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const total = full.length;
    if (typed >= total) return undefined;
    const t = setTimeout(() => setTyped((n) => n + 1), 18);
    return () => clearTimeout(t);
  }, [typed, full]);

  // Split the typed count across the two lines
  let remaining = typed;
  const shown = lines.map((l) => {
    const part = l.slice(0, Math.max(0, remaining));
    remaining -= l.length + 4; // account for " && "
    return part;
  });

  return (
    <div className="terminal reveal">
      <div className="terminal-bar">
        <span /><span /><span />
        <div className="terminal-title">~/projects — zsh</div>
        <button
          className="terminal-copy"
          onClick={() => navigator.clipboard?.writeText(full).then(() => toast('Command copied'))}
          aria-label="Copy command"
          title="Copy"
        >
          <CopyIcon />
        </button>
      </div>
      <div className="terminal-body">
        {shown.map((l, i) => (
          <div className="terminal-line" key={i}>
            <span className="terminal-prompt">$</span> {l}
            {i === shown.findLastIndex((x) => x.length > 0) && <span className="typewriter-caret" />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECT CASE-STUDY PAGE  (/projects/:slug)
═══════════════════════════════════════════════════════════ */
export default function ProjectPage() {
  const { slug } = useParams();
  const index = DATA.projects.findIndex((p) => p.slug === slug);
  const project = DATA.projects[index];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = project ? `${project.title} | Atharva Marathe` : 'Not found | Atharva Marathe';
    return () => {
      document.title = 'Atharva Marathe | Portfolio';
    };
  }, [project]);

  if (!project) {
    return (
      <section className="cs-hero">
        <div className="container">
          <Link to="/" className="back-link">← Back home</Link>
          <h1 className="cs-title">Project not found</h1>
          <p className="cs-lead">That project doesn&rsquo;t exist (yet).</p>
        </div>
      </section>
    );
  }

  const num = String(index + 1).padStart(2, '0');
  const total = String(DATA.projects.length).padStart(2, '0');
  const prev = DATA.projects[(index - 1 + DATA.projects.length) % DATA.projects.length];
  const next = DATA.projects[(index + 1) % DATA.projects.length];
  const words = project.title.split(' ');

  const facts = [
    { label: 'Category', value: project.category },
    { label: 'Year', value: project.year },
    { label: 'Stack', value: `${project.tags.length} technologies` },
    { label: 'Status', value: project.live ? 'Live' : project.github ? 'Open source' : 'Research' },
  ];

  return (
    <div className="cs" key={slug}>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="cs-hero">
        <DotField />
        <span className="cs-bignum" aria-hidden="true">{num}</span>
        <div className="container">
          <div className="cs-topbar">
            <Link to="/" state={{ scrollTo: 'projects' }} className="back-link">
              ← All projects
            </Link>
            <span className="cs-counter">
              {num} <span>/ {total}</span>
            </span>
          </div>

          <div className="cs-pills">
            <span className="cs-pill"><span className="cs-fact-icon">{project.icon}</span> {project.category}</span>
            <span className="cs-pill">{project.year}</span>
            {project.featured && <span className="cs-pill solid">Featured</span>}
          </div>

          <h1 className="cs-title" aria-label={project.title}>
            {words.map((w, i) => (
              <span className="cs-word" key={i} style={{ animationDelay: `${i * 70}ms` }}>
                {w}&nbsp;
              </span>
            ))}
          </h1>

          <p className="cs-lead">{project.desc}</p>

          <div className="cs-actions">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="cs-btn solid">
                <GithubIcon /> View source
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="cs-btn">
                <ExternalIcon /> Live demo
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ── FACTS STRIP ──────────────────────────────────── */}
      <section className="cs-facts">
        <div className="container">
          <div className="cs-facts-grid">
            {facts.map((f) => (
              <div className="cs-fact reveal" key={f.label}>
                <div className="cs-fact-label">{f.label}</div>
                <div className="cs-fact-value">{f.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCREENSHOTS ──────────────────────────────────── */}
      {project.images && (
        <section className="project-page-block">
          <div className="container">
            <h2 className="block-title reveal"><span>01</span> Screenshots</h2>
            <Gallery images={project.images} title={project.title} />
          </div>
        </section>
      )}

      {/* ── HIGHLIGHTS ───────────────────────────────────── */}
      {project.highlights && (
        <section className="project-page-block">
          <div className="container">
            <h2 className="block-title reveal"><span>{project.images ? '02' : '01'}</span> What I built</h2>
            <div className="cs-highlights">
              {project.highlights.map((h, i) => (
                <SpotlightCard className="cs-highlight reveal" key={h} style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="cs-highlight-num">{String(i + 1).padStart(2, '0')}</span>
                  <p>{h}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ARCHITECTURE ─────────────────────────────────── */}
      {project.architecture && (
        <section className="project-page-block">
          <div className="container">
            <h2 className="block-title reveal"><span>03</span> Architecture</h2>
            <div className="arch reveal">
              <div className="arch-row">
                <span className="arch-node strong">{project.architecture[0]}</span>
              </div>
              <div className="arch-link" />
              <div className="arch-row">
                <span className="arch-node strong">{project.architecture[1]}</span>
                <span className="arch-side">⇄ <span className="arch-node">{project.architecture[2]}</span></span>
              </div>
              <div className="arch-link" />
              <div className="arch-row wrap">
                {project.architecture.slice(3).map((n) => (
                  <span className="arch-node" key={n}>{n} Service</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── STACK + TERMINAL ─────────────────────────────── */}
      <section className="project-page-block">
        <div className="container">
          <h2 className="block-title reveal"><span>—</span> Built with</h2>
          <div className="cs-stack">
            {project.tags.map((t, i) => (
              <span className="cs-stack-tag reveal" key={t} style={{ transitionDelay: `${i * 40}ms` }}>
                {t}
              </span>
            ))}
          </div>
          {project.github && <TerminalCard github={project.github} />}
        </div>
      </section>

      {/* ── PAGER ────────────────────────────────────────── */}
      <section className="project-page-block">
        <div className="container">
          <div className="project-pager">
            <SpotlightCard as={Link} to={`/projects/${prev.slug}`} className="pager-card">
              <span className="pager-label">← Previous</span>
              <span className="pager-title">{prev.title}</span>
              <span className="pager-meta">{prev.category} · {prev.year}</span>
            </SpotlightCard>
            <SpotlightCard as={Link} to={`/projects/${next.slug}`} className="pager-card right">
              <span className="pager-label">Next <ArrowIcon /></span>
              <span className="pager-title">{next.title}</span>
              <span className="pager-meta">{next.category} · {next.year}</span>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </div>
  );
}
