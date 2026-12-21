import { Link } from 'react-router-dom';
import clinicPhoto from '../assets/images/clinic002.jpg';
import { PageHero } from '../components/PageHero';
import { clinicContact, clinicDirections } from '../data/clinicContact';
import './ContactPage.css';

const mapAddress = encodeURIComponent(clinicContact.address);
const mapEmbedUrl = `https://www.google.com/maps?q=${mapAddress}&output=embed`;
const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${mapAddress}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapAddress}`;
const retouchedPhotos = import.meta.glob<string>('../assets/images/clinic002-retouched.png', {
  eager: true,
  import: 'default',
});
const contactPhoto = retouchedPhotos['../assets/images/clinic002-retouched.png'] ?? clinicPhoto;

export function ContactPage() {
  return (
    <>
      <PageHero title="Contact" description="Find contact details for Nurse Nancy Medical Aesthetics in New Westminster, BC." />
      <section className="content-section clinic-contact" aria-labelledby="clinic-contact-heading">
        <img className="clinic-contact__photo" src={contactPhoto} alt="Treatment room at Nurse Nancy Medical Aesthetics" />
        <div className="content-prose clinic-contact__details">
          <h2 id="clinic-contact-heading">Get in Touch</h2>
          <p><a href={clinicContact.phoneHref}>{clinicContact.phoneDisplay}</a></p>
          <p><a href={clinicContact.emailHref}>{clinicContact.email}</a></p>
          <p>{clinicContact.hours}</p>
          <p><a href={clinicContact.instagramUrl}>Instagram {clinicContact.instagramHandle}</a></p>
          <div className="content-actions">
            <Link className="button-link" to="/book">Book Now</Link>
          </div>
        </div>
      </section>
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
    </>
  );
}
