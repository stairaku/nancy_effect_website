import { Link } from 'react-router-dom';
import injectorPhoto from '../assets/images/nancy-injector.JPG';
import { PageMetadata } from '../components/PageMetadata';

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
            <h2>Nancy Luong{__STAKEHOLDER_PREVIEW__ ? ' | Founder & Nurse Injector' : ''}</h2>
            {__STAKEHOLDER_PREVIEW__ ? (
              <>
                <p>Nancy Luong is the passionate founder of Nurse Nancy Medical Aesthetics and the creator of The Nancy Effect™ — a philosophy that brings together medical aesthetics, personalized care, and a deep appreciation for individual beauty. Her vision is to help each person feel confident, empowered, and authentically beautiful, inside and out.</p>
                <p>With a genuine passion for aesthetic medicine and a commitment to continuous learning, Nancy combines her knowledge of aesthetic treatments with an artistic eye and a thoughtful, individualized approach to care. She believes that every face tells a unique story, and that beauty should never be defined by a one-size-fits-all standard.</p>
                <p>For Nancy, the journey begins with listening. Understanding your concerns, aspirations, and what feeling beautiful means to you is at the heart of her approach. She recognizes how meaningful it can be to feel comfortable in your own skin and how closely our outward appearance can be connected to our inner sense of confidence.</p>
                <p>Her philosophy is not about changing who you are, but about celebrating your individuality, enhancing your natural beauty, and helping you feel more connected to the best version of yourself.</p>
                <p>Through personalized care, genuine compassion, and attention to detail, Nancy strives to create a welcoming space where you feel heard, understood, and empowered throughout your aesthetic journey.</p>
                <p className="about-intro__philosophy">Because beauty is not just about how you look. It’s about how you feel.</p>
              </>
            ) : (
              <p>Nancy Luong is the founder of Nurse Nancy Medical Aesthetics in New Westminster, BC.</p>
            )}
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
