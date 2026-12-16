import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DATA, useScrollReveal } from './data';
import {
  ThemeProvider,
  ToastProvider,
  Navbar,
  ScrollProgress,
  CommandPalette,
  useShortcuts,
} from './widgets';
import Home from './pages/Home';
import ProjectPage from './pages/ProjectPage';
import './App.css';

/* ═══════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          Designed &amp; built by {DATA.name} · {new Date().getFullYear()}
        </p>
        <p className="footer-hint">
          <kbd>Ctrl</kbd> <kbd>K</kbd> command menu · <kbd>T</kbd> theme · <kbd>1</kbd>–<kbd>6</kbd> sections
        </p>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════
   LAYOUT (inside the router so hooks can navigate)
═══════════════════════════════════════════════════════════ */
function Layout() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  useScrollReveal();
  useShortcuts(setPaletteOpen);

  return (
    <div className="page-wrapper">
      <div className="grid-bg" />
      <ScrollProgress />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<ProjectPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════════════ */
export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <Layout />
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
