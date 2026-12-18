import { PageHero } from '../components/PageHero';
import { treatments, type TreatmentCategory, treatmentCategoryLabels } from '../data/treatments';
import { TreatmentCard } from '../components/TreatmentCard';
import { useState } from 'react';

export function TreatmentsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<TreatmentCategory | null>(null);

    const filteredTreatments = selectedCategory
      ? treatments.filter((treatment) => treatment.category === selectedCategory)
      : treatments;

  return (
    <>
      <PageHero title="Treatments" description="Browse the medical aesthetics treatment catalog for Nurse Nancy Medical Aesthetics." />
      <section className="content-section" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading">Treatment catalog</h2>
        {!__STAKEHOLDER_PREVIEW__ && (
          <p className="preview-note">Development preview · Service details and pricing are pending review.</p>
        )}
       <div
          className="treatment-filters"
          role="group"
          aria-label="Filter treatments by category"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            aria-pressed={selectedCategory === null}
          >
            All
          </button>

          {Object.entries(treatmentCategoryLabels).map(([category, label]) => (
            <button
              type="button"
              key={category}
              onClick={() => setSelectedCategory(category as TreatmentCategory)}
              aria-pressed={category === selectedCategory}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="treatment-count" aria-live="polite">
          {filteredTreatments.length}{' '}
          {filteredTreatments.length === 1 ? 'treatment' : 'treatments'} available
        </p>

        {filteredTreatments.length === 0 ? (
          <p>No treatments available in this category.</p>
        ) : (
          <div className="content-grid">
            {filteredTreatments.map((treatment) => (
              <TreatmentCard
                key={treatment.slug}
                treatment={treatment}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
