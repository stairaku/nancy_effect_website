import { Link } from 'react-router-dom';
import { HeroMedia } from './HeroMedia';
import './Hero.css';

type HeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; to: string };
};

export function Hero({ eyebrow, title, description, action }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero__content">
        {eyebrow && <p className="hero__eyebrow">{eyebrow}</p>}
        <h1 className="hero__title">{title}</h1>
        {description && <p className="hero__description">{description}</p>}
        {action && (
          <div className="content-actions">
            <Link className="button-link" to={action.to}>{action.label}</Link>
            <Link className="button-link hero__secondary" to="/treatments">Explore Treatments</Link>
          </div>
        )}
      </div>
      <HeroMedia />
    </section>
  );
}
