import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

export function NancyEffectPage() {
  return (
    <>
      <PageHero title="The Nancy Effect™" description="Meet Nancy Luong and explore the treatments listed by Nurse Nancy Medical Aesthetics." />
      <section className="content-section">
        <h2>Explore the clinic</h2>
        <p className="preview-note">Development preview · Nancy’s treatment philosophy and signature approach are pending review.</p>
        <div className="content-actions">
          <Link className="button-link" to="/about">About Nancy</Link>
          <Link to="/treatments">Browse treatments</Link>
        </div>
      </section>
    </>
  );
}
