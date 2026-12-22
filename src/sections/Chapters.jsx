import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { categories, projects } from '../lib/data.js';
import { img } from '../lib/img.js';
import ProjectCard from '../components/ProjectCard.jsx';
import { RevealText, Rise } from '../components/Reveal.jsx';
import { ArrowIcon } from '../components/Icons.jsx';

// One sector: the photo pins to the screen and the content sheet slides up over it.
function Chapter({ id, cat }) {
  const reduce = useReducedMotion();
  const sheetRef = useRef(null);
  const pinRef = useRef(null);
  const list = projects.filter((p) => p.category === id);
  const picks = [...list.filter((p) => p.featured), ...list.filter((p) => !p.featured && p.status === 'completed')].slice(0, 3);

  // 0 when the sheet's top enters the screen, 1 when it reaches the top
  const { scrollYProgress: cover } = useScroll({ target: sheetRef, offset: ['start end', 'start start'] });
  // While the pinned photo arrives
  const { scrollYProgress: enter } = useScroll({ target: pinRef, offset: ['start end', 'start start'] });

  const scale = useTransform(cover, [0, 1], [1, 0.86]);
  const dim = useTransform(cover, [0, 1], [0, 0.75]);
  const titleY = useTransform(cover, [0, 1], ['0%', '-40%']);
  const imgY = useTransform(enter, [0, 1], ['-18%', '0%']);

  return (
    <section className="chapter" aria-label={cat.label}>
      <div className="chapter-pin" ref={pinRef}>
        <motion.div className="chapter-media" style={reduce ? undefined : { scale }}>
          <motion.img src={img(cat.image)} alt="" style={reduce ? undefined : { y: imgY }} />
          <motion.div className="chapter-dim" style={{ opacity: dim }} />
        </motion.div>
        <motion.div className="chapter-head wrap" style={reduce ? undefined : { y: titleY }}>
          <span className="chapter-count">{list.length} projects</span>
          <RevealText as="h2" className="chapter-title" text={cat.label} stagger={0.1} />
        </motion.div>
      </div>

      <div className="chapter-sheet" ref={sheetRef}>
        <div className="wrap">
          <div className="chapter-intro">
            <Rise as="p" className="lead">{cat.text}</Rise>
            <Rise delay={0.1}>
              <Link to={`/projects?type=${id}`} className="btn btn--line">
                All {cat.short.toLowerCase()} projects <ArrowIcon size={16} />
              </Link>
            </Rise>
          </div>
          <div className="chapter-cards">
            {picks.map((p, i) => (
              <Rise key={p.slug} delay={i * 0.12} y={80}>
                <ProjectCard project={p} />
              </Rise>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Chapters() {
  return (
    <div className="chapters">
      {Object.entries(categories).map(([id, cat]) => (
        <Chapter key={id} id={id} cat={cat} />
      ))}
    </div>
  );
}
