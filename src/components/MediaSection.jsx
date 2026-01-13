import { useState } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';
import './MediaSection.css';

const MediaSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <section id="media-section" className="media-section">
        <div className="container">
          <div className="media-content">
            <ScrollReveal direction="left">
              <div className="media-text">
                <span className="section-label">Media</span>
                <h2>Watch our video</h2>
                <p>
                  Experience the luxury and elegance of our yacht charters through 
                  our exclusive video tour. Discover the stunning interiors, spacious 
                  decks, and world-class amenities that await you.
                </p>
                <Link to="/book" className="btn btn-primary">
                  Contact Us
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="media-video-preview" onClick={openModal}>
                <div className="video-placeholder">
                  <img src="/assets/images/video-preview.jpg" alt="Video preview" />
                  <div className="play-button">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                      <circle cx="40" cy="40" r="40" fill="rgba(255, 255, 255, 0.9)" />
                      <path d="M32 24L32 56L56 40L32 24Z" fill="var(--navy)" />
                    </svg>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div className="video-modal" onClick={closeModal}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={closeModal}>×</button>
            <video controls autoPlay>
              <source src="/assets/yacht-tour.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  );
};

export default MediaSection;

