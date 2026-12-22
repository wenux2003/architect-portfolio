import { Link } from 'react-router-dom';
import Page from '../components/Page.jsx';
import { site } from '../data/site.js';

export default function NotFound() {
  return (
    <Page title={`Page not found | ${site.name}`}>
      <section className="notfound wrap">
        <h1 className="phead-title">This page does not exist</h1>
        <p className="phead-text">The link may be old, or the project may have moved.</p>
        <Link to="/projects" className="btn btn--dark">Browse all projects</Link>
      </section>
    </Page>
  );
}
