import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/Blog.css';

const Products = () => {
  const navigate = useNavigate();

  const handleViewProduct = (productIndex) => {
    navigate(`/product/${productIndex + 1}`);
  };

  const handleBuyProduct = (product) => {
    const message = `Hi, I'm interested in purchasing the ${product.title}. ${product.shortDescription} Could you please provide more details about pricing and availability?`;
    const whatsappUrl = `https://wa.me/919574164821?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleViewAllProducts = () => {
    navigate('/products');
  };

  return (
    <section id="products" className="blog">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Our Products
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          style={{ textAlign: 'center', marginBottom: '3rem', color: '#666' }}
        >
          Innovative solutions and engineering expertise for power transmission and renewable energy
        </motion.p>
        
        <div className="blog-grid">
          {WEBSITE_CONFIG.products.slice(0, 3).map((product, index) => (
            <motion.article 
              key={index} 
              className="blog-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="blog-image">
                <img src={product.image} alt={product.title} />
              </div>
              <div className="blog-content">
                <h3>{product.title}</h3>
                <p className="blog-excerpt">{product.shortDescription}</p>
                <div className="service-features">
                  <ul>
                    {product.features.slice(0, 3).map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="product-actions" style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
                  <button 
                    className="btn-primary"
                    onClick={() => handleBuyProduct(product)}
                  >
                    Buy Product
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div 
          className="view-all-products"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <button 
            className="btn-primary"
            onClick={handleViewAllProducts}
          >
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;