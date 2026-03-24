import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/Blog.css';

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const controls = useAnimation();
  const navigate = useNavigate();

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start('visible');
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('services-page');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        duration: 0.7
      }
    }
  };

  const handleViewService = (serviceIndex) => {
    setSelectedService(WEBSITE_CONFIG.services[serviceIndex]);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedService(null);
  };

  return (
    <section id="services-page" className="blog" style={{ paddingTop: '120px' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: -30 },
            visible: { opacity: 1, y: 0 }
          }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <h1 style={{ fontSize: '3rem', color: 'var(--primary-green)', marginBottom: '1rem' }}>
            Our Professional Services
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '800px', margin: '0 auto' }}>
            Comprehensive solutions for solar panel maintenance and electrical transmission systems. 
            We deliver excellence through innovation and expertise.
          </p>
        </motion.div>
        
        <motion.div 
          className="blog-grid"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {WEBSITE_CONFIG.services.map((service, index) => (
            <motion.article 
              key={index} 
              className="blog-card"
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(76, 175, 80, 0.2)",
                transition: { duration: 0.3 }
              }}
            >
              <div className="blog-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="blog-content">
                <h3>{service.title}</h3>
                <p className="blog-excerpt">{service.description}</p>
                
                <div className="service-actions" style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                  <motion.button 
                    className="btn-primary"
                    onClick={() => handleViewService(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 }
          }}
          style={{ textAlign: 'center', marginTop: '4rem', padding: '3rem', background: '#f8f9fa', borderRadius: '15px' }}
        >
          <h3 style={{ color: 'var(--primary-green)', marginBottom: '1rem' }}>Need a Custom Solution?</h3>
          <p style={{ color: '#666', marginBottom: '2rem' }}>
            We offer tailored services to meet your specific requirements. Contact us for a personalized consultation.
          </p>
          <motion.button 
            className="btn-primary"
            onClick={() => navigate('/contact')}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>

      {showModal && selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <motion.div 
            className="blog-modal fullscreen-modal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <button className="back-btn-modal" onClick={closeModal}>
                <i className="fas fa-arrow-left"></i> Back
              </button>
              <button className="close-btn" onClick={closeModal}>&times;</button>
            </div>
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

export default ServicesPage;