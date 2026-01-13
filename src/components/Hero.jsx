import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  const scrollToMedia = () => {
    const mediaSection = document.getElementById('media-section');
    if (mediaSection) {
      mediaSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <video 
        className="hero-video" 
        autoPlay 
        muted 
        loop 
        playsInline
      >
        <source src="/assets/hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="container">
          <h1 className="hero-title">Private Yacht Charters</h1>
          <h2 className="hero-subtitle">Indulge in Exclusive Yacht Experiences</h2>
          <p className="hero-description">
            Discover the Mediterranean in unparalleled luxury. Experience world-class 
            service, premium amenities, and unforgettable moments aboard our exquisite fleet.
          </p>
          <div className="hero-buttons">
            <Link to="/book" className="btn btn-primary">Book Now</Link>
            <button onClick={scrollToMedia} className="btn btn-secondary">
              Watch Video
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

