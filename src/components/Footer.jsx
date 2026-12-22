import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { site } from '../data/site.js';
import { ArrowIcon } from './Icons.jsx';
import { useApp } from '../lib/context.js';

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['45%', '0%']);
  const year = new Date().getFullYear();
  const { lenis } = useApp();
  const toTop = () => (lenis.current ? lenis.current.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' }));

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-grid wrap">
        <div>
          <p className="footer-lead">Tell us about your site and what you would like to build. We reply within two working days.</p>
          <a className="footer-mail" href={`mailto:${site.contact.email}`}>
            <span className="roll" data-text={site.contact.email}>{site.contact.email}</span>
          </a>
        </div>
        <div className="footer-col">
          <h4>Visit</h4>
          {site.contact.address.map((l) => <p key={l}>{l}</p>)}
          <a className="link" href={site.contact.mapLink} target="_blank" rel="noreferrer">Open in Maps</a>
        </div>
        <div className="footer-col">
          <h4>Call</h4>
          <a className="link" href={`tel:${site.contact.phone.replace(/\s/g, '')}`}>{site.contact.phone}</a>
          <a className="link" href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <p className="muted">{site.contact.hours}</p>
        </div>
        <div className="footer-col">
          <h4>Follow</h4>
          {site.social.map((s) => (
            <a key={s.label} className="link" href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </div>
      </div>
      <div className="footer-bar wrap">
        <span>© {year} {site.name}</span>
        <nav>
          <Link className="link" to="/projects">Projects</Link>
          <Link className="link" to="/studio">Studio</Link>
          <Link className="link" to="/contact">Contact</Link>
        </nav>
        <button className="to-top" onClick={toTop}>
          Back to top <ArrowIcon dir="up" size={14} />
        </button>
      </div>
      <div className="footer-mark" aria-hidden>
        <motion.span style={{ y }}>{site.shortName}</motion.span>
      </div>
    </footer>
  );
}
