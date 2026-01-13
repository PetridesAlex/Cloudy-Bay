import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleAnchorClick = (e, anchorId) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const section = document.getElementById(anchorId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = `/#${anchorId}`;
    }
    closeMenu();
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo" onClick={closeMenu}>
          <h1>MK Yacht Charters</h1>
        </Link>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" onClick={closeMenu} className="nav-link">Home</Link>
          <a href="#services" onClick={(e) => handleAnchorClick(e, 'services')} className="nav-link">Services</a>
          <a href="#media-section" onClick={(e) => handleAnchorClick(e, 'media-section')} className="nav-link">Media</a>
          <a href="#what-we-offer" onClick={(e) => handleAnchorClick(e, 'what-we-offer')} className="nav-link nav-link-nowrap">What We Offer</a>
          <a href="#testimonials" onClick={(e) => handleAnchorClick(e, 'testimonials')} className="nav-link">Testimonials</a>
          <Link to="/yachts" onClick={closeMenu} className="nav-link">Yachts</Link>
          <Link to="/book" onClick={closeMenu} className="nav-cta">Book Now</Link>
          <Link to="/viewing" onClick={closeMenu} className="nav-link">Book a Viewing</Link>
          <a href="#contact" onClick={(e) => handleAnchorClick(e, 'contact')} className="nav-link">Contact</a>
        </nav>

        <button 
          className={`hamburger ${isMenuOpen ? 'hamburger-open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;

