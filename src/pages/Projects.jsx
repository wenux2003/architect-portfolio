import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import Page from '../components/Page.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import HoverList from '../components/HoverList.jsx';
import { RevealText, Rise } from '../components/Reveal.jsx';
import CTA from '../sections/CTA.jsx';
import { projects, categories, statuses } from '../lib/data.js';
import { site } from '../data/site.js';

// Repeating rhythm of card sizes in the grid
const SIZES = ['card--wide', '', '', '', 'card--tall', '', 'card--wide', ''];

function Chips({ label, value, options, onChange }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} className={`chip ${value === o.id ? 'is-on' : ''}`} onClick={() => onChange(o.id)} aria-pressed={value === o.id}>
          {value === o.id && <motion.span layoutId={`chip-${label}`} className="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
          <span className="chip-text">{o.label}</span>
          <sup>{o.count}</sup>
        </button>
      ))}
    </div>
  );
}

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const type = params.get('type') || 'all';
  const status = params.get('status') || 'all';
  const [view, setView] = useState('grid');

  const set = (key, val) => {
    const next = new URLSearchParams(params);
    val === 'all' ? next.delete(key) : next.set(key, val);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const typeOptions = [
    { id: 'all', label: 'All', count: projects.filter((p) => status === 'all' || p.status === status).length },
    ...Object.entries(categories).map(([id, c]) => ({
      id, label: c.short, count: projects.filter((p) => p.category === id && (status === 'all' || p.status === status)).length,
    })),
  ];
  const statusOptions = [
    { id: 'all', label: 'Any stage', count: projects.filter((p) => type === 'all' || p.category === type).length },
    ...Object.entries(statuses).map(([id, label]) => ({
      id, label, count: projects.filter((p) => p.status === id && (type === 'all' || p.category === type)).length,
    })),
  ];

  const list = useMemo(
    () => projects.filter((p) => (type === 'all' || p.category === type) && (status === 'all' || p.status === status)),
    [type, status]
  );

  return (
    <Page title={`Projects | ${site.name}`} label="Projects">
      <header className="phead wrap">
        <RevealText as="h1" className="phead-title" text="Projects" delay={0.5} />
        <Rise as="p" className="phead-text" delay={0.7}>
          Houses, hotels, offices and public buildings, built and in progress across Sri Lanka. Filter by type or by stage.
        </Rise>
      </header>

      <div className="filters wrap">
        <LayoutGroup>
          <Chips label="type" value={type} options={typeOptions} onChange={(v) => set('type', v)} />
          <Chips label="stage" value={status} options={statusOptions} onChange={(v) => set('status', v)} />
        </LayoutGroup>
        <div className="view-toggle" role="group" aria-label="View">
          <button className={view === 'grid' ? 'is-on' : ''} onClick={() => setView('grid')} aria-pressed={view === 'grid'}>Grid</button>
          <button className={view === 'list' ? 'is-on' : ''} onClick={() => setView('list')} aria-pressed={view === 'list'}>List</button>
        </div>
      </div>

      <section className="wrap results">
        <p className="results-count" aria-live="polite">{list.length} {list.length === 1 ? 'project' : 'projects'}</p>
        {list.length === 0 && (
          <div className="empty">
            <p>No projects match these filters yet.</p>
            <button className="btn btn--line" onClick={() => setParams({}, { replace: true })}>Show all projects</button>
          </div>
        )}
        {view === 'grid' ? (
          <motion.div layout className="grid">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.div
                  key={p.slug}
                  layout
                  className={`grid-item ${SIZES[i % SIZES.length]}`}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 8) * 0.04 }}
                >
                  <ProjectCard project={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <HoverList items={list} showStatus />
        )}
      </section>
      <CTA title="Planning something similar? Let’s talk." />
    </Page>
  );
}
