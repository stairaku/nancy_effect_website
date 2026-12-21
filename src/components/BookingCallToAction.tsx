import { Link } from 'react-router-dom';
import clinicPhoto from '../assets/images/clinic001.JPG';

export function BookingCallToAction({ title = 'Ready for a Nurse’s Touch?' }: { title?: string }) {
  return (
    <section className="shared-booking-cta">
      <div className="content-section about-booking">
        <img className="about-booking__photo" src={clinicPhoto} alt="Treatment room at Nurse Nancy Medical Aesthetics" loading="lazy" decoding="async" />
        <div className="about-booking__copy content-prose">
          <h2>{title}</h2>
          <p>Discover a personalized approach to medical aesthetics. Book a consultation to discuss your goals and explore suitable treatment options.</p>
          <Link className="button-link" to="/book">Book Now</Link>
        </div>
      </div>
    </section>
  );
}
