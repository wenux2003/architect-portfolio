import { Link } from 'react-router-dom';
import { site } from '../data/site.js';
import { RevealText, Rise } from '../components/Reveal.jsx';
import Magnetic from '../components/Magnetic.jsx';
import { ArrowIcon, WhatsAppIcon } from '../components/Icons.jsx';

export default function CTA({ title = 'Have a site in mind? Let’s talk about it.' }) {
  return (
    <section className="cta">
      <div className="wrap">
        <RevealText as="h2" className="cta-title" text={title} stagger={0.05} />
        <Rise className="cta-actions" delay={0.2}>
          <Magnetic>
            <Link to="/contact" className="btn btn--brass btn--big">Start a project <ArrowIcon /></Link>
          </Magnetic>
          <a className="btn btn--line-light btn--big" href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={20} /> WhatsApp us
          </a>
        </Rise>
      </div>
    </section>
  );
}
