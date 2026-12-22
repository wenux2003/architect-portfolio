import { projects } from '../lib/data.js';
import HoverList from '../components/HoverList.jsx';
import { RevealText, Rise } from '../components/Reveal.jsx';

export default function Ongoing() {
  const items = projects.filter((p) => p.status === 'ongoing');
  return (
    <section className="ongoing">
      <div className="wrap">
        <div className="section-head">
          <RevealText as="h2" className="h2" text="On site now" />
          <Rise as="p" className="section-note">
            Projects currently under construction. Ask us about a site visit to see the work in progress.
          </Rise>
        </div>
        <HoverList items={items} dark />
      </div>
    </section>
  );
}
