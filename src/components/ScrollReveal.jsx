import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './ScrollReveal.css';

const ScrollReveal = ({ children, direction = 'up', delay = 0, className = '' }) => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 });

  const directionClass = direction === 'left' ? 'scroll-fade-in-left' : 
                        direction === 'right' ? 'scroll-fade-in-right' : 
                        'scroll-fade-in';

  return (
    <div
      ref={ref}
      className={`${directionClass} ${isVisible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;

