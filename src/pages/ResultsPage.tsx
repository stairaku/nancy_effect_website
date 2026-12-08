import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

export function ResultsPage() {
  return (
    <>
      <PageHero title="Results" description="The results gallery for Nurse Nancy Medical Aesthetics is being prepared." />
      <section className="content-section">
        <h2>Patient gallery</h2>
        <p className="preview-note">Development preview · Patient photography and publication consent are pending approval.</p>
        <div className="content-actions"><Link className="button-link" to="/treatments">Browse treatments</Link></div>
      </section>
    </>
  );
}
