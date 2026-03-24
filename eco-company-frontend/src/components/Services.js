import React from 'react';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: '⚡',
      title: 'Solar Energy',
      description: 'Harness the power of the sun with our advanced solar panel installations and energy storage solutions.'
    },
    {
      id: 2,
      icon: '💨',
      title: 'Wind Power',
      description: 'Efficient wind turbine systems designed to maximize energy generation in various environmental conditions.'
    },
    {
      id: 3,
      icon: '🔋',
      title: 'Energy Storage',
      description: 'State-of-the-art battery systems for reliable energy storage and grid stabilization solutions.'
    },
    {
      id: 4,
      icon: '🌊',
      title: 'Hydro Power',
      description: 'Sustainable hydroelectric solutions for communities and industrial applications worldwide.'
    },
    {
      id: 5,
      icon: '📊',
      title: 'Smart Grid',
      description: 'Intelligent energy management systems that optimize power distribution and consumption.'
    },
    {
      id: 6,
      icon: '🛠️',
      title: 'Maintenance',
      description: 'Comprehensive maintenance and support services to ensure optimal system performance.'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="services-header">
          <h2>Our Services</h2>
          <p>Comprehensive renewable energy solutions for a sustainable future</p>
        </div>
        
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;