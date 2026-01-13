import { useParams, useNavigate, Link } from 'react-router-dom';
import { yachts } from '../data/yachts';
import YachtGallery from '../components/YachtGallery';
import YachtSpecs from '../components/YachtSpecs';
import './YachtDetail.css';

const YachtDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const yacht = yachts.find((y) => y.slug === slug);

  if (!yacht) {
    return (
      <div className="yacht-detail-error">
        <div className="container">
          <h1>Yacht not found</h1>
          <Link to="/yachts">Back to Fleet</Link>
        </div>
      </div>
    );
  }

  const currentIndex = yachts.findIndex((y) => y.slug === slug);
  const nextYacht = yachts[(currentIndex + 1) % yachts.length];

  return (
    <div className="yacht-detail-page">
      <div className="yacht-detail-top">
        <div className="container">
          <div className="yacht-detail-header">
            <div className="yacht-gallery-section">
              <YachtGallery images={yacht.images} name={yacht.name} />
            </div>
            <div className="yacht-info-section">
              <h1>{yacht.name}</h1>
              <p className="yacht-subtitle">{yacht.subtitle}</p>
              <div className="yacht-header-buttons">
                <Link to="/book" className="btn btn-primary">
                  Book This Yacht
                </Link>
                <Link to={`/yachts/${nextYacht.slug}`} className="btn btn-secondary">
                  Next Yacht →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="yacht-description-section">
          <h2 className="yacht-tagline">{yacht.tagline}</h2>
          <p className="yacht-description">{yacht.description}</p>
        </div>

        <div className="yacht-key-specs">
          <div className="key-spec-item">
            <div className="key-spec-icon">📏</div>
            <div className="key-spec-content">
              <strong>Length</strong>
              <span>{yacht.length}</span>
            </div>
          </div>
          <div className="key-spec-item">
            <div className="key-spec-icon">👥</div>
            <div className="key-spec-content">
              <strong>Guests</strong>
              <span>{yacht.guests}</span>
            </div>
          </div>
          <div className="key-spec-item">
            <div className="key-spec-icon">👨‍✈️</div>
            <div className="key-spec-content">
              <strong>Crew</strong>
              <span>{yacht.crew}</span>
            </div>
          </div>
        </div>

        <div className="yacht-rates-section">
          <div className="rates-table">
            <h3>Charter Rates</h3>
            <table>
              <thead>
                <tr>
                  <th>Duration</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(yacht.rates).map(([duration, price]) => (
                  <tr key={duration}>
                    <td>{duration}</td>
                    <td>{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="fuel-costs-table">
            <h3>Extra Fuel Costs</h3>
            <table>
              <thead>
                <tr>
                  <th>Destination</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(yacht.fuelCosts).map(([destination, cost]) => (
                  <tr key={destination}>
                    <td>{destination}</td>
                    <td>{cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <YachtSpecs yacht={yacht} />

        <div className="yacht-amenities-section">
          <h3>Amenities & Entertainment</h3>
          <div className="amenities-grid">
            {yacht.amenities.map((amenity, index) => (
              <div key={index} className="amenity-item">
                <span className="amenity-icon">✓</span>
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="yacht-included-section">
          <div className="included-column">
            <h3>Included in Price</h3>
            <ul>
              {yacht.included.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="available-column">
            <h3>Available on Request</h3>
            <ul>
              {yacht.availableOnRequest.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="yacht-policies-section">
          <h3>Booking & Policies</h3>
          <div className="policies-grid">
            <div className="policy-item">
              <h4>Booking Terms</h4>
              <p>50% deposit required at booking, balance due 30 days before charter.</p>
            </div>
            <div className="policy-item">
              <h4>Cancellation Policy</h4>
              <p>Full refund if cancelled 60+ days before. 50% refund 30-60 days before.</p>
            </div>
            <div className="policy-item">
              <h4>Own Food & Drinks</h4>
              <p>You may bring your own food and beverages. Catering service available.</p>
            </div>
            <div className="policy-item">
              <h4>Children</h4>
              <p>Children welcome. Safety equipment provided. Minimum age restrictions may apply.</p>
            </div>
            <div className="policy-item">
              <h4>Pets</h4>
              <p>Pets allowed on request. Additional cleaning fee may apply.</p>
            </div>
            <div className="policy-item">
              <h4>Smoking</h4>
              <p>Smoking permitted on exterior decks only. No smoking in interior areas.</p>
            </div>
          </div>
        </div>

        <div className="yacht-cta-section">
          <Link to="/book" className="btn btn-primary btn-large">
            Book This Yacht
          </Link>
          <Link to="/viewing" className="btn btn-secondary btn-large">
            Book a Viewing
          </Link>
        </div>
      </div>
    </div>
  );
};

export default YachtDetail;

