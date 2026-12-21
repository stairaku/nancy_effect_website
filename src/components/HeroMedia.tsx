import './HeroMedia.css';

const photos = import.meta.glob<string>('../assets/images/hero-nancy.webp', {
  eager: true, query: '?url', import: 'default',
});
const photo = photos['../assets/images/hero-nancy.webp'];

export function HeroMedia() {
  return (
    <div className="hero-media" aria-hidden="true">
      {photo && <img src={photo} alt="" fetchPriority="high" width="1488" height="992" />}
    </div>
  );
}
