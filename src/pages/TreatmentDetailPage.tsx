import { Link, useParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { TreatmentBookingInfo } from '../components/TreatmentBookingInfo';
import { treatmentCategoryLabels, treatments } from '../data/treatments';
import { NotFoundPage } from './NotFoundPage';

export function TreatmentDetailPage() {
  const { slug } = useParams();
  const treatment = treatments.find((item) => item.slug === slug);
  if (!treatment) return <NotFoundPage treatment />;

  return (
    <>
      <PageHero
        eyebrow={treatmentCategoryLabels[treatment.category]}
        title={treatment.title}
        description={`Booking and contact information for ${treatment.title} at Nurse Nancy Medical Aesthetics.`}
      />
      <section className="content-section">
        <h2>Service information</h2>
        {treatment.review ? (
          <>
            <p>{treatment.review.description}</p>
            <dl className="service-facts">
              <div><dt>Duration</dt><dd>{treatment.review.duration}</dd></div>
              <div><dt>Downtime</dt><dd>{treatment.review.downtime}</dd></div>
              <div><dt>Pricing</dt><dd>{treatment.review.pricing}</dd></div>
            </dl>
          </>
        ) : (
          <p className="preview-note">Development preview · Treatment descriptions, duration, downtime and pricing are pending clinical review.</p>
        )}
        <Link to="/treatments">Back to all treatments</Link>
      </section>
      <TreatmentBookingInfo />
    </>
  );
}
