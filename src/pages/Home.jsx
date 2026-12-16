import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DATA } from '../data';
import { GithubIcon, MailIcon, PhoneIcon, CodeIcon, CopyIcon } from '../icons';
import { DotField, Typewriter, SpotlightCard, useToast } from '../widgets';

/* ═══════════════════════════════════════════════════════════
   HERO
═══════════════════════════════════════════════════════════ */
function HeroSection() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const istTime = time.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-header">
          <img
            src="/avatar.png"
            alt={DATA.name}
            className="hero-avatar-small"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
          <div className="hero-avatar-fallback" style={{ display: 'none' }}>
            {DATA.initials}
          </div>
          <div className="hero-name-block">
            <h1 className="hero-name">{DATA.name.split(' ')[0]}</h1>
            <div className="hero-handle">@{DATA.email.replace(/\s+/g, '').toLowerCase()}</div>
          </div>
          <div className="hero-time">
            <div>// {istTime}</div>
            <div>GMT +5:30</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   BIO (with interactive dot field + typewriter)
═══════════════════════════════════════════════════════════ */
function BioSection() {
  return (
    <section className="bio-section" id="about">
      <DotField />
      <div className="container reveal">
        <div className="status-pill">
          <span className="status-dot" /> Open to side projects &amp; collaborations
        </div>
        <h2 className="bio-greeting">
          Hi, I&rsquo;m <strong>{DATA.name}</strong>
        </h2>
        <p className="bio-role">
          <strong>
            <Typewriter words={DATA.roles} />
          </strong>
          <br />
          {DATA.subtitle}
        </p>
        <p>
          I&rsquo;m a Systems Engineer at <strong>TCS</strong>, keeping live banking
          systems running on the TCS BaNCS platform. Outside production support I build
          scalable backends with Spring Boot microservices, React frontends, and
          AWS-deployed cloud solutions.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   CV
═══════════════════════════════════════════════════════════ */
function CVSection() {
  return (
    <section className="cv-section">
      <div className="container reveal">
        <SpotlightCard className="cv-card">
          <div className="cv-card-label">Resume / CV</div>
          <div className="cv-card-title">Career Snapshot</div>
          <div className="cv-card-desc">
            A quick walkthrough of my experience, impactful builds, technical stack,
            and the work I care about.
          </div>
          <a href="/Atharva_Resume_.pdf" target="_blank" rel="noopener noreferrer" className="cv-download-btn">
            View Resume →
          </a>
        </SpotlightCard>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SOCIALS
═══════════════════════════════════════════════════════════ */
function SocialsSection() {
  return (
    <section className="socials-section">
      <div className="container reveal">
        <div className="socials-title">Find me around the web</div>
        <div className="socials-row">
          <a href={`mailto:${DATA.email}`} className="social-btn" data-tip="Email" aria-label="Email">
            <MailIcon />
          </a>
          <a href={DATA.github} target="_blank" rel="noreferrer" className="social-btn" data-tip="GitHub" aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href={`tel:${DATA.phone}`} className="social-btn" data-tip="Phone" aria-label="Phone">
            <PhoneIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════
   SECTION HEADING
═══════════════════════════════════════════════════════════ */
export function SectionHeading({ title, subtitle, id, num }) {
  return (
    <div className="section-heading" id={id}>
      <div className="container">
        <div className="section-heading-inner">
          <div>
            <h2>{title}</h2>
            <div className="section-heading-sub">{subtitle}</div>
          </div>
          {num && <span className="section-heading-num">{num}</span>}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STACK — hover a category to highlight it, click a tag to filter projects
═══════════════════════════════════════════════════════════ */
function StackSection() {
  const marquee = DATA.skills.flatMap((c) => c.tags);
  return (
    <>
      <SectionHeading title="Stack" subtitle="Technologies I work with" id="stack" num="02" />
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>
      <section className="stack-section">
        <div className="container">
          <p className="stack-desc reveal">
            These are the technologies I&rsquo;ve learned and worked with.
            This list is constantly evolving as I continue to learn and grow as a developer.
          </p>
          {DATA.skills.map((cat, i) => (
            <div className="stack-category reveal" key={cat.title}>
              <span className="stack-category-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="stack-category-title">{cat.title}</span>
              <div className="stack-tags">
                {cat.tags.map((tag) => (
                  <span className="stack-tag" key={tag}>
                    <span className="stack-tag-icon">{cat.icon}</span>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   WORK — timeline line fills as you scroll
═══════════════════════════════════════════════════════════ */
function WorkSection() {
  return (
    <>
      <SectionHeading title="Work" subtitle="Experience" id="work" num="03" />
      <section className="work-section">
        <div className="container">
          {DATA.experience.map((exp) => (
            <div className="work-item reveal" key={exp.role}>
              <div className="work-company-row">
                <div className="work-company-left">
                  <div className="work-company-icon">{exp.icon}</div>
                  <span className="work-company-name">{exp.company.split('·')[0].trim()}</span>
                </div>
                <span className="work-location">
                  {exp.company.includes('·') ? exp.company.split('·')[1].trim() : ''}
                </span>
              </div>
              <div className="work-role-block">
                <div className="work-role-header">
                  <div className="work-role-icon"><CodeIcon /></div>
                  <div className="work-role-info">
                    <div className="work-role-title">{exp.role}</div>
                  </div>
                </div>
                <div className="work-role-meta">
                  <span>{exp.role.includes('Intern') ? 'Intern' : 'Full-time'}</span> | {exp.date}
                  {exp.domain && <> | <span>{exp.domain}</span></>}
                  {exp.date.includes('Present') && <span className="work-now">● Now</span>}
                </div>
                <ul className="work-bullets">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                {exp.tags && (
                  <div className="work-tags">
                    {exp.tags.map((t) => (
                      <span className="work-tag" key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS — filter chips + spotlight cards + case-study links
═══════════════════════════════════════════════════════════ */
function ProjectsSection() {
  const categories = ['All', ...new Set(DATA.projects.map((p) => p.category))];
  const [filter, setFilter] = useState('All');
  const list = DATA.projects
    .map((p, i) => ({ ...p, n: i + 1 }))
    .filter((p) => filter === 'All' || p.category === filter);

  return (
    <>
      <SectionHeading title="Projects" subtitle="Things I've built" id="projects" num="04" />
      <section className="projects-section">
        <div className="container">
          <div className="filter-chips reveal" role="tablist" aria-label="Filter projects">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                className={`filter-chip ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
                <span className="filter-count">
                  {c === 'All' ? DATA.projects.length : DATA.projects.filter((p) => p.category === c).length}
                </span>
              </button>
            ))}
          </div>

          <div className="project-list" key={filter}>
            {list.map((p) => (
              <SpotlightCard className={`project-item reveal ${p.featured ? 'featured' : ''}`} key={p.slug}>
                <div className="project-num-row">
                  <span className="project-num">{String(p.n).padStart(2, '0')}</span>
                  <div className="project-content">
                    <div className="project-meta-row">
                      <span className="project-category">{p.category}</span>
                      <span className="project-year">{p.year}</span>
                      {p.featured && <span className="project-badge">Featured</span>}
                    </div>
                    <div className="project-title-row">
                      <h3 className="project-title">
                        <Link to={`/projects/${p.slug}`} className="project-title-link">{p.title}</Link>
                      </h3>
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noreferrer" className="project-github-link" title="View on GitHub">
                          <GithubIcon />
                        </a>
                      )}
                    </div>

                    {p.images && (
                      <Link to={`/projects/${p.slug}`} className="project-thumbs" aria-label={`Screenshots of ${p.title}`}>
                        {p.images.map((img) => (
                          <ProjectThumb key={img.src} src={img.src} alt={img.caption} />
                        ))}
                      </Link>
                    )}

                    <p className="project-desc">{p.desc}</p>
                    <div className="project-tags">
                      {p.tags.map((t) => (
                        <span className="project-tag" key={t}>{t}</span>
                      ))}
                    </div>
                    {p.live && (
                      <div className="project-actions">
                        <a href={p.live} target="_blank" rel="noreferrer" className="arrow-link muted">
                          Live demo ↗
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectThumb({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="project-thumb placeholder">{alt}</div>;
  return <img className="project-thumb" src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

/* ═══════════════════════════════════════════════════════════
   RESEARCH — publications & conference work
═══════════════════════════════════════════════════════════ */
function ResearchSection() {
  return (
    <>
      <SectionHeading title="Research" subtitle="Publications & conference work" id="research" num="05" />
      <section className="research-section">
        <div className="container">
          {DATA.publications.map((pub) => {
            const Wrapper = pub.internal ? Link : 'a';
            const linkProps = pub.internal
              ? { to: pub.link }
              : { href: pub.link, target: '_blank', rel: 'noreferrer' };
            return (
              <SpotlightCard className="pub-card reveal" key={pub.title}>
                <div className="pub-top">
                  <span className="pub-kind">{pub.kind}</span>
                  <span className="pub-venue">{pub.venue}</span>
                  <span className="pub-metric">{pub.metric}</span>
                </div>
                <h3 className="pub-title">
                  <Wrapper {...linkProps} className="pub-title-link">
                    {pub.title} <span className="pub-arrow">{pub.internal ? '→' : '↗'}</span>
                  </Wrapper>
                </h3>
                <ul className="pub-points">
                  {pub.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="project-tags">
                  {pub.tags.map((t) => (
                    <span className="project-tag" key={t}>{t}</span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   BEYOND CODE
═══════════════════════════════════════════════════════════ */
function BeyondSection() {
  return (
    <>
      <SectionHeading title="Beyond code" subtitle="Languages, hobbies & other crafts" />
      <section className="beyond-section">
        <div className="container">
          <div className="beyond-grid">
            {DATA.beyond.map((b) => (
              <div className="beyond-item reveal" key={b.title}>
                <span className="beyond-icon">{b.icon}</span>
                <div>
                  <div className="beyond-title">{b.title}</div>
                  <div className="beyond-value">{b.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   EDUCATION
═══════════════════════════════════════════════════════════ */
function EducationSection() {
  return (
    <>
      <SectionHeading title="Education" subtitle="Academic foundation" id="education" num="06" />
      <section className="education-section">
        <div className="container">
          {DATA.education.map((e) => (
            <div className="edu-item reveal" key={e.degree}>
              <div className="edu-icon-wrap">🎓</div>
              <div className="edu-info">
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-school">{e.school}</div>
                <div className="edu-meta-row">
                  <span className="edu-score">📊 {e.score}</span>
                  <span className="edu-year">🗓️ {e.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   CERTIFICATIONS
═══════════════════════════════════════════════════════════ */
function CertificationsSection() {
  return (
    <>
      <SectionHeading title="Certifications" subtitle="Verified credentials" />
      <section className="certs-section">
        <div className="container">
          {DATA.certifications.map((c) => {
            const inner = (
              <>
                <div className="cert-icon-wrap">{c.icon}</div>
                <div className="cert-info">
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                </div>
                {c.link && c.link !== '#' && <span className="cert-link-arrow">↗</span>}
              </>
            );
            return c.link && c.link !== '#' ? (
              <a href={c.link} target="_blank" rel="noreferrer" className="cert-item reveal" key={c.name}>
                {inner}
              </a>
            ) : (
              <div className="cert-item reveal" key={c.name}>
                {inner}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   CONTACT — click-to-copy
═══════════════════════════════════════════════════════════ */
function ContactSection() {
  const toast = useToast();
  const items = [
    { icon: '✉️', label: 'Email', value: DATA.email, href: `mailto:${DATA.email}`, copy: true },
    { icon: '📱', label: 'Phone', value: DATA.phone, href: `tel:${DATA.phone}`, copy: true },
    { icon: <span style={{ display: 'flex' }}><GithubIcon /></span>, label: 'GitHub', value: 'github.com/AtharvaMarathe1', href: DATA.github, external: true },
    { icon: '📍', label: 'Location', value: DATA.location, href: null },
  ];

  const copy = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(item.value).then(() => toast(`${item.label} copied to clipboard`));
  };

  return (
    <>
      <SectionHeading title="Contact" subtitle="Get in touch" id="contact" num="07" />
      <section className="contact-section">
        <div className="container">
          <p className="contact-desc reveal">
            Currently working at <strong>TCS</strong> and open to exciting side projects
            and collaborations. Feel free to reach out!
          </p>
          <div className="contact-items">
            {items.map((item) => {
              const body = (
                <>
                  <div className="contact-item-icon">{item.icon}</div>
                  <div className="contact-item-text">
                    <div className="contact-item-label">{item.label}</div>
                    <div className="contact-item-value">{item.value}</div>
                  </div>
                  {item.copy && (
                    <button className="contact-copy" onClick={(e) => copy(e, item)} aria-label={`Copy ${item.label}`} title="Copy">
                      <CopyIcon />
                    </button>
                  )}
                </>
              );
              return item.href ? (
                <a
                  href={item.href}
                  className="contact-item reveal"
                  key={item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                >
                  {body}
                </a>
              ) : (
                <div className="contact-item reveal" key={item.label}>
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════════════════════ */
export default function Home() {
  const { state } = useLocation();

  // Arriving from another page via the navbar: scroll to the requested section
  useEffect(() => {
    if (state?.scrollTo) {
      const t = setTimeout(() => {
        document.getElementById(state.scrollTo)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [state]);

  return (
    <>
      <HeroSection />
      <BioSection />
      <CVSection />
      <SocialsSection />
      <StackSection />
      <WorkSection />
      <ProjectsSection />
      <ResearchSection />
      <EducationSection />
      <CertificationsSection />
      <BeyondSection />
      <ContactSection />
    </>
  );
}
