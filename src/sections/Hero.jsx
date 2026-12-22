import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { site } from '../data/site.js';
import { bySlug, statusLabel } from '../lib/data.js';
import { img } from '../lib/img.js';
import { useApp } from '../lib/context.js';
import { RevealText } from '../components/Reveal.jsx';
import { ArrowIcon } from '../components/Icons.jsx';

const SLIDE_MS = 6500;

export default function Hero() {
  const { ready } = useApp();
  const reduce = useReducedMotion();
  const slides = site.heroSlides.map(bySlug).filter(Boolean);
  const [i, setI] = useState(0);
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-60%']);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useEffect(() => {
    if (!ready || reduce) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, ready, reduce, slides.length]);

  const current = slides[i];

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero-media" style={reduce ? undefined : { y: imgY, scale: imgScale }}>
        <AnimatePresence initial={false}>
          <motion.img
            key={current.slug}
            src={img(current.cover)}
            alt={current.title}
            className="hero-img"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4 }, scale: { duration: SLIDE_MS / 1000 + 1.5, ease: 'linear' } }}
          />
        </AnimatePresence>
        <div className="hero-shade" />
      </motion.div>

      <motion.div className="hero-content wrap" style={reduce ? undefined : { y: textY, opacity: fade }}>
        <RevealText as="h1" className="hero-title" text={site.tagline} show={ready} delay={0.35} stagger={0.08} />
        <motion.div
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p>{site.descriptor} designing homes, hotels and workplaces across Sri Lanka since {site.founded}.</p>
          <Link to="/projects" className="btn btn--light">See our projects <ArrowIcon size={16} /></Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-bar wrap"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <Link to={`/projects/${current.slug}`} className="hero-caption" data-cursor="Open">
          <AnimatePresence mode="wait">
            <motion.span
              key={current.slug}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <strong>{current.title}</strong> {statusLabel(current.status)}
            </motion.span>
          </AnimatePresence>
        </Link>
        <div className="hero-dots" role="tablist" aria-label="Featured projects">
          {slides.map((s, n) => (
            <button key={s.slug} role="tab" aria-selected={n === i} aria-label={s.title} onClick={() => setI(n)}>
              <i>
                {n === i && ready && (
                  <motion.b initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }} />
                )}
                {n < i && <b style={{ transform: 'scaleX(1)' }} />}
              </i>
            </button>
          ))}
        </div>
        <span className="hero-scroll">Scroll <ArrowIcon dir="down" size={14} /></span>
      </motion.div>
    </section>
  );
}
