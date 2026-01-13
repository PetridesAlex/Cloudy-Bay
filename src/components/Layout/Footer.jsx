import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>MK Yacht Charters</h3>
            <p>
              Experience the ultimate in luxury yacht charters. We provide 
              exceptional service, premium yachts, and unforgettable experiences 
              on the Mediterranean waters.
            </p>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <p>Phone: +33 4 93 12 34 56</p>
            <p>Email: info@mkyachtcharters.com</p>
            <p>Address: Port de Monaco, 98000 Monaco</p>
          </div>

          <div className="footer-section">
            <h4>Opening Hours</h4>
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday: 10:00 AM - 4:00 PM</p>
            <p>Sunday: By appointment</p>
          </div>

          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="LinkedIn">💼</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 MK Yacht Charters. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

