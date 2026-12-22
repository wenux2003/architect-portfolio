import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import Page from '../components/Page.jsx';
import Lightbox from '../components/Lightbox.jsx';
import { RevealText, RevealImage, Rise } from '../components/Reveal.jsx';
import { ArrowIcon, WhatsAppIcon } from '../components/Icons.jsx';
import NotFound from './NotFound.jsx';
import { projects, bySlug, categoryLabel, statusLabel } from '../lib/data.js';
import { img } from '../lib/img.js';
import { site } from '../data/site.js';

// Lays the gallery out as a rhythm: one wide, then two side by side.
function galleryRows(images) {
  const rows = [];
  let i = 0;
  while (i < images.length) {
    const a = images[i];
    const wide = a.w / a.h > 1.25;
    if (rows.length % 2 === 0 && wide) { rows.push([i]); i += 1; }
    else { rows.push(images[i + 1] ? [i, i + 1] : [i]); i += 2; }
  }
  return rows;
}

export default function Project() {
  const { slug } = useParams();
  const p = bySlug(slug);
  const reduce = useReducedMotion();
  const heroRef = useRef(null);
  const [lb, setLb] = useState(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const s = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  if (!p) return <NotFound />;

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const gallery = p.gallery.slice(1);
  const all = p.gallery.map((g) => img(g.src));
  const wa = encodeURIComponent(`Hello ${site.name}, I saw "${p.title}" on your website and would like to discuss a similar project.`);

  const facts = [
    ['Location', p.location],
    ['Type', categoryLabel(p.category)],
    ['Stage', statusLabel(p.status)],
    p.year && ['Year', p.year],
    ['Services', p.services.join(', ')],
  ].filter(Boolean);

  return (
    <Page title={`${p.title} | ${site.name}`} label={p.title}>
      <section className="phero" ref={heroRef}>
        <motion.div className="phero-media" style={reduce ? undefined : { y, scale: s }}>
          <img src={img(p.cover)} alt={p.title} />
        </motion.div>
        <div className="hero-shade" />
        <motion.div className="phero-content wrap" style={reduce ? undefined : { opacity: fade }}>
          <Rise className="phero-crumbs" delay={0.6}>
            <Link to="/projects" className="link">Projects</Link>
            <span>/</span>
            <Link to={`/projects?type=${p.category}`} className="link">{categoryLabel(p.category)}</Link>
          </Rise>
          <RevealText as="h1" className="phero-title" text={p.title} delay={0.55} stagger={0.07} />
          <Rise className="phero-meta" delay={0.9}>
            <span>{p.location}</span>
            <span className={`tag tag--${p.status}`}>{statusLabel(p.status)}</span>
          </Rise>
        </motion.div>
      </section>

      <section className="pbody wrap">
        <dl className="facts">
          {facts.map(([k, v], i) => (
            <Rise key={k} delay={i * 0.06}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </Rise>
          ))}
        </dl>
        <div className="pstory">
          <Rise as="p" className="lead">{p.summary}</Rise>
          <Rise delay={0.15} className="pstory-actions">
            <a className="btn btn--dark" href={`https://wa.me/${site.contact.whatsapp}?text=${wa}`} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} /> Discuss a similar project
            </a>
            {all.length > 1 && (
              <button className="btn btn--line" onClick={() => setLb(0)}>View all {all.length} photos</button>
            )}
          </Rise>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="gallery wrap">
          {galleryRows(gallery).map((row, r) => (
            <div key={r} className={`gallery-row gallery-row--${row.length}`}>
              {row.map((gi, k) => {
                const g = gallery[gi];
                return (
                  <button key={gi} className="gallery-item" onClick={() => setLb(gi + 1)} data-cursor="Expand" aria-label={`Open photo ${gi + 2}`}>
                    <RevealImage src={img(g.src)} alt={`${p.title}, photo ${gi + 2}`} ratio={`${g.w} / ${g.h}`} delay={k * 0.12} />
                  </button>
                );
              })}
            </div>
          ))}
        </section>
      )}

      <Link to={`/projects/${next.slug}`} className="next" data-cursor="Next">
        <img src={img(next.cover)} alt="" className="next-bg" loading="lazy" />
        <div className="next-inner wrap">
          <span>Next project</span>
          <h2>{next.title}</h2>
          <span className="next-arrow"><ArrowIcon size={36} /></span>
        </div>
      </Link>

      <Lightbox images={all} index={lb} onIndex={setLb} onClose={() => setLb(null)} title={p.title} />
    </Page>
  );
}
