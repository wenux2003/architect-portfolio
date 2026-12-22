import { useEffect, useState } from 'react';
import { motion, animate } from 'motion/react';
import { site } from '../data/site.js';

// First-visit intro: the name rises, a line is drawn, then the panel lifts away.
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const c = animate(0, 100, {
      duration: 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    });
    return () => c.stop();
  }, [onDone]);

  return (
    <motion.div
      className="preloader"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader-name">
        {site.name.split('').map((ch, i) => (
          <span className="rt-mask" key={i}>
            <motion.span
              className="rt-word"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.035, ease: [0.22, 1, 0.36, 1] }}
            >
              {ch === ' ' ? '\u00a0' : ch}
            </motion.span>
          </span>
        ))}
      </div>
      <div className="preloader-line">
        <motion.i style={{ scaleX: count / 100 }} />
      </div>
      <div className="preloader-meta">
        <span>{site.descriptor}</span>
        <span>{String(count).padStart(3, '0')}</span>
      </div>
    </motion.div>
  );
}
