import injectorPhoto from '../assets/images/nancy-injector.JPG';
import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { PageMetadata } from '../components/PageMetadata';
import { clinicContact } from '../data/clinicContact';
import { homeReview, homeTreatmentFeatures } from '../data/homeContent';

const treatmentPhotos = import.meta.glob<string>('../assets/images/*.webp', { eager: true, query: '?url', import: 'default' });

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
      <section className="content-section home-treatments" aria-labelledby="home-treatments-heading">
        <div className="home-treatments__heading">
          <h2 id="home-treatments-heading">Explore Our Treatments</h2>
          <Link className="button-link" to="/treatments">See all treatments →</Link>
        </div>
        <div className="home-treatments__grid">
          {homeTreatmentFeatures.map(({ slug, title, links }) => (
            <article className="home-treatments__item" key={slug}>
              {treatmentPhotos[`../assets/images/${slug}.webp`] && (
                <img src={treatmentPhotos[`../assets/images/${slug}.webp`]} alt="" width="600" height="600" loading="lazy" decoding="async" />
              )}
              <h3>{title}</h3>
              {homeReview && <p>{homeReview.featureDescriptions[slug]}</p>}
              <div className="home-treatments__links">
                {links.map(link => (
                  <Link key={link.slug} to={`/treatments/${link.slug}`}>{link.label}</Link>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="home-treatments__note">Illustrative imagery; not actual patient results.</p>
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
