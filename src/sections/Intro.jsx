import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { site } from '../data/site.js';
import { projects, countBy } from '../lib/data.js';
import Counter from '../components/Counter.jsx';
import { Rise } from '../components/Reveal.jsx';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

// The statement lights up word by word as you scroll through it.
export default function Intro() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = site.intro.split(' ');
  const places = new Set(projects.map((p) => p.location)).size;
  const years = new Date().getFullYear() - site.founded;

  const stats = [
    { n: projects.length, s: '', label: 'Projects designed' },
    { n: years, s: '', label: 'Years in practice' },
    { n: places, s: '', label: 'Towns and cities' },
    { n: countBy('status', 'ongoing'), s: '', label: 'Under construction now' },
  ];

  return (
    <section className="intro wrap">
      <p className="intro-text" ref={ref}>
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
        ))}
      </p>
      <div className="stats">
        {stats.map((st, i) => (
          <Rise className="stat" key={st.label} delay={i * 0.1}>
            <span className="stat-n"><Counter to={st.n} suffix={st.s} /></span>
            <span className="stat-l">{st.label}</span>
          </Rise>
        ))}
      </div>
    </section>
  );
}
