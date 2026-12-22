import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1];

// Words slide up out of a mask, one after another.
export function RevealText({ text, as: Tag = 'h2', className = '', delay = 0, stagger = 0.06, show, once = true }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  const M = motion[Tag];
  const trigger = show === undefined
    ? { whileInView: 'show', viewport: { once, amount: 0.2 } }
    : { animate: show ? 'show' : 'hide' };
  return (
    <M className={`reveal-text ${className}`} aria-label={text} initial="hide" {...trigger}>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <span className="rt-mask">
            <motion.span
              className="rt-word"
              variants={{
                hide: { y: reduce ? 0 : '110%', opacity: reduce ? 0 : 1 },
                show: { y: 0, opacity: 1, transition: { duration: 1, ease, delay: delay + i * stagger } },
              }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </M>
  );
}

// Image is uncovered from the bottom while it settles from a slight zoom.
export function RevealImage({ src, alt = '', className = '', ratio, delay = 0, children, ...rest }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`reveal-image ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.2, ease, delay }}
      {...rest}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={reduce ? false : { scale: 1.25 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.6, ease, delay }}
      />
      {children}
    </motion.div>
  );
}

// Simple rise-in for paragraphs and small groups.
export function Rise({ children, delay = 0, className = '', as = 'div', y = 40 }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </M>
  );
}

// Image that drifts slower than the page while you scroll.
export function ParallaxImage({ src, alt = '', className = '', strength = 12, eager }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);
  return (
    <div ref={ref} className={`parallax ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        style={reduce ? undefined : { y, scale: 1 + strength / 50 }}
      />
    </div>
  );
}
