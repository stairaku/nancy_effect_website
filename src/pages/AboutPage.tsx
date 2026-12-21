import { Link } from 'react-router-dom';
import injectorPhoto from '../assets/images/nancy-injector.JPG';
import { PageMetadata } from '../components/PageMetadata';
import { homeReview } from '../data/homeContent';

export function AboutPage() {
  return (
    <>
      <PageMetadata description="Meet Nancy Luong, founder of Nurse Nancy Medical Aesthetics in New Westminster, BC." />
      <section className="about-intro" aria-labelledby="about-heading">
        <div className="about-intro__grid">
          <div className="about-intro__heading">
            <p className="about-intro__eyebrow">About Me</p>
            <h1 id="about-heading">Nurse Injector Nancy</h1>
          </div>
          <figure className="about-intro__portrait">
            <img src={injectorPhoto} alt="Portrait of the clinic founder" fetchPriority="high" />
            <figcaption>Nancy Luong</figcaption>
          </figure>
          <div className="about-intro__copy content-prose">
            <h2>Nancy Luong{__STAKEHOLDER_PREVIEW__ ? ' | Owner, Injector' : ''}</h2>
            <p>{homeReview?.about.description ?? 'Nancy Luong is the founder of Nurse Nancy Medical Aesthetics in New Westminster, BC.'}</p>
            {__STAKEHOLDER_PREVIEW__ && <p>Our approach focuses on individualized aesthetic treatment planning and skin health.</p>}
            <Link className="button-link" to="/contact">Contact the clinic</Link>
          </div>
        </div>
      </section>
      <section className="content-section content-prose">
        <h2>Meet the Team</h2>
        {__STAKEHOLDER_PREVIEW__ ? (
          <>
            <p><strong>Nancy Luong</strong> — Owner, Injector</p>
            <p><strong>Jessica Singh, NP(F)</strong> — Medical Director</p>
            <p><strong>Lauren Loh</strong> — Patient Coordinator</p>
            <p><em>Team roles and biographies are pending Nancy’s confirmation before publication.</em></p>
          </>
        ) : (
          <p className="preview-note">Development preview · Team biographies, roles and portraits are pending approval.</p>
        )}
      </section>
    </>
  );
}
