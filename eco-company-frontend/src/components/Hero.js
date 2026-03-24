import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/Hero.css';

const Hero = () => {
  const backgroundImages = [
    '/001.png.jpg',
    '/002.jpg', 
    '/003.jpg'
  ];
  
  const [currentBg, setCurrentBg] = useState(0);
  
  const handleBackgroundClick = () => {
    setCurrentBg((prev) => (prev + 1) % backgroundImages.length);
  };

  return (
    <section 
      className="hero" 
      id="home"
      style={{
        backgroundImage: `url(${backgroundImages[currentBg]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      onClick={handleBackgroundClick}
    >
      <div className="hero-overlay"></div>
      <div className="hero-container">
        <div className="hero-content">
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Expert maintenance solutions for solar panels and electrical transmission infrastructure.
          </motion.h1>
          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Maximize efficiency and ensure reliable power systems.
          </motion.p>
          <motion.div 
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a 
              href="https://wa.me/919574164821?text=Hi, I would like to know further more services."
              className="btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire Us
            </a>
          </motion.div>
        </div>
        <motion.div 
          className="hero-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="image-placeholder">
            <div className="placeholder-icon">🌱</div>
            <p>Click anywhere to change background</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;