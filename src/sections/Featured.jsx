import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { projects, categoryLabel } from '../lib/data.js';
import { img } from '../lib/img.js';
import { ArrowIcon } from '../components/Icons.jsx';

// Scrolling down moves this strip sideways. On phones it becomes a swipe row.
export default function Featured() {
  const items = projects.filter((p) => p.featured);
  const outer = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  const [wide, setWide] = useState(true);

  useLayoutEffect(() => {
    const measure = () => {
      const isWide = window.matchMedia('(min-width: 900px)').matches;
      setWide(isWide);
      setDist(isWide && track.current ? track.current.scrollWidth - window.innerWidth : 0);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const smoothX = useSpring(x, { stiffness: 120, damping: 30, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="featured" ref={outer} style={wide ? { height: `calc(${dist}px + 100vh)` } : undefined}>
      <div className="featured-sticky">
        <div className="featured-head wrap">
          <h2 className="h2">Selected work</h2>
          <Link to="/projects" className="link-arrow">All projects <ArrowIcon size={16} /></Link>
        </div>
        <motion.div className="featured-track" ref={track} style={wide ? { x: smoothX } : undefined}>
          {items.map((p, i) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} className={`fcard ${i % 2 ? 'fcard--low' : ''}`} data-cursor="View">
              <div className="fcard-media">
                <img src={img(p.cover)} alt={p.title} loading="lazy" />
              </div>
              <div className="fcard-info">
                <span className="fcard-index">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{categoryLabel(p.category)}</p>
                </div>
              </div>
            </Link>
          ))}
          <Link to="/projects" className="fcard fcard--end" data-cursor="Open">
            <span>See all {projects.length} projects</span>
            <ArrowIcon size={40} />
          </Link>
        </motion.div>
        {wide && (
          <div className="featured-progress wrap">
            <motion.i style={{ scaleX: bar }} />
          </div>
        )}
      </div>
    </section>
  );
}
