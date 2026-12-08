import { useEffect } from 'react';

const siteTitle = 'The Nancy Effect™ | Nurse Nancy Medical Aesthetics';

export function PageMetadata({ title, description }: { title?: string; description: string }) {
  useEffect(() => {
    document.title = title ? `${title} | The Nancy Effect™` : siteTitle;
  }, [title]);

  return <meta name="description" content={description} />;
}
