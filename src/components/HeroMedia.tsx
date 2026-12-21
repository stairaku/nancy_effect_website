import photo from '../assets/images/hero-nancy.JPG';
import './HeroMedia.css';

export function HeroMedia() {
  return (
    <div className="hero-media" aria-hidden="true">
      <img src={photo} alt="" fetchPriority="high" />
    </div>
  );
}
