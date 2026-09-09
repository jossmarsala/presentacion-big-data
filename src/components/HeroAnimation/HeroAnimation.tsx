import './HeroAnimation.css';

export default function HeroAnimation() {
  return (
    <div className="hero-animation-container" style={{ position: 'relative', width: '100%', height: '100%' }}>
      <video
        src="/video-hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
  );
}
