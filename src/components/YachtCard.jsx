import { Link } from 'react-router-dom';
import './YachtCard.css';

const YachtCard = ({ yacht }) => {
  return (
    <div className="yacht-card">
      <div className="yacht-card-image">
        <img src={yacht.mainImage} alt={yacht.name} />
        <div className="yacht-card-overlay"></div>
      </div>
      <div className="yacht-card-content">
        <div className="yacht-card-header">
          <h3>{yacht.name}</h3>
          <p className="yacht-card-subtitle">{yacht.subtitle}</p>
        </div>
        <div className="yacht-card-specs">
          <div className="spec-item">
            <span className="spec-icon">📏</span>
            <span className="spec-label">{yacht.length}</span>
          </div>
          <div className="spec-item">
            <span className="spec-icon">👥</span>
            <span className="spec-label">{yacht.guests} guests</span>
          </div>
          <div className="spec-item">
            <span className="spec-icon">👨‍✈️</span>
            <span className="spec-label">{yacht.crew} crew</span>
          </div>
        </div>
        <div className="yacht-card-buttons">
          <Link to={`/yachts/${yacht.slug}`} className="yacht-btn yacht-btn-primary">
            <span>View Yacht</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link to="/book" className="yacht-btn yacht-btn-secondary">
            <span>Book Now</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M16.6667 9.16667H3.33334M3.33334 9.16667L9.16667 3.33334M3.33334 9.16667L9.16667 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default YachtCard;

