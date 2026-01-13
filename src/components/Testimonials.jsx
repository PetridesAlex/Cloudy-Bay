import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "An absolutely incredible experience! The yacht was pristine, the crew was exceptional, and every detail was perfect. We'll definitely be booking again.",
      name: "Sarah Mitchell",
      title: "Corporate Event"
    },
    {
      quote: "The best charter experience we've ever had. The attention to detail and level of service exceeded all our expectations. Truly unforgettable!",
      name: "James Thompson",
      title: "Family Celebration"
    },
    {
      quote: "MK Yacht Charters made our wedding celebration absolutely magical. Professional, elegant, and everything we dreamed of. Highly recommended!",
      name: "Emma & David Wilson",
      title: "Wedding"
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="testimonials-content">
          <div className="testimonials-image">
            <img src="/assets/images/lifestyle-yacht.jpg" alt="Luxury yacht lifestyle" />
          </div>
          <div className="testimonials-slider">
            <span className="section-label">Testimonials</span>
            <h2>What our clients say</h2>
            <div className="testimonial-card">
              <p className="testimonial-quote">"{testimonials[currentIndex].quote}"</p>
              <div className="testimonial-author">
                <strong>{testimonials[currentIndex].name}</strong>
                <span>{testimonials[currentIndex].title}</span>
              </div>
            </div>
            <div className="testimonial-controls">
              <button onClick={prevTestimonial} className="testimonial-arrow">
                ←
              </button>
              <div className="testimonial-dots">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`dot ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
              <button onClick={nextTestimonial} className="testimonial-arrow">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

