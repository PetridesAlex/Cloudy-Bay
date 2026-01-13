import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';
import './CTASection.css';

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <ScrollReveal className="cta-content">
          <h2>Ready to plan your yacht charter?</h2>
          <Link to="/book" className="btn btn-primary btn-large">
            Book Your Charter
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTASection;

