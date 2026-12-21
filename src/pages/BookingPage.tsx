import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { clinicContact } from '../data/clinicContact';

function NewClientInquiry() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }
  return (
    <section className="booking-inquiry" aria-labelledby="new-client-inquiry">
      <div className="content-section booking-layout">
        <div className="content-prose">
          <h2 id="new-client-inquiry">New Client Inquiry Form: Medical Aesthetics</h2>
          <p className="preview-note">Demo only. Use fictional information. Nothing is sent or saved.</p>
        </div>
        {submitted ? (
          <div className="inquiry-form content-prose" role="status">
            <p className="preview-note">Preview confirmation — no inquiry was actually sent.</p>
            <h3>Thank You! Your Inquiry Has Been Received.</h3>
            <p>Here is what you can expect next:</p>
            <ul>
              <li>Lauren, our patient coordinator, will contact you via call or text within two business days to discuss your answers.</li>
              <li>If you decide to proceed with a treatment, we will send an invoice for your $157.50 deposit to the email address provided. Your appointment is only officially confirmed once this deposit is paid.</li>
            </ul>
            <button className="button-link" type="button" onClick={() => setSubmitted(false)}>Start a New Demo</button>
          </div>
        ) : (
          <form className="inquiry-form" onSubmit={handleSubmit} autoComplete="off">
            <fieldset><legend>Full Name (required)</legend><div className="inquiry-name">
              <label>First Name<input name="firstName" required /></label>
              <label>Last Name<input name="lastName" required /></label>
            </div></fieldset>
            <label>Phone (required)<small>Our patient coordinator will contact you at this number.</small><input name="phone" type="tel" required /></label>
            <fieldset><legend>Do you prefer call or text? (required)</legend>
              <label className="inquiry-choice"><input type="radio" name="contactPreference" value="call" required /> Call</label>
              <label className="inquiry-choice"><input type="radio" name="contactPreference" value="text" required /> Text</label>
            </fieldset>
            <label>Email (required)<small>This is where appointment confirmation details will be sent.</small><input type="email" name="email" required /></label>
            <label className="inquiry-choice"><input type="checkbox" name="news" /> Sign up for news and updates</label>
            <label>Which treatment(s) are you interested in? (required)<small>This helps us allocate the correct amount of time for your session.</small><input name="treatments" required /></label>
            <label>What are your overall aesthetic goals? (required)<small>Understanding your goals helps us personalize your treatment plan.</small><textarea name="goals" rows={4} required /></label>
            <label>What is your approximate budget for this treatment? (required)<small>We want to suggest options that align with your goals and investment.</small><input name="budget" type="number" min="0" step="0.01" placeholder="CAD $" required /></label>
            <label>Is there anything else you would like us to know?<small>Previous fillers, upcoming events or specific concerns.</small><textarea name="notes" rows={3} /></label>
            <div className="content-prose"><p>By submitting this form, you acknowledge the following:</p><small>This is an expression of interest, not a guaranteed appointment or a replacement for a formal medical consultation. All final treatment plans are subject to an in-person clinical assessment.</small></div>
            <button type="submit" className="button-link">Submit</button>
          </form>
        )}
      </div>
    </section>
  );
}

export function BookingPage() {
  return (
    <>
      <PageHero className="page-hero--booking" title="Booking" description={__STAKEHOLDER_PREVIEW__ ? "All treatments are by appointment only. Walk-ins are not available." : "Contact Nurse Nancy Medical Aesthetics for appointment inquiries."} />
      <section className="content-section booking-layout" aria-labelledby="booking-heading">
        <div className="content-prose"><h2 id="booking-heading">How to Book Your Appointment</h2>
          <p>Contact the clinic for assistance with your appointment.</p>
          <a className="button-link" href={clinicContact.phoneHref}>Call {clinicContact.phoneDisplay}</a>
        </div>
        <div className="booking-options">
          <article className="content-prose"><h3>Book a Laser or Microneedling Treatment</h3>
            <p>For laser and microneedling treatments, book directly through our online portal.</p>
            <a className="button-link" href="https://nancysmedicalaesthetics.janeapp.com/locations/laser-microneedling/book#staff_member/1">Book Laser / Microneedling</a>
          </article>
          <article className="content-prose"><h3>Book a Medical Aesthetics Treatment</h3>
            <h4>New Clients</h4>
            {__STAKEHOLDER_PREVIEW__ ? <p>Complete our <a href="#new-client-inquiry">New Client Inquiry Form</a> with your aesthetic goals and budget. Lauren will contact you within two business days to discuss possible options.</p> : <p><Link to="/contact">Contact the clinic</Link> to discuss your first visit.</p>}
            <h4>Existing Clients</h4><p>Send a direct message to <a href={clinicContact.instagramUrl}>{clinicContact.instagramHandle}</a> or call/text <a href={clinicContact.phoneHref}>{clinicContact.phoneDisplay}</a>.</p>
          </article>
          {__STAKEHOLDER_PREVIEW__ && <article className="content-prose"><h3>Book a Consultation</h3>
            <h4>Step 1: Complete the Inquiry Form</h4><p>Complete the <a href="#new-client-inquiry">New Client Inquiry Form</a>. Our patient coordinator will review your goals before moving forward.</p>
            <h4>Step 2: Consultation &amp; Deposit</h4><p>If appropriate, an in-person medical consultation will be scheduled. A $157.50 deposit is required and applied toward treatment. A consultation does not include treatment time; request same-day treatment in advance.</p>
            <h4>Step 3: In-Clinic Assessment</h4><p>Nancy will perform a final medical assessment to determine whether treatment is suitable. If treatment is not recommended, the deposit is retained as clinic credit for an alternative treatment or future visit.</p>
          </article>}
        </div>
      </section>
      {__STAKEHOLDER_PREVIEW__ && <>
        <NewClientInquiry />
        <section className="content-section content-section--narrow">
          <h2>Booking Policies</h2>
          <h3>Deposit Requirement</h3>
          <p>The original website states that all new and existing clients require a $157.50 non-refundable deposit, applied toward treatment.</p>
          <h3>Appointment Availability</h3>
          <p>Appointments are only confirmed when the deposit is received; quoted availability can change.</p>
          <h3>Cancellation Policy</h3>
          <p>At least 48 hours’ notice is required; cancellations within that window forfeit the deposit.</p>
          <h3>Rescheduling Policy</h3>
          <p>One reschedule is permitted without forfeiting the deposit when requested at least 48 hours in advance. A second reschedule forfeits the deposit.</p>
          <h3>Late / No-Show Policy</h3>
          <p>The original site provides a 15-minute grace period and describes deposit forfeiture for arrivals after 15 minutes. Specific handling of arrivals within the grace period depends on the next client’s arrival.</p>
          <h2>Questions Before Booking?</h2>
          <p>Call or text <a href={clinicContact.phoneHref}>{clinicContact.phoneDisplay}</a> · {clinicContact.hours}</p>
        </section>
      </>}
    </>
  );
}
