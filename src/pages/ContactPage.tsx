import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { clinicContact, clinicDirections } from '../data/clinicContact';
import './ContactPage.css';

const mapAddress = encodeURIComponent(clinicContact.address);
const mapEmbedUrl = `https://www.google.com/maps?q=${mapAddress}&output=embed`;
const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${mapAddress}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapAddress}`;

export function ContactPage() {
  return (
    <>
      <PageHero title="Contact" description="Find contact details for Nurse Nancy Medical Aesthetics in New Westminster, BC." />
      <section className="content-section clinic-visit" aria-labelledby="clinic-visit-heading">
        <div className="content-prose">
          <h2 id="clinic-visit-heading">Visit the clinic</h2>
          <address>{clinicContact.address}</address>
          <p>{clinicContact.hours}</p>
          <h3>By car</h3>
          <p>{clinicDirections.driving}</p>
          <h3>By transit</h3>
          <p>{clinicDirections.transit}</p>
          <div className="content-actions">
            <a className="button-link" href={directionsUrl}>Get Directions</a>
          </div>
        </div>
        <div className="clinic-visit__map">
          <iframe
            src={mapEmbedUrl}
            title="Google Maps location for Nurse Nancy Medical Aesthetics"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a href={mapLinkUrl}>View on Google Maps</a>
        </div>
      </section>
      <section className="content-section">
        <div className="content-grid">
          <section className="content-card">
            <h2>Get in touch</h2>
            <p><a href={clinicContact.phoneHref}>{clinicContact.phoneDisplay}</a></p>
            <p><a href={clinicContact.emailHref}>{clinicContact.email}</a></p>
            <p><a href={clinicContact.instagramUrl}>Instagram {clinicContact.instagramHandle}</a></p>
          </section>
        </div>
        <div className="content-actions"><Link className="button-link" to="/book">Booking Information</Link></div>
      </section>
      {__STAKEHOLDER_PREVIEW__ && (
        <section className="content-section content-section--narrow">
          <h2>How to Book</h2>
          <p>Treatments are by appointment only; walk-ins are not available.</p>
          <h3>Laser & Microneedling</h3>
          <p>The original website directs clients to an online booking portal. Its booking URL needs verification before we link it here.</p>
          <h3>New Medical Aesthetics Clients</h3>
          <p>Complete the New Client Inquiry Form to share your goals and budget. Lauren, the patient coordinator, will contact you within two business days. The original form requires a separate migration.</p>
          <h3>Existing Clients</h3>
          <p>Send a direct message on Instagram or call/text <a href={clinicContact.phoneHref}>{clinicContact.phoneDisplay}</a>.</p>
          <h2>Booking Policies</h2>
          <p>A $157.50 non-refundable deposit is required and credited toward treatment. Appointments are confirmed when the deposit is received.</p>
          <p>Cancellations require at least 48 hours’ notice. Late cancellations forfeit the deposit.</p>
          <p>One reschedule is permitted without forfeiting the deposit if requested at least 48 hours before the appointment. Further reschedules may forfeit it.</p>
          <p><em>Booking policies and deposit amount must be reconfirmed by Nancy before publication.</em></p>
        </section>
      )}
    </>
  );
}
