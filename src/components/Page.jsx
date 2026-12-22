import { motion } from 'motion/react';
import Footer from './Footer.jsx';

const ease = [0.76, 0, 0.24, 1];

// Wraps every page: adds the curtain wipe between pages and the footer.
export default function Page({ children, title, label }) {
  if (title) document.title = title;
  return (
    <>
      <main className="page">{children}</main>
      <Footer />
      {/* Curtain leaving the screen when a page opens */}
      <motion.div
        className="curtain"
        aria-hidden
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.8, ease, delay: 0.1 } }}
        exit={{ scaleY: 0 }}
        style={{ originY: 0 }}
      >
        {label && (
          <motion.span
            className="curtain-label"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            {label}
          </motion.span>
        )}
      </motion.div>
      {/* Curtain covering the screen when a page closes */}
      <motion.div
        className="curtain"
        aria-hidden
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.6, ease } }}
        style={{ originY: 1 }}
      />
    </>
  );
}
