import injectorPhoto from '../assets/images/nancy-injector.JPG';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { PageMetadata } from '../components/PageMetadata';
import { clinicContact } from '../data/clinicContact';
import { homeReview, homeTreatmentFeatures } from '../data/homeContent';

export function HomePage() {
  const description = 'Explore treatments and contact Nurse Nancy Medical Aesthetics in New Westminster, BC.';

  return (
    <>
      <PageMetadata description={description} />
      <Hero
        eyebrow="The Nancy Effect™"
        title={homeReview?.hero.headline ?? "Nurse Nancy Medical Aesthetics"}
        description={homeReview?.hero.description ?? "Medical aesthetics in New Westminster, BC."}
        action={{ label: 'Booking information', to: '/book' }}
      />
      <section className="content-section">
        <h2>Explore Our Treatments</h2>
        <div className="content-grid">
          {homeTreatmentFeatures.map(({ slug, title }) => (
            <article className="content-card" key={slug}>
              <h3>{title}</h3>
              {homeReview && <p>{homeReview.featureDescriptions[slug]}</p>}
            </article>
          ))}
        </div>
        <div className="content-actions">
          <Link className="button-link" to="/treatments">Browse all treatments</Link>
        </div>
      </section>
      <section className="content-section home-founder" aria-labelledby="home-founder-heading">
        <img className="home-founder__portrait" src={injectorPhoto} alt="Portrait of the clinic founder" loading="lazy" decoding="async" />
        <div className="home-founder__copy">
          <p className="content-eyebrow">{homeReview?.about.eyebrow ?? "About the clinic"}</p>
          <h2 id="home-founder-heading">{homeReview?.about.headline ?? "Meet Your Nurse Injector"}</h2>
          <p>{homeReview?.about.description ?? "Meet Nancy Luong, founder of Nurse Nancy Medical Aesthetics."}</p>
          <Link className="button-link" to="/about">More about Nancy <span aria-hidden="true"> →</span></Link>
        </div>
      </section>
      {homeReview && (
        <section className="content-section">
          <p className="content-eyebrow">{homeReview.testimonials.eyebrow}</p>
          <h2>{homeReview.testimonials.headline}</h2>
          <p className="preview-note">Client reviews will be added after verifying the original testimonials.</p>
        </section>
      )}
      <section className="content-section">
        <h2>{homeReview ? "Getting Here" : "Visit the clinic"}</h2>
        <address>{clinicContact.address}</address>
        {homeReview && (
          <>
            <p>{homeReview.location.driving}</p>
            <p>{homeReview.location.transit}</p>
          </>
        )}
        <Link to="/contact">Contact and location details</Link>
      </section>
      {homeReview && (
        <section className="content-section">
          <h2>{homeReview.closing.headline}</h2>
          <p>{homeReview.closing.description}</p>
          <Link to="/contact">Contact Nancy</Link>
        </section>
      )}
    </>
  );
}
