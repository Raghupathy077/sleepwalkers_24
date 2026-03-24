import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/Blog.css';

const Services = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleViewService = (serviceIndex) => {
    setSelectedService(WEBSITE_CONFIG.services[serviceIndex]);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedService(null);
  };

  const handleViewAllServices = () => {
    navigate('/services');
  };

  return (
    <section id="services" className="blog">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ color: 'var(--primary-green)' }}
        >
          Our Services
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          style={{ textAlign: 'center', marginBottom: '3rem', color: '#666' }}
        >
          Professional solutions for solar panel maintenance and electrical transmission systems
        </motion.p>
        
        <div className="blog-grid">
          {WEBSITE_CONFIG.services.slice(0, 3).map((service, index) => (
            <motion.article 
              key={index} 
              className="blog-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="blog-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="blog-content">
                <h3>{service.title}</h3>
                <p className="blog-excerpt">{service.description}</p>
                <div className="service-actions" style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                  <button 
                    className="btn-primary"
                    onClick={() => handleViewService(index)}
                    style={{ 
                      padding: '15px 40px', 
                      fontSize: '1.1rem', 
                      fontWeight: '600'
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div 
          className="view-all-services"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <button 
            className="btn-primary"
            onClick={handleViewAllServices}
          >
            View All Services
          </button>
        </motion.div>
      </div>

      {showModal && selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <motion.div 
            className="blog-modal"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={closeModal}>&times;</button>
            <img 
              src={selectedService.image} 
              alt={selectedService.title} 
              className="modal-image"
            />
            <div className="modal-content">
              <div className="modal-category">{selectedService.category}</div>
              <h2>{selectedService.title}</h2>
              <div className="modal-text">
                {selectedService.description}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Services;