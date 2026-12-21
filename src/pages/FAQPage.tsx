import { useState } from 'react';
import { FAQItem } from '../components/FAQItem';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';

const migratedFAQs = __STAKEHOLDER_PREVIEW__ ? [
  { topic: 'Wrinkle Relaxing Injections', items: [
    ['What are neuromodulators?', 'They temporarily relax targeted facial muscles to soften expression lines. The treatment plan and dosage are individualized.'],
    ['How are they different from dermal fillers?', 'Wrinkle relaxers reduce targeted muscle movement, while dermal fillers add volume.'],
    ['How many units will I need?', 'Nancy will recommend an amount based on your goals and an in-person assessment.'],
    ['When will I see results?', 'The original website states that changes may begin within seven days, with results assessed around day fourteen.'],
    ['How long do results last?', 'The original website estimates approximately three to five months; individual results vary.'],
  ]},
  { topic: 'Dermal Fillers', items: [
    ['What are dermal fillers?', 'Injectable treatments used to restore or enhance volume and facial contours.'],
    ['Which areas can be treated?', 'The original website lists lips, cheeks, jawline, chin, smile lines, under eyes and temples. Suitability requires assessment.'],
    ['How much do fillers cost?', 'The original website lists treatments starting at $650 per syringe; pricing needs confirmation.'],
    ['How many syringes will I need?', 'Nancy will recommend a plan after consultation.'],
    ['How long do results last?', 'The original website estimates six to eighteen months, depending on product and treatment area.'],
  ]},
  { topic: 'Laser & Microneedling', items: [
    ['How many sessions will I need?', 'The number depends on the treatment and individual goals; Nancy can recommend a schedule during consultation.'],
    ['Is there downtime?', 'Redness, swelling or peeling may occur depending on the procedure. Individual recovery varies.'],
    ['Who is a suitable candidate?', 'Suitability and contraindications should be reviewed with the treating clinician before booking.'],
  ]},
] : [];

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
            <p>See <Link to="/book">booking information</Link> for the clinic’s contact options.</p>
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
