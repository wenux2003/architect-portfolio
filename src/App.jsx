import { useEffect, useRef, useState } from 'react';
import { AppContext } from './lib/context.js';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import Lenis from 'lenis';

import Nav from './components/Nav.jsx';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Project from './pages/Project.jsx';
import Studio from './pages/Studio.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';


// The intro plays once per browser session.
const readSeen = () => {
  try { return sessionStorage.getItem('seen-intro'); } catch { return null; }
};

export default function App() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const lenisRef = useRef(null);
  const firstVisit = useRef(!readSeen());
  const [ready, setReady] = useState(!firstVisit.current);

  // Smooth scrolling (switched off for people who prefer reduced motion)
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduce]);

  // Stop scrolling while the intro plays
  useEffect(() => {
    const l = lenisRef.current;
    if (!ready) {
      document.documentElement.style.overflow = 'hidden';
      l?.stop();
    } else {
      document.documentElement.style.overflow = '';
      l?.start();
    }
  }, [ready]);

  const scrollTop = () => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  };

  const finishIntro = () => {
    try { sessionStorage.setItem('seen-intro', '1'); } catch { /* storage blocked */ }
    setReady(true);
  };

  return (
    <AppContext.Provider value={{ ready, lenis: lenisRef }}>
      <AnimatePresence>{!ready && <Preloader onDone={finishIntro} />}</AnimatePresence>
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={scrollTop}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <WhatsAppButton />
      <Cursor />
    </AppContext.Provider>
  );
}

