import logo from '../assets/images/nurse-nancy-logo-dark.svg';
import './HeroMedia.css';

export function HeroMedia() {
  return (
    <div className="hero-media">
      <img src={logo} width="1418" height="314" alt="Nurse Nancy Medical Aesthetics" />
      <p>Development preview · Hero photography pending approval</p>
    </div>
  );
}
