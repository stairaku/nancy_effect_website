import type { ReactNode } from 'react';

type FAQItemProps = {
  id: string;
  question: string;
  children: ReactNode;
  isOpen: boolean;
  onToggle: (id: string) => void;
};

export function FAQItem({
  id,
  question,
  children,
  isOpen,
  onToggle,
}: FAQItemProps) {
  return (
    <div className="faq-item">
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={isOpen}
          aria-controls={`${id}-answer`}
          onClick={() => onToggle(id)}
        >
          {question}
        </button>
      </h3>

      <div
        id={`${id}-answer`}
        hidden={!isOpen}
      >
        {children}
      </div>
    </div>
  );
}