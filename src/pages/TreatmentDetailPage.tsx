import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageMetadata } from '../components/PageMetadata';
import { FAQItem } from '../components/FAQItem';
import { BookingPolicies } from '../components/BookingPolicies';
import { BookingCallToAction } from '../components/BookingCallToAction';
import { treatmentCategoryLabels, treatments, type Treatment } from '../data/treatments';
import { treatmentDetails } from '../data/treatmentDetails';
import { NotFoundPage } from './NotFoundPage';
import './TreatmentDetailPage.css';

const heroImages = import.meta.glob<string>('../assets/images/treatment-details-background.jpg', { eager: true, query: '?url', import: 'default' });
const heroBackground = heroImages['../assets/images/treatment-details-background.jpg'];

function TreatmentContent({ treatment }: { treatment: Treatment }) {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  const details = treatmentDetails[treatment.slug];
  const review = treatment.review;
  return (
    <>
      <PageMetadata title={treatment.title} description={`Booking and contact information for ${treatment.title} at Nurse Nancy Medical Aesthetics.`} />
      <section className="treatment-hero" style={heroBackground ? { backgroundImage: `url("${heroBackground}")`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" } : undefined}>
        <p className="content-eyebrow">{treatmentCategoryLabels[treatment.category]}</p>
        <h1>{treatment.title}</h1>
        <Link className="button-link" to="/book">Book Now</Link>
      </section>
      <section className="content-section treatment-overview">
        <div className="content-prose">
          <h2>{details?.heading ?? `About ${treatment.title}`}</h2>
          {review ? <p>{review.description}</p> : <p>Contact the clinic to discuss this treatment and whether it is suitable for you.</p>}
          {details?.extraDescription && <p>{details.extraDescription}</p>}
          {__STAKEHOLDER_PREVIEW__ && <div className="treatment-areas">
            <h2>Treatment Areas</h2>
            {details?.areas?.length ? <ul>{details.areas.map(area => <li key={area}>{area}</li>)}</ul> : <p className="preview-note">Treatment areas pending clinic review.</p>}
          </div>}
          <Link to="/treatments">Back to All Treatments</Link>
        </div>
        <aside className="treatment-facts content-prose">
          <h2>Service Details</h2>
          {review && <dl className="service-facts">
            <div><dt>Duration</dt><dd>{review.duration}</dd></div>
            <div><dt>Downtime</dt><dd>{review.downtime}</dd></div>
            <div><dt>Pricing</dt><dd>{review.pricing}</dd></div>
          </dl>}
          <Link className="button-link" to="/book">Book Now</Link>
        </aside>
      </section>
      {__STAKEHOLDER_PREVIEW__ && <>
        <section className="treatment-results">
          <div className="content-section treatment-split">
            {details?.resultImage ? <img src={details.resultImage} alt={`Before and after photographs for ${treatment.title}`} loading="lazy" decoding="async" /> : <div className="preview-note">Patient photographs pending approval.</div>}
            <div className="content-prose">
              <h2>Before &amp; After {treatment.title}</h2>
              {details?.resultDescription && <p>{details.resultDescription}</p>}
              <p className="preview-note">Individual results vary. Patient consent and clinical copy must be confirmed before publication.</p>
              <Link className="button-link" to="/book">Book Now</Link>
            </div>
          </div>
        </section>
        <section className="content-section treatment-split treatment-faq">
          <h2>{treatment.title}: Frequently Asked Questions</h2>
          <div>
            {details?.faqs?.length ? details.faqs.map(({ question, answer }, index) => {
              const id = `${treatment.slug}-faq-${index}`;
              return <FAQItem key={id} id={id} question={question} isOpen={openQuestion === id} onToggle={value => setOpenQuestion(current => current === value ? null : value)}><p>{answer}</p></FAQItem>;
            }) : <p className="preview-note">Treatment-specific questions and answers pending clinic review.</p>}
          </div>
        </section>
        <BookingPolicies />
      </>}
      <BookingCallToAction title={details?.bookingTitle} />
    </>
  );
}

export function TreatmentDetailPage() {
  const { slug } = useParams();
  const treatment = treatments.find(item => item.slug === slug);
  if (!treatment) return <NotFoundPage treatment />;
  return <TreatmentContent key={treatment.slug} treatment={treatment} />;
}
