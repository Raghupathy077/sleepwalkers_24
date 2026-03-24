import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/ServiceDetail.css';

const ServiceDetail = () => {
  const { id } = useParams();
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  
  const service = WEBSITE_CONFIG.services[parseInt(id) - 1];
  
  if (!service) {
    return (
      <div className="service-not-found">
        <div className="container">
          <h1>Service Not Found</h1>
          <Link to="/services" className="back-btn">Back to Services</Link>
        </div>
      </div>
    );
  }

  const handleBuyService = () => {
    setShowQuoteModal(true);
  };

  const QuoteModal = () => (
    <div className="modal-overlay" onClick={() => setShowQuoteModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setShowQuoteModal(false)}>×</button>
        <h3>Get Quote for {service.title}</h3>
        <div className="contact-details">
          <div className="contact-item">
            <i className="fas fa-phone"></i>
            <div>
              <strong>Call Us</strong>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="contact-item">
            <i className="fab fa-whatsapp"></i>
            <div>
              <strong>WhatsApp</strong>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="contact-item">
            <i className="fas fa-envelope"></i>
            <div>
              <strong>Email</strong>
              <p>info@sleepwalkers.com</p>
            </div>
          </div>
        </div>
        <p className="quote-note">Our team will contact you within 24 hours with a personalized quote.</p>
      </div>
    </div>
  );

  return (
    <div className="service-detail">
      <div className="service-hero">
        <div className="container">
          <motion.div
            className="breadcrumb"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/">Home</Link> / <Link to="/services">Services</Link> / {service.title}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {service.title}
          </motion.h1>
        </div>
      </div>

      <div className="service-content">
        <div className="container">
          <div className="service-main">
            <motion.div
              className="service-image-section"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img src={service.image} alt={service.title} />
            </motion.div>

            <motion.div
              className="service-info"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="service-price">
                <span className="price-label">Category:</span>
                <span className="price-value">{service.category}</span>
              </div>

              <div className="service-description">
                <h3>Service Description</h3>
                <p>{service.description}</p>
              </div>

              <div className="service-actions" style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                <button className="buy-btn" onClick={handleBuyService} style={{ 
                  padding: '15px 40px', 
                  fontSize: '1.1rem', 
                  fontWeight: '600'
                }}>
                  <i className="fas fa-shopping-cart"></i>
                  Get This Service
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="related-services">
        <div className="container">
          <h2>Other Services</h2>
          <div className="related-grid">
            {WEBSITE_CONFIG.services
              .filter((_, index) => index !== parseInt(id) - 1)
              .slice(0, 2)
              .map((relatedService, index) => (
                <motion.div
                  key={index}
                  className="related-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <img src={relatedService.image} alt={relatedService.title} />
                  <h4>{relatedService.title}</h4>
                  <p>{relatedService.description}</p>
                  <Link to={`/service/${WEBSITE_CONFIG.services.indexOf(relatedService) + 1}`} className="view-btn">
                    View Details
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      </div>

      {showQuoteModal && <QuoteModal />}
    </div>
  );
};

export default ServiceDetail;