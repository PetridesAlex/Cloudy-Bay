import { yachts } from '../data/yachts';
import YachtCard from '../components/YachtCard';
import ScrollReveal from '../components/ScrollReveal';
import './Yachts.css';

const Yachts = () => {
  return (
    <div className="yachts-page">
      <div className="yachts-hero">
        <div className="container">
          <ScrollReveal>
            <h1>Our Fleet</h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p>Discover our collection of luxury yachts, each offering unique experiences and world-class amenities.</p>
          </ScrollReveal>
        </div>
      </div>
      <div className="container">
        <div className="yachts-grid">
          {yachts.map((yacht, index) => (
            <ScrollReveal key={yacht.id} delay={index * 150}>
              <YachtCard yacht={yacht} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Yachts;

