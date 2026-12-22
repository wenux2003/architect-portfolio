import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { site } from '../data/site.js';
import { RevealText, Rise } from '../components/Reveal.jsx';

export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="services wrap">
      <div className="services-side">
        <RevealText as="h2" className="h2" text="What we do" />
        <Rise as="p" className="section-note">One studio from the first sketch to the final site visit.</Rise>
      </div>
      <ul className="services-list">
        {site.services.map((s, i) => (
          <li key={s.title} className={open === i ? 'is-open' : ''}>
            <button onClick={() => setOpen(open === i ? -1 : i)} onPointerEnter={() => setOpen(i)} aria-expanded={open === i}>
              <span>{s.title}</span>
              <i aria-hidden />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span>{s.text}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] });
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="process wrap" ref={ref}>
      <RevealText as="h2" className="h2" text="How a project runs" />
      <div className="process-line"><motion.i style={{ scaleX: line }} /></div>
      <ol className="process-steps">
        {site.process.map((s, i) => (
          <Rise as="li" key={s.title} delay={i * 0.1}>
            <span className="step-n">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Rise>
        ))}
      </ol>
    </section>
  );
}
