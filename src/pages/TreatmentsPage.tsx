import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { treatmentCategoryLabels, treatments } from '../data/treatments';

export function TreatmentsPage() {
  return (
    <>
      <PageHero title="Treatments" description="Browse the medical aesthetics treatment catalog for Nurse Nancy Medical Aesthetics." />
      <section className="content-section" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading">Treatment catalog</h2>
        {!__STAKEHOLDER_PREVIEW__ && (
          <p className="preview-note">Development preview · Service details and pricing are pending review.</p>
        )}
        {/* REACT_LEARNING: Add useState category filtering here and extract the inline cards into a typed TreatmentCard. */}
        {/* REACT_LEARNING: Add supporting hooks only where the reserved features need them. */}
        <div className="content-grid">
          {treatments.map((treatment) => (
            <article className="content-card" key={treatment.slug}>
              <p className="content-eyebrow">{treatmentCategoryLabels[treatment.category]}</p>
              <h3>{treatment.title}</h3>
              {treatment.review && (
                <>
                  <p>{treatment.review.description}</p>
                  <p><strong>Pricing:</strong> {treatment.review.pricing}</p>
                </>
              )}
              <Link to={`/treatments/${treatment.slug}`}>Explore {treatment.title}</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
