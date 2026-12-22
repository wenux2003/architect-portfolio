import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { site } from '../data/site.js';

const links = [
  { to: '/projects', label: 'Projects' },
  { to: '/studio', label: 'Studio' },
  { to: '/contact', label: 'Contact' },
];

// Pages that open with a full-screen photo get a light nav at the top.
const overPhoto = (path) => path === '/' || /^\/projects\/.+/.test(path);

export default function Nav() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300 && !open);
    setSolid(y > window.innerHeight * 0.85);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  const light = overPhoto(pathname) && !solid && !open;

  return (
    <>
      <motion.header
        className={`nav ${light ? 'nav--light' : ''} ${solid && !open ? 'nav--solid' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/" className="nav-logo" aria-label={`${site.name}, home`}>
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
            <path d="M5 27V13l11-8 11 8v14" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 27v-8h8v8" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span>
            <strong>{site.name}</strong>
            <em>{site.descriptor}</em>
          </span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav-link">
              <span className="roll" data-text={l.label}>{l.label}</span>
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn--small nav-cta">Start a project</Link>
        </nav>
        <button className={`nav-burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          <span /><span />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav>
              {[{ to: '/', label: 'Home' }, ...links].map((l, i) => (
                <div className="menu-mask" key={l.to}>
                  <motion.div
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link to={l.to} className="menu-link">{l.label}</Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div className="menu-foot" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }}>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              <a href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>{site.contact.phone}</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
