import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

export function NotFoundPage({ treatment = false }: { treatment?: boolean }) {
  return (
    <>
      <PageHero
        eyebrow="404"
        title={treatment ? 'Treatment not found' : 'Page not found'}
        description="Find your way back to the homepage or browse the treatment catalog."
      />
      <div className="content-section">
        <div className="content-actions">
          <Link className="button-link" to="/treatments">Browse treatments</Link>
          <Link to="/">Go to homepage</Link>
        </div>
      </div>
    </>
  );
}
