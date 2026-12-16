/* eslint-disable react-refresh/only-export-components -- shared hooks/contexts live beside their components */
import { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { DATA } from './data';
import { MoonIcon, SunIcon, SearchIcon, ArrowIcon } from './icons';

/* ═══════════════════════════════════════════════════════════
   NAV SECTIONS (used by navbar, scroll-spy, palette, shortcuts)
═══════════════════════════════════════════════════════════ */
export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/* Scroll to a home-page section, navigating home first if needed */
export function useGoToSection() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (id) => {
      if (pathname !== '/') {
        navigate('/', { state: { scrollTo: id } });
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [navigate, pathname]
  );
}

/* ═══════════════════════════════════════════════════════════
   THEME
═══════════════════════════════════════════════════════════ */
function useTheme() {
  const [dark, setDark] = useState(
    () => localStorage.getItem('theme') === 'dark' || document.documentElement.classList.contains('dark')
  );
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  return [dark, setDark];
}

const ThemeContext = createContext(null);
export function ThemeProvider({ children }) {
  const value = useTheme();
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
export const useThemeContext = () => useContext(ThemeContext);

/* ═══════════════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════════════ */
const ToastContext = createContext(() => {});
export function ToastProvider({ children }) {
  const [msg, setMsg] = useState(null);
  const timer = useRef();
  const show = useCallback((text) => {
    setMsg(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(null), 2200);
  }, []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className={`toast ${msg ? 'show' : ''}`} role="status" aria-live="polite">
        {msg}
      </div>
    </ToastContext.Provider>
  );
}
export const useToast = () => useContext(ToastContext);

/* ═══════════════════════════════════════════════════════════
   SCROLL PROGRESS BAR
═══════════════════════════════════════════════════════════ */
export function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="scroll-progress" ref={bar} />;
}

/* ═══════════════════════════════════════════════════════════
   FLOATING NAVBAR with scroll-spy
═══════════════════════════════════════════════════════════ */
export function Navbar({ onOpenPalette }) {
  const [dark, setDark] = useThemeContext();
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const goTo = useGoToSection();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;
    // Active = last section whose top has passed 40% of the viewport
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      let current = '';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? SECTIONS[SECTIONS.length - 1].id : current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const current = isHome ? active : pathname.startsWith('/projects') ? 'projects' : '';

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar-pill" aria-label="Main">
        <Link to="/" className="navbar-brand" onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {DATA.initials}
        </Link>
        <div className="navbar-links">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              className={`navbar-link ${current === s.id ? 'active' : ''}`}
              onClick={() => goTo(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button className="navbar-icon-btn navbar-search" onClick={onOpenPalette} aria-label="Open command menu" title="Search (Ctrl K)">
          <SearchIcon />
          <kbd>Ctrl K</kbd>
        </button>
        <button
          className="navbar-icon-btn theme-btn"
          onClick={() => setDark((d) => !d)}
          aria-label="Toggle dark mode"
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
      </nav>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════
   COMMAND PALETTE  (Ctrl/Cmd + K, or "/")
═══════════════════════════════════════════════════════════ */
export function CommandPalette({ open, setOpen }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const goTo = useGoToSection();
  const [, setDark] = useThemeContext();
  const toast = useToast();

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setIndex(0);
  }, [setOpen]);

  const commands = [
    ...SECTIONS.map((s, i) => ({ group: 'Go to', label: s.label, hint: String(i + 1), run: () => goTo(s.id) })),
    ...DATA.projects.map((p) => ({ group: 'Projects', label: p.title, hint: p.category, run: () => navigate(`/projects/${p.slug}`) })),
    { group: 'Actions', label: 'View resume', hint: 'PDF', run: () => window.open('/Atharva_Resume_.pdf', '_blank') },
    {
      group: 'Actions',
      label: 'Copy email address',
      hint: DATA.email,
      run: () => navigator.clipboard?.writeText(DATA.email).then(() => toast('Email copied to clipboard')),
    },
    { group: 'Actions', label: 'Toggle theme', hint: 'T', run: () => setDark((d) => !d) },
    { group: 'Actions', label: 'Open GitHub', hint: '↗', run: () => window.open(DATA.github, '_blank') },
  ];

  const q = query.trim().toLowerCase();
  const results = q ? commands.filter((c) => (c.label + ' ' + c.group + ' ' + c.hint).toLowerCase().includes(q)) : commands;
  const safeIndex = Math.min(index, Math.max(results.length - 1, 0));

  if (!open) return null;

  const runAt = (i) => {
    const cmd = results[i];
    if (!cmd) return;
    close();
    cmd.run();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((safeIndex + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((safeIndex - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runAt(safeIndex);
    } else if (e.key === 'Escape') {
      close();
    }
  };

  let lastGroup = null;
  return (
    <div className="palette-overlay" onMouseDown={close}>
      <div className="palette" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Command menu">
        <div className="palette-input-row">
          <SearchIcon />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Type a command or search…"
            aria-label="Search commands"
          />
          <kbd>Esc</kbd>
        </div>
        <ul className="palette-list">
          {results.length === 0 && <li className="palette-empty">No results for “{query}”</li>}
          {results.map((c, i) => {
            const header = c.group !== lastGroup ? <li className="palette-group" key={`g-${c.group}`}>{c.group}</li> : null;
            lastGroup = c.group;
            return [
              header,
              <li
                key={c.group + c.label}
                className={`palette-item ${i === safeIndex ? 'active' : ''}`}
                onMouseEnter={() => setIndex(i)}
                onClick={() => runAt(i)}
              >
                <span>{c.label}</span>
                <span className="palette-hint">{c.hint}</span>
              </li>,
            ];
          })}
        </ul>
        <div className="palette-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>1</kbd>–<kbd>{SECTIONS.length}</kbd> jump to section</span>
        </div>
      </div>
    </div>
  );
}

/* Global keyboard shortcuts */
export function useShortcuts(setPaletteOpen) {
  const goTo = useGoToSection();
  const [, setDark] = useThemeContext();
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
        return;
      }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.querySelector('.palette-overlay, .lightbox')) return;
      if (e.key === '/') {
        e.preventDefault();
        setPaletteOpen(true);
      } else if (e.key.toLowerCase() === 't') {
        setDark((d) => !d);
      } else if (/^[1-9]$/.test(e.key) && SECTIONS[Number(e.key) - 1]) {
        goTo(SECTIONS[Number(e.key) - 1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, setDark, setPaletteOpen]);
}

/* ═══════════════════════════════════════════════════════════
   INTERACTIVE DOT FIELD  (hero background, follows cursor)
═══════════════════════════════════════════════════════════ */
export function DotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dots = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };
    const GAP = 22;
    const RADIUS = 120;

    const build = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const draw = () => {
      const dark = document.documentElement.classList.contains('dark');
      const base = dark ? '255,255,255' : '0,0,0';
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < RADIUS && dist > 0.01) {
          const force = (1 - dist / RADIUS) * 2.2;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }
        d.vx += (d.ox - d.x) * 0.06;
        d.vy += (d.oy - d.y) * 0.06;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
        const near = Math.max(0, 1 - Math.hypot(d.x - mouse.x, d.y - mouse.y) / (RADIUS * 1.4));
        // fade toward the bottom so content stays readable
        const fade = 1 - d.oy / h;
        ctx.fillStyle = `rgba(${base},${(0.07 + near * 0.45) * (0.35 + fade * 0.65)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.1 + near * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduce) draw();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    build();
    draw();
    const ro = new ResizeObserver(() => build());
    ro.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="dot-field" aria-hidden="true" />;
}

/* ═══════════════════════════════════════════════════════════
   TYPEWRITER (rotating roles)
═══════════════════════════════════════════════════════════ */
export function Typewriter({ words }) {
  const [state, setState] = useState({ i: 0, text: '', deleting: false });

  useEffect(() => {
    const word = words[state.i % words.length];
    let delay = state.deleting ? 40 : 80;
    if (!state.deleting && state.text === word) delay = 1600;
    if (state.deleting && state.text === '') delay = 300;
    const t = setTimeout(() => {
      setState((s) => {
        const w = words[s.i % words.length];
        if (!s.deleting && s.text === w) return { ...s, deleting: true };
        if (s.deleting && s.text === '') return { i: s.i + 1, text: '', deleting: false };
        const text = s.deleting ? w.slice(0, s.text.length - 1) : w.slice(0, s.text.length + 1);
        return { ...s, text };
      });
    }, delay);
    return () => clearTimeout(t);
  }, [state, words]);

  return (
    <span className="typewriter">
      {state.text}
      <span className="typewriter-caret" />
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   COUNT UP (animates when scrolled into view)
═══════════════════════════════════════════════════════════ */
export function CountUp({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1200;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(value * eased);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   SPOTLIGHT CARD (cursor-following glow + subtle tilt)
═══════════════════════════════════════════════════════════ */
export function SpotlightCard({ as = 'div', className = '', children, ...rest }) {
  const Tag = as;
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--rx', `${((y / r.height) - 0.5) * -3}deg`);
    el.style.setProperty('--ry', `${((x / r.width) - 0.5) * 3}deg`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };
  return (
    <Tag className={`spotlight-card ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>
      {children}
    </Tag>
  );
}

/* ═══════════════════════════════════════════════════════════
   GALLERY + LIGHTBOX
═══════════════════════════════════════════════════════════ */
function GalleryImage({ src, alt, onClick, className }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`gallery-placeholder ${className || ''}`}>
        <span>Screenshot coming soon</span>
        <code>{src}</code>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onClick={onClick} onError={() => setFailed(true)} loading="lazy" />;
}

export function Gallery({ images, title }) {
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    if (open < 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, images.length]);

  return (
    <>
      <div className={`gallery gallery-${Math.min(images.length, 2)}`}>
        {images.map((img, i) => (
          <figure className="gallery-item reveal" key={img.src}>
            <div className="browser-frame">
              <div className="browser-bar">
                <span /><span /><span />
              </div>
              <GalleryImage src={img.src} alt={`${title} – ${img.caption}`} onClick={() => setOpen(i)} />
            </div>
            <figcaption>
              <span className="gallery-num">{String(i + 1).padStart(2, '0')}</span> {img.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      {open >= 0 && (
        <div className="lightbox" onClick={() => setOpen(-1)} role="dialog" aria-label="Screenshot viewer">
          <img src={images[open].src} alt={images[open].caption} onClick={(e) => e.stopPropagation()} />
          <div className="lightbox-caption">
            {images[open].caption} · {open + 1}/{images.length} · <kbd>←</kbd><kbd>→</kbd> <kbd>Esc</kbd>
          </div>
        </div>
      )}
    </>
  );
}

/* Small arrow link used on cards */
export function ArrowLink({ to, children }) {
  return (
    <Link to={to} className="arrow-link">
      {children} <ArrowIcon />
    </Link>
  );
}
