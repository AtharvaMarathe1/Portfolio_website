import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DATA } from '../data';
import { GithubIcon, ExternalIcon, ArrowIcon } from '../icons';
import { Gallery, SpotlightCard } from '../widgets';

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
      <section className="project-page">
        <div className="container">
          <Link to="/" className="back-link">← Back home</Link>
          <h1 className="project-page-title">Project not found</h1>
          <p className="project-page-lead">That project doesn&rsquo;t exist (yet).</p>
        </div>
      </section>
    );
  }

  const prev = DATA.projects[(index - 1 + DATA.projects.length) % DATA.projects.length];
  const next = DATA.projects[(index + 1) % DATA.projects.length];

  return (
    <>
      <section className="project-page">
        <div className="container">
          <Link to="/" state={{ scrollTo: 'projects' }} className="back-link reveal">
            ← All projects
          </Link>

          <div className="project-meta-row reveal">
            <span className="project-num">{String(index + 1).padStart(2, '0')}</span>
            <span className="project-category">{project.category}</span>
            <span className="project-year">{project.year}</span>
          </div>

          <h1 className="project-page-title reveal">
            <span className="project-page-icon">{project.icon}</span> {project.title}
          </h1>
          <p className="project-page-lead reveal">{project.desc}</p>

          <div className="project-page-links reveal">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="cv-download-btn">
                <GithubIcon /> Source code
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="cv-download-btn">
                <ExternalIcon /> Live demo
              </a>
            )}
          </div>
        </div>
      </section>

      {project.images && (
        <section className="project-page-block">
          <div className="container">
            <h2 className="block-title reveal">Screenshots</h2>
            <Gallery images={project.images} title={project.title} />
          </div>
        </section>
      )}

      {project.architecture && (
        <section className="project-page-block">
          <div className="container">
            <h2 className="block-title reveal">Architecture</h2>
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

      {project.highlights && (
        <section className="project-page-block">
          <div className="container">
            <h2 className="block-title reveal">Highlights</h2>
            <ul className="work-bullets reveal">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="project-page-block">
        <div className="container">
          <h2 className="block-title reveal">Built with</h2>
          <div className="project-tags reveal">
            {project.tags.map((t) => (
              <span className="project-tag" key={t}>{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="project-page-block">
        <div className="container">
          <div className="project-pager">
            <SpotlightCard as={Link} to={`/projects/${prev.slug}`} className="pager-card">
              <span className="pager-label">← Previous</span>
              <span className="pager-title">{prev.title}</span>
            </SpotlightCard>
            <SpotlightCard as={Link} to={`/projects/${next.slug}`} className="pager-card right">
              <span className="pager-label">Next <ArrowIcon /></span>
              <span className="pager-title">{next.title}</span>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </>
  );
}
