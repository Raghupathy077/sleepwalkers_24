import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/ServiceDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [showBuyModal, setShowBuyModal] = useState(false);
  
  const product = WEBSITE_CONFIG.products[parseInt(id) - 1];
  
  if (!product) {
    return (
      <div className="service-not-found">
        <div className="container">
          <h1>Product Not Found</h1>
          <Link to="/products" className="back-btn">Back to Products</Link>
        </div>
      </div>
    );
  }

  const handleBuyProduct = () => {
    setShowBuyModal(true);
  };

  const BuyModal = () => (
    <div className="modal-overlay" onClick={() => setShowBuyModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setShowBuyModal(false)}>×</button>
        <h3>Purchase {product.title}</h3>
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
        <p className="quote-note">Contact us to discuss pricing and availability for this product.</p>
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
            <Link to="/">Home</Link> / <Link to="/products">Products</Link> / {product.title}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {product.title}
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
              <img src={product.image} alt={product.title} />
            </motion.div>

            <motion.div
              className="service-info"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="service-price">
                <span className="price-label">Price:</span>
                <span className="price-value">{product.price}</span>
              </div>

              <div className="service-description">
                <h3>Product Description</h3>
                <p>{product.fullDescription}</p>
              </div>

              <div className="service-features">
                <h3>Key Features</h3>
                <ul>
                  {product.features.map((feature, index) => (
                    <li key={index}>
                      <i className="fas fa-check"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-actions" style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                marginTop: '30px',
                width: '100%'
              }}>
                <button className="buy-btn-green" onClick={handleBuyProduct} style={{ 
                  padding: '18px 50px', 
                  fontSize: '1.2rem', 
                  fontWeight: '600',
                  minWidth: '200px',
                  textAlign: 'center'
                }}>
                  <i className="fas fa-shopping-cart" style={{ marginRight: '8px' }}></i>
                  Buy This Product
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="related-services">
        <div className="container">
          <h2>Other Products</h2>
          <div className="related-grid">
            {WEBSITE_CONFIG.products
              .filter((_, index) => index !== parseInt(id) - 1)
              .slice(0, 2)
              .map((relatedProduct, index) => (
                <motion.div
                  key={index}
                  className="related-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <img src={relatedProduct.image} alt={relatedProduct.title} />
                  <h4>{relatedProduct.title}</h4>
                  <p>{relatedProduct.shortDescription}</p>
                  <Link to={`/product/${WEBSITE_CONFIG.products.indexOf(relatedProduct) + 1}`} className="view-btn-green">
                    View Details
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      </div>

      {showBuyModal && <BuyModal />}
    </div>
  );
};

export default ProductDetail;