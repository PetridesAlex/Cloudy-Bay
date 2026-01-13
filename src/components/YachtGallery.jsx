import { useState } from 'react';
import './YachtGallery.css';

const YachtGallery = ({ images, name }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="yacht-gallery">
      <div className="gallery-main">
        <img src={images[selectedImage]} alt={`${name} - Image ${selectedImage + 1}`} />
      </div>
      <div className="gallery-thumbnails">
        {images.map((image, index) => (
          <div
            key={index}
            className={`thumbnail ${index === selectedImage ? 'active' : ''}`}
            onClick={() => setSelectedImage(index)}
          >
            <img src={image} alt={`${name} - Thumbnail ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default YachtGallery;

