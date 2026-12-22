import Page from '../components/Page.jsx';
import { RevealText, Rise, ParallaxImage, RevealImage } from '../components/Reveal.jsx';
import { Services, Process } from '../sections/Approach.jsx';
import CTA from '../sections/CTA.jsx';
import { site } from '../data/site.js';
import { img } from '../lib/img.js';

const principles = [
  {
    title: 'Climate first',
    text: 'Deep roofs, shaded verandas, courtyards and cross ventilation keep buildings cool with less energy.',
    image: 'images/projects/house-attidiya-02.jpg',
  },
  {
    title: 'Honest materials',
    text: 'Brick, stone, timber and clay tile, chosen because they suit the climate, the budget and local skills.',
    image: 'images/projects/hotel-udawalawa-01.jpg',
  },
  {
    title: 'Rooted in place',
    text: 'We keep the trees, follow the slope and frame the views, so each building feels like it was always there.',
    image: 'images/projects/hotel-mirissa-03.jpg',
  },
];

export default function Studio() {
  return (
    <Page title={`Studio | ${site.name}`} label="Studio">
      <header className="phead wrap">
        <RevealText as="h1" className="phead-title" text="A studio in Colombo, working across the island" delay={0.5} stagger={0.06} />
        <Rise as="p" className="phead-text" delay={0.8}>
          Since {site.founded}, {site.name} has designed homes, hotels, offices and public buildings from Jaffna to the south coast.
          We are a small team of architects and designers who stay involved from the first site visit to the handover.
        </Rise>
      </header>

      <ParallaxImage className="studio-hero" src={img('images/projects/house-attidiya-01.jpg')} alt="Courtyard and pool of the House at Attidiya" strength={10} eager />

      <section className="principles wrap">
        <RevealText as="h2" className="h2" text="What guides our work" />
        <div className="principles-grid">
          {principles.map((pr, i) => (
            <article key={pr.title} className="principle">
              <RevealImage src={img(pr.image)} alt="" ratio="4 / 5" delay={i * 0.12} />
              <Rise delay={0.2 + i * 0.12}>
                <h3>{pr.title}</h3>
                <p>{pr.text}</p>
              </Rise>
            </article>
          ))}
        </div>
      </section>

      <section className="team wrap">
        <div className="section-head">
          <RevealText as="h2" className="h2" text="The team" />
          <Rise as="p" className="section-note">Architects, designers and site staff working together in one studio.</Rise>
        </div>
        <ul className="team-grid">
          {site.team.map((m, i) => (
            <Rise as="li" key={m.name} delay={(i % 3) * 0.1} className="member">
              <div className="member-photo" aria-hidden><span>{m.initials}</span></div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </Rise>
          ))}
        </ul>
      </section>

      <Services />
      <Process />
      <CTA />
    </Page>
  );
}
