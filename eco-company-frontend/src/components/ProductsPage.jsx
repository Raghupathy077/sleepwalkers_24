import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/Blog.css';

const ProductsPage = () => {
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

    const element = document.getElementById('products-page');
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

  const handleViewProduct = (productIndex) => {
    navigate(`/product/${productIndex + 1}`);
  };

  const handleBuyProduct = (product) => {
    const message = `Hi, I'm interested in purchasing the ${product.title}. ${product.shortDescription} Could you please provide more details about pricing and availability?`;
    const whatsappUrl = `https://wa.me/919574164821?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="products-page" className="blog" style={{ paddingTop: '120px' }}>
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
            Our Professional Products
          </h1>
          <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '800px', margin: '0 auto' }}>
            Innovative engineering solutions and cutting-edge products for power transmission and renewable energy infrastructure.
          </p>
        </motion.div>
        
        <motion.div 
          className="blog-grid"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {WEBSITE_CONFIG.products.map((product, index) => (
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
                <img src={product.image} alt={product.title} />
              </div>
              <div className="blog-content">
                <h3>{product.title}</h3>
                <p className="blog-excerpt">{product.shortDescription}</p>
                
                <div className="service-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {product.features.slice(0, 4).map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="product-actions product-actions-center" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '20px' }}>
                  <motion.button 
                    className="view-product-btn"
                    onClick={() => handleBuyProduct(product)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ 
                      padding: '15px 40px', 
                      fontSize: '1.1rem', 
                      fontWeight: '600',
                      width: '200px',
                      height: '50px'
                    }}
                  >
                    Buy Product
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
          <h3 style={{ color: 'var(--primary-green)', marginBottom: '1rem' }}>Need Custom Engineering Solutions?</h3>
          <p style={{ color: '#666', marginBottom: '2rem' }}>
            We provide tailored engineering products and solutions for your specific requirements.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsPage;