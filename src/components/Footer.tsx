import { Link } from 'react-router-dom';
import nurseNancyLogo from '../assets/images/nurse-nancy-logo-dark.svg';
import { clinicContact } from '../data/clinicContact';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src={nurseNancyLogo} alt="Nurse Nancy Medical Aesthetics" className="footer-logo" width="1418" height="314" />
          <address>
            <p>{clinicContact.address}</p>
            <p><a href={clinicContact.phoneHref}>{clinicContact.phoneDisplay}</a></p>
            <p><a href={clinicContact.emailHref}>{clinicContact.email}</a></p>
          </address>
        </div>
        <nav className="footer-links" aria-labelledby="footer-navigation">
          <h2 id="footer-navigation">Navigation</h2>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <nav className="footer-links" aria-labelledby="footer-treatments">
          <h2 id="footer-treatments">Treatments</h2>
          <Link to="/treatments/dermal-fillers">Dermal Fillers</Link>
          <Link to="/treatments/neuromodulators">Neuromodulators</Link>
          <Link to="/treatments/fotona-laser-skin-treatments">Fotona Laser Skin Treatments</Link>
          <Link to="/treatments/fotona-laser-hair-removal">Fotona Laser Hair Removal</Link>
        </nav>
        <nav className="footer-links" aria-labelledby="footer-connect">
          <h2 id="footer-connect">Book &amp; Connect</h2>
          <Link to="/book">Book an Appointment</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/financing">Financing</Link>
        </nav>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} The Nancy Effect™</p>
        <p>Development preview · Privacy Policy and Terms of Service pending</p>
      </div>
    </footer>
  );
}
