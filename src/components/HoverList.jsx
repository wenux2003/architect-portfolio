import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { img } from '../lib/img.js';
import { categoryLabel, statusLabel } from '../lib/data.js';
import { ArrowIcon } from './Icons.jsx';

// A list of projects. On desktop, a photo follows the pointer over each row.
export default function HoverList({ items, dark = false, showStatus = false }) {
  const ref = useRef(null);
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 28 });
  const sy = useSpring(y, { stiffness: 220, damping: 28 });
  const rot = useSpring(0, { stiffness: 200, damping: 20 });
  const lastX = useRef(0);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
    rot.set(Math.max(-8, Math.min(8, (e.clientX - lastX.current) * 0.6)));
    lastX.current = e.clientX;
  };

  return (
    <div className={`hlist ${dark ? 'hlist--dark' : ''}`} ref={ref} onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      {items.map((p) => (
        <Link
          key={p.slug}
          to={`/projects/${p.slug}`}
          className={`hlist-row ${active && active !== p.slug ? 'is-dim' : ''}`}
          onPointerEnter={() => setActive(p.slug)}
        >
          <span className="hlist-title">{p.title}</span>
          <span className="hlist-meta">{p.location.replace(', Sri Lanka', '')}</span>
          <span className="hlist-meta">{showStatus ? statusLabel(p.status) : categoryLabel(p.category)}</span>
          <span className="hlist-arrow"><ArrowIcon dir="ne" /></span>
        </Link>
      ))}
      <motion.div className="hlist-preview" style={{ x: sx, y: sy, rotate: rot }} aria-hidden>
        <AnimatePresence>
          {active && (
            <motion.img
              key={active}
              src={img(items.find((p) => p.slug === active).cover)}
              alt=""
              initial={{ opacity: 0, scale: 0.85, clipPath: 'inset(15% 15% 15% 15%)' }}
              animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
