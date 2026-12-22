import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowIcon } from './Icons.jsx';

export default function Lightbox({ images, index, onClose, onIndex, title }) {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', key);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', key);
      document.documentElement.style.overflow = '';
    };
  }, [open, index, images.length, onClose, onIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photos`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index]}
              alt={`${title}, photo ${index + 1}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.35 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(e, info) => {
                if (info.offset.x < -80) onIndex((index + 1) % images.length);
                if (info.offset.x > 80) onIndex((index - 1 + images.length) % images.length);
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </AnimatePresence>
          <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => onIndex((index - 1 + images.length) % images.length)} aria-label="Previous photo"><ArrowIcon dir="left" /></button>
            <span>{index + 1} / {images.length}</span>
            <button onClick={() => onIndex((index + 1) % images.length)} aria-label="Next photo"><ArrowIcon /></button>
            <button className="lb-close" onClick={onClose}>Close</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
