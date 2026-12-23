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
            <h2>Nancy Luong{__STAKEHOLDER_PREVIEW__ ? ' | Founder, Nurse Injector & Advanced Laser Technician' : ''}</h2>
            {__STAKEHOLDER_PREVIEW__ ? (
              <>
                <p>Nancy Luong is the founder of Nancy’s Medical Aesthetics and the creator of The Nancy Effect™ Laser Lift. Her practice brings together clinical experience, an artistic eye, and a deeply personal approach to care. Her vision is to help each person feel confident, empowered, and comfortable in their own skin.</p>
                <p>A nurse since 2011, Nancy spent 12 years working in community mental health and addictions before transitioning into medical aesthetics in 2023. Those years shaped the heart of her practice: listening with compassion, building trust, and understanding the person behind every concern.</p>
                <p>For Nancy, every consultation begins with getting to know you. She takes time to understand what you are noticing, what you hope to achieve, and what feeling beautiful means to you. That conversation guides a treatment plan that respects your individuality and helps you understand what is realistically achievable.</p>
                <p>Her approach centres on skin quality, facial harmony, and thoughtful enhancement. She values honest conversations about which treatments may be worthwhile and when a lighter approach is appropriate. Helping clients feel informed and comfortable with their decisions is an essential part of her care.</p>
                <p>As the creator of The Nancy Effect™ Laser Lift, Nancy brings her skin-first philosophy into a personalized approach to advanced laser treatments. She continues to invest in education and hands-on training, refining her knowledge and techniques as her practice grows.</p>
                <p>What she values most is the relationship built along the way. From the first consultation through treatment and follow-up, Nancy strives to create a welcoming space where questions are encouraged and concerns are taken seriously.</p>
                <p>Her work is guided by a simple belief: feeling beautiful is deeply personal. The most meaningful results honour your individuality and help you feel more at ease being yourself.</p>
                <p className="about-intro__philosophy">Because beauty is about how you feel, too.</p>
              </>
            ) : (
              <p>Nancy Luong is the founder of Nurse Nancy Medical Aesthetics in New Westminster, BC.</p>
            )}
            <Link className="button-link" to="/contact">Contact the Clinic</Link>
          </div>
        </div>
      </section>
      {__STAKEHOLDER_PREVIEW__ && (
        <section className="about-story" aria-labelledby="about-story-heading">
          <div className={storyMain ? 'content-section about-story__grid' : 'content-section'}>
            <div className="about-story__copy content-prose">
              <p className="content-eyebrow">Her Story</p>
              <h2 id="about-story-heading">How It All Started</h2>
              <p>Before founding Nancy's Medical Aesthetics, Nancy spent 12 years working in community mental health and addictions. That chapter shaped how she cares for people: listening closely, building trust, and recognizing how much someone’s story matters.</p>
              <p>When she transitioned into medical aesthetics in 2023, she brought that same compassion into a new area of nursing.</p>
              <p>Her initial passion was lip enhancement. She was drawn to the precision and artistry involved in creating beautiful lips that complemented each person’s features. As her experience grew, so did her curiosity about facial anatomy, proportion, and the relationship between individual features.</p>
              <p>That curiosity gradually expanded her focus from the lips to the face as a whole. She developed a deeper appreciation for how facial balance and skin quality work together. Further education in injectables and advanced laser treatments gave her more ways to personalize care around each client's concerns.</p>
              <p>Her journey has also been personal. Having experienced her own aesthetic transformation, Nancy understands the emotions that can come with seeking treatment. She appreciates how meaningful a thoughtful change can feel, and how much trust it takes to place your face in someone else’s hands.</p>
              <p>Building her own practice has brought another kind of growth. Alongside developing her clinical skills, Nancy has navigated the responsibility and challenges of becoming a business owner. The personal growth happening behind the scenes has helped her become more intentional about the practitioner she wants to be.</p>
              <p>That means making room for meaningful conversations. Taking time to assess carefully. Offering honest recommendations and helping clients understand what is realistically achievable.</p>
              <p>These experiences helped shape The Nancy Effect™ Laser Lift and the skin-first philosophy at the heart of her practice. Each treatment plan reflects the individual receiving it, with careful consideration of their features, goals, and comfort.</p>
              <p>What began as a passion for lip enhancement has grown into something deeply meaningful to Nancy: a practice where clinical care, artistry, and human connection come together.</p>
              <p>Her hope is that every client leaves feeling cared for, informed, and more confident in their own skin.</p>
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
          </>
        ) : (
          <p className="preview-note">Development preview · Team biographies, roles and portraits are pending approval.</p>
        )}
      </section>
      <section className="content-section about-booking" aria-labelledby="about-booking-heading">
        <img className="about-booking__photo" src={clinicPhoto} alt="Treatment room at Nurse Nancy Medical Aesthetics" loading="lazy" decoding="async" />
        <div className="about-booking__copy content-prose">
          <h2 id="about-booking-heading">Ready for a Nurse's Touch?</h2>
          <p>Experience a thoughtful, personalized approach to medical aesthetics, where your comfort, confidence, and individual beauty come first. Together, let's work towards natural-looking results that help you feel like the best version of yourself.</p>
          <Link className="button-link" to="/book">Book Now</Link>
        </div>
      </section>
    </>
  );
}
