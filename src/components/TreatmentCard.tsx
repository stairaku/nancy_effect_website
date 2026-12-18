import type { Treatment } from '../data/treatments';
import { Link } from 'react-router-dom';
import { treatmentCategoryLabels } from '../data/treatments';


type TreatmentCardProps = {
  treatment: Treatment;
};

export function TreatmentCard({ treatment }: TreatmentCardProps) {
  return (
    <article className="content-card">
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
  );
}