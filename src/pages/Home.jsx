import { useEffect } from 'react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import MediaSection from '../components/MediaSection';
import Benefits from '../components/Benefits';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import ContactSection from '../components/ContactSection';
import ScrollReveal from '../components/ScrollReveal';
import './Home.css';

const Home = () => {
  useEffect(() => {
    // Handle hash navigation on page load
    if (window.location.hash) {
      const hash = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);
  const services = [
    {
      image: '/assets/images/charter-options.jpg',
      title: 'Charter Options',
      description: 'Choose from a variety of charter packages tailored to your needs. From half-day excursions to extended week-long adventures, we offer flexible options to suit every occasion.',
    },
    {
      image: '/assets/images/food-beverage.jpg',
      title: 'Food & Beverage',
      description: 'Indulge in gourmet cuisine prepared by our professional chefs. From fresh Mediterranean dishes to international favorites, we cater to all dietary preferences and requirements.',
    },
    {
      image: '/assets/images/transport.jpg',
      title: 'Transport',
      description: 'Seamless transportation arrangements to and from the yacht. We coordinate with premium transport services to ensure your journey is as luxurious as your charter experience.',
    },
  ];

  return (
    <div className="home-page">
      <Hero />
      
      <section id="services" className="services-section section">
        <div className="container">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-label">Services</span>
              <h2>What We Offer</h2>
            </div>
          </ScrollReveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <ServiceCard
                  image={service.image}
                  title={service.title}
                  description={service.description}
                  onReadMore={() => console.log(`Read more about ${service.title}`)}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <MediaSection />
      <Benefits />
      <Testimonials />
      <CTASection />
      <ContactSection />
    </div>
  );
};

export default Home;

