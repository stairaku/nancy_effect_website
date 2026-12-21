import { useState } from 'react';
import { FAQItem } from '../components/FAQItem';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

import { migratedFAQs } from '../data/treatmentFAQs';

export function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);
  function toggleQuestion(id: string) {
    setOpenQuestion(current => current === id ? null : id);
  }
  return (
    <>
      <PageHero title="Frequently asked questions" description="Find booking and clinic information for Nurse Nancy Medical Aesthetics." />
      <section className="content-section content-section--narrow">
        <div className="faq-group">
          <h2>Appointments and treatments</h2>
          <FAQItem id="appointment" question="How do I ask about an appointment?" isOpen={openQuestion === 'appointment'} onToggle={toggleQuestion}>
            <p>See <Link to="/book">booking information</Link> for the clinic's contact options.</p>
          </FAQItem>
          <FAQItem id="treatments" question="Where can I find the treatment list?" isOpen={openQuestion === 'treatments'} onToggle={toggleQuestion}>
            <p>Browse the <Link to="/treatments">treatment catalog</Link>.</p>
          </FAQItem>
          <FAQItem id="location" question="Where is the clinic?" isOpen={openQuestion === 'location'} onToggle={toggleQuestion}>
            <p>See the address and contact options on the <Link to="/contact">contact page</Link>.</p>
          </FAQItem>
        </div>
        {migratedFAQs.map(({ topic, items }, topicIndex) => (
          <div className="faq-group" key={topic}>
            <h2>{topic}</h2>
            {items.map(([question, answer], questionIndex) => {
              const id = 'faq-' + topicIndex + '-' + questionIndex;
              return (
                <FAQItem key={id} id={id} question={question} isOpen={openQuestion === id} onToggle={toggleQuestion}>
                  <p>{answer}</p>
                </FAQItem>
              );
            })}
          </div>
        ))}
        {!__STAKEHOLDER_PREVIEW__ && (
          <p className="preview-note">Development preview · Treatment-specific answers are pending clinical review.</p>
        )}
      </section>
    </>
  );
}
