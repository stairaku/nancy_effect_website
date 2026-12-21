import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMetadata } from '../components/PageMetadata';
import { FAQItem } from '../components/FAQItem';
import clinicPhoto from '../assets/images/clinic001.JPG';

const applicationUrl = 'https://apply.medicard.com/23369';
const photos = import.meta.glob<string>('../assets/images/{financing-photo.jpg,financing-photo.JPG,facial-balancing.webp,treatment-details-background.jpg}', { eager: true, query: '?url', import: 'default' });
const background = photos['../assets/images/treatment-details-background.jpg'];
const financingPhoto = photos['../assets/images/financing-photo.jpg'] ?? photos['../assets/images/financing-photo.JPG'] ?? photos['../assets/images/facial-balancing.webp'];

const steps = __STAKEHOLDER_PREVIEW__ ? [
  { question: 'Step 1: Apply in Minutes', answer: 'Apply on here to start. It’s fast, easy, and won\'t affect your credit score to see if you qualify.'},
  { question: 'Step 2: Get Approved Fast', answer: 'Most applicants are approved the same day for amounts up to $40,000. No down payment is required for most plans.' },
  { question: 'Step 3: Choose Your Plan', answer: 'Pick a monthly payment that fits your lifestyle. Medicard offers flexible terms from 6 months to 6 years.' },
  { question: 'Step 4: Book Your Treatment', answer: 'Once approved, Medicard sends the funds directly to us. Simply reach out to schedule your appointment, and we’ll handle the rest!' },
  { question: 'Step 5: Enjoy the Results', answer: 'Get your procedure now and pay over time with easy, stress-free monthly installments.' },
] : [];

function ApplyNow() {
  return <a className="button-link" href={applicationUrl}>Apply Now</a>;
}

export function FinancingPage() {
  const [openStep, setOpenStep] = useState<string | null>('financing-step-0');

  return (
    <>
      <PageMetadata title="Financing" description="Explore payment and financing information at Nurse Nancy Medical Aesthetics." />
      <section className="financing-hero" style={background ? { backgroundImage: `linear-gradient(rgba(247,243,238,.55), rgba(247,243,238,.55)), url("${background}")` } : undefined}>
        <div className="content-section content-prose">
          <h1>Medicard: Finance Your Treatment</h1>
          {__STAKEHOLDER_PREVIEW__ ? <>
            <ul>
              <li>Explore pre-approval options</li>
              <li>Application review through Medicard</li>
              <li>Monthly payment options</li>
              <li>Flexible repayment plans, subject to eligibility</li>
            </ul>
            <ApplyNow />
          </> : <>
            <p>Contact the clinic for information about available payment options.</p>
            <Link className="button-link" to="/contact">Contact the Clinic</Link>
          </>}
        </div>
      </section>
      {__STAKEHOLDER_PREVIEW__ && <>
        <section className="content-section financing-process">
          <div className="content-prose">
            <p className="content-eyebrow">Your Financing Journey</p>
            <h2>Financing Made Simple</h2>
            <p>Explore the application process and choose the option that works for your budget.</p>
            <div className="financing-steps">
              {steps.map(({ question, answer }, index) => {
                const id = `financing-step-${index}`;
                return <FAQItem key={id} id={id} question={question} isOpen={openStep === id} onToggle={value => setOpenStep(current => current === value ? null : value)}><p>{answer}</p></FAQItem>;
              })}
            </div>
            <ApplyNow />
          </div>
          {financingPhoto && <img className="financing-photo" src={financingPhoto} alt="" loading="lazy" decoding="async" />}
        </section>
        <section className="shared-booking-cta">
          <div className="content-section about-booking">
            <img className="about-booking__photo" src={clinicPhoto} alt="Treatment room at Nurse Nancy Medical Aesthetics" loading="lazy" decoding="async" />
            <div className="about-booking__copy content-prose">
              <h2>Why Wait for Your Transformation?</h2>
              <p>Explore financing options that fit your budget and make an informed decision about your aesthetic journey.</p>
              <p>Financing is subject to lender approval and applicable terms. Review the total cost and repayment obligations before applying.</p>
              <ApplyNow />
            </div>
          </div>
        </section>
      </>}
    </>
  );
}
