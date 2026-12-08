import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the clinic"
        title="Meet Nancy Luong"
        description={__STAKEHOLDER_PREVIEW__
          ? "Meet Nancy Luong, owner and nurse injector at Nancy’s Medical Aesthetics."
          : "Nancy Luong is the founder of Nurse Nancy Medical Aesthetics in New Westminster, BC."}
      />
      <section className="content-section">
        {__STAKEHOLDER_PREVIEW__ ? (
          <div className="content-prose">
            <h2>Nancy’s Medical Aesthetics</h2>
            <p>Our approach focuses on individualized aesthetic treatment planning and skin health.</p>
            <h3>Meet the Team</h3>
            <p><strong>Nancy Luong</strong> — Owner, Injector</p>
            <p><strong>Jessica Singh, NP(F)</strong> — Medical Director</p>
            <p><strong>Lauren Loh</strong> — Patient Coordinator</p>
            <p><em>Team roles and biographies are pending Nancy’s confirmation before publication.</em></p>
          </div>
        ) : (
          <>
            <h2>Meet the team</h2>
            <p className="preview-note">Development preview · Team biographies, roles and portraits are pending approval.</p>
          </>
        )}
        <div className="content-actions"><Link className="button-link" to="/contact">Contact the clinic</Link></div>
      </section>
    </>
  );
}
