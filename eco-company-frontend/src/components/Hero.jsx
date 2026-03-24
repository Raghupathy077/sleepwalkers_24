import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/Hero.css';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const slideVariants = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 120,
        duration: 0.8
      }
    }
  };

  return (
    <section 
      id="home" 
      className="hero" 
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(/001.png.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center left',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="hero-content">
        <motion.div 
          className={`hero-center hero-${WEBSITE_CONFIG.hero.alignment}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={slideVariants}
            style={{ color: 'white' }}
          >
            {WEBSITE_CONFIG.hero.title}
          </motion.h1>
          <motion.p
            variants={slideVariants}
            style={{ color: 'white', marginBottom: '0' }}
          >
            {WEBSITE_CONFIG.hero.description1}
          </motion.p>
          <motion.p
            variants={slideVariants}
            style={{ color: 'white', marginTop: '0' }}
          >
            {WEBSITE_CONFIG.hero.description2}
          </motion.p>
          <motion.button 
            className="cta-button"
            onClick={() => window.open('https://wa.me/919574164821?text=Hi, I would like to know further more services.', '_blank')}
            variants={slideVariants}
            whileHover={{ 
              scale: 1.1,
              y: -5,
              boxShadow: "0 15px 35px rgba(76, 175, 80, 0.5)",
              background: "linear-gradient(135deg, #66BB6A 0%, #4CAF50 100%)",
              transition: { duration: 0.3, type: "spring", stiffness: 300 }
            }}
            whileTap={{ 
              scale: 0.9,
              y: 0,
              transition: { duration: 0.1 }
            }}
            animate={{
              boxShadow: [
                "0 5px 15px rgba(76, 175, 80, 0.3)",
                "0 8px 25px rgba(76, 175, 80, 0.4)",
                "0 5px 15px rgba(76, 175, 80, 0.3)"
              ],
              transition: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            {WEBSITE_CONFIG.hero.ctaText}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;