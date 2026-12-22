import Page from '../components/Page.jsx';
import Hero from '../sections/Hero.jsx';
import Intro from '../sections/Intro.jsx';
import Chapters from '../sections/Chapters.jsx';
import Featured from '../sections/Featured.jsx';
import Ongoing from '../sections/Ongoing.jsx';
import { Services, Process } from '../sections/Approach.jsx';
import CTA from '../sections/CTA.jsx';
import { site } from '../data/site.js';

export default function Home() {
  return (
    <Page title={`${site.name} | Architects in Sri Lanka`} label="Home">
      <Hero />
      <Intro />
      <Chapters />
      <Featured />
      <Ongoing />
      <Services />
      <Process />
      <CTA />
    </Page>
  );
}
