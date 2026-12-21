import { PageMetadata } from './PageMetadata';
import './PageHero.css';

type PageHeroProps = {
  eyebrow?: string;
  className?: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description, className }: PageHeroProps) {
  return (
    <section className={className ? `page-hero ${className}` : "page-hero"}>
      <PageMetadata title={title} description={description} />
      <div className="page-hero__inner">
        {eyebrow && <p className="page-hero__eyebrow">{eyebrow}</p>}
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__description">{description}</p>
      </div>
    </section>
  );
}
