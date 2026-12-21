import { Link } from 'react-router-dom';
import injectorPhoto from '../assets/images/nancy-injector.JPG';
import clinicPhoto from '../assets/images/clinic001.JPG';
import { PageMetadata } from '../components/PageMetadata';

const storyPhotos = import.meta.glob<string>(['../assets/images/nancy-story-*.JPG', '../assets/images/nancy-story-*.jpg'], { eager: true, query: '?url', import: 'default' });
const storyMain = storyPhotos['../assets/images/nancy-story-laser.jpg'];
const storyDetail = storyPhotos['../assets/images/nancy-story-treatment.JPG'];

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
      {__STAKEHOLDER_PREVIEW__ && (
        <section className="about-story" aria-labelledby="about-story-heading">
          <div className={storyMain ? 'content-section about-story__grid' : 'content-section'}>
            <div className="about-story__copy content-prose">
              <p className="content-eyebrow">Her Story</p>
              <h2 id="about-story-heading">How It All Started</h2>
              <p>Nancy’s journey into medical aesthetics began with a genuine fascination for the art of enhancing natural beauty. What started as a passion for lip enhancement through dermal fillers soon evolved into a deeper appreciation for facial anatomy, balance, and the intricate relationship between aesthetics and confidence.</p>
              <p>Driven by curiosity and a commitment to continuous learning, Nancy pursued further education and training, expanding her expertise beyond dermal fillers to include neuromodulators and advanced laser treatments. Throughout this journey, she developed a philosophy centered on harmony — understanding how the lips, facial features, and skin complement one another to create a naturally balanced and cohesive appearance.</p>
              <p>Her passion for aesthetics, however, extends beyond her professional experience. Having undergone her own personal transformation, Nancy understands firsthand how meaningful it can be when one's outward appearance begins to reflect the person they feel they are within.</p>
              <p>For Nancy, aesthetic treatments have never been about becoming someone else. They are about embracing individuality, celebrating authentic beauty, and thoughtfully enhancing the features that make each person unique.</p>
              <p>This personal and professional journey lies at the heart of The Nancy Effect™ — her belief that the most meaningful transformations are those that help individuals feel more like themselves: confident, authentic, and beautiful, both inside and out.</p>
            </div>
            {storyMain && (
              <div className="about-story__photos">
                <img className="about-story__main" src={storyMain} alt="Nancy working with laser equipment" loading="lazy" decoding="async" />
                {storyDetail && <img className="about-story__detail" src={storyDetail} alt="Nancy performing an aesthetic treatment" loading="lazy" decoding="async" />}
              </div>
            )}
          </div>
        </section>
      )}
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
      <section className="content-section about-booking" aria-labelledby="about-booking-heading">
        <img className="about-booking__photo" src={clinicPhoto} alt="Treatment room at Nurse Nancy Medical Aesthetics" loading="lazy" decoding="async" />
        <div className="about-booking__copy content-prose">
          <h2 id="about-booking-heading">Ready for a Nurse’s Touch?</h2>
          <p>Experience a thoughtful, personalized approach to medical aesthetics, where your comfort, confidence, and individual beauty come first. Together, let’s work towards natural-looking results that help you feel like the best version of yourself.</p>
          <Link className="button-link" to="/book">Book Now</Link>
        </div>
      </section>
    </>
  );
}
