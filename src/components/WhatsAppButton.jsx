import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { site } from '../data/site.js';
import { WhatsAppIcon } from './Icons.jsx';

export default function WhatsAppButton() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 500));
  const text = encodeURIComponent(`Hello ${site.name}, I would like to discuss a project.`);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          className="wa"
          href={`https://wa.me/${site.contact.whatsapp}?text=${text}`}
          target="_blank"
          rel="noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Chat with us on WhatsApp"
        >
          <span className="wa-label">Chat with us</span>
          <span className="wa-icon"><WhatsAppIcon /></span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
