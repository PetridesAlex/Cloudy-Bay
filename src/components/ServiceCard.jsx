import './ServiceCard.css';

const ServiceCard = ({ image, title, description, onReadMore }) => {
  return (
    <div className="service-card">
      <div className="service-card-image">
        <img src={image} alt={title} />
      </div>
      <div className="service-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <button onClick={onReadMore} className="service-card-btn">
          Read more
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;

