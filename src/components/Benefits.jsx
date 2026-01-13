import ScrollReveal from './ScrollReveal';
import './Benefits.css';

const Benefits = () => {
  const benefits = [
    { title: 'Excellent Service', icon: '⭐' },
    { title: 'High Quality Yachts', icon: '🛥️' },
    { title: 'Expertise', icon: '👨‍✈️' },
    { title: 'Tailor-made Charters', icon: '✨' },
  ];

  return (
    <section id="what-we-offer" className="benefits-section">
      <div className="container">
        <div className="benefits-content">
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="benefit-card">
                  <div className="benefit-icon">{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal direction="right">
            <div className="benefits-image">
              <img src="/assets/images/yacht-interior.jpg" alt="Luxury yacht interior" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Benefits;

