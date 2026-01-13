import './YachtSpecs.css';

const YachtSpecs = ({ yacht }) => {
  return (
    <div className="yacht-specs">
      <h3>Specifications</h3>
      <div className="specs-grid">
        <div className="spec-row">
          <span className="spec-label">Length</span>
          <span className="spec-value">{yacht.length}</span>
        </div>
        <div className="spec-row">
          <span className="spec-label">Capacity</span>
          <span className="spec-value">{yacht.guests} guests</span>
        </div>
        <div className="spec-row">
          <span className="spec-label">Cabins</span>
          <span className="spec-value">{yacht.cabins}</span>
        </div>
        <div className="spec-row">
          <span className="spec-label">Berths</span>
          <span className="spec-value">{yacht.berths}</span>
        </div>
        <div className="spec-row">
          <span className="spec-label">Bathrooms</span>
          <span className="spec-value">{yacht.bathrooms}</span>
        </div>
        <div className="spec-row">
          <span className="spec-label">Cruising Speed</span>
          <span className="spec-value">{yacht.cruisingSpeed}</span>
        </div>
        <div className="spec-row">
          <span className="spec-label">Crew</span>
          <span className="spec-value">{yacht.crew}</span>
        </div>
        <div className="spec-row">
          <span className="spec-label">Year Built</span>
          <span className="spec-value">{yacht.year}</span>
        </div>
        <div className="spec-row">
          <span className="spec-label">Base Port</span>
          <span className="spec-value">{yacht.basePort}</span>
        </div>
      </div>
    </div>
  );
};

export default YachtSpecs;

