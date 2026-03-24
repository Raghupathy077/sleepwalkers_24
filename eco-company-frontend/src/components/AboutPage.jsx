import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/AboutPage.css';

const AboutPage = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBackClick = () => {
    navigate('/');
    window.scrollTo(0, 0);
  };

  const clients = WEBSITE_CONFIG.clients;
  
  const testimonials = [
    {
      id: 1,
      name: 'John Smith',
      role: 'CEO, Solar Energy Corp',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      review: 'Exceptional service! Their Zero Dirt robot technology has revolutionized our solar panel maintenance. Highly recommended for any solar installation.'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Operations Manager, Green Power Ltd',
      photo: 'https://images.unsplash.com/photo-1494790108755-2616c9c0e8e0?w=100&h=100&fit=crop&crop=face',
      review: 'Professional team with cutting-edge technology. The water-free cleaning system is perfect for our desert installations. Outstanding results every time.'
    },
    {
      id: 3,
      name: 'Michael Chen',
      role: 'Technical Director, EcoSolutions',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      review: 'Reliable and efficient service. Their indigenous robot design shows real innovation in the renewable energy sector. Great partnership experience.'
    },
    {
      id: 4,
      name: 'Lisa Rodriguez',
      role: 'Project Manager, SunTech Industries',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      review: 'The transmission line maintenance service is top-notch. Quick response times and thorough inspections. They truly understand our business needs.'
    }
  ];

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % clients.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPaused, clients.length]);

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About {WEBSITE_CONFIG.company.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {WEBSITE_CONFIG.company.tagline}
          </motion.p>
        </div>
      </div>

      <div className="about-content">
        <div className="container">
          <motion.div 
            className="about-main"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="about-text">
              <h2>{WEBSITE_CONFIG.about.title}</h2>
              <p>{WEBSITE_CONFIG.about.description}</p>
              <p>We are a diverse and unified team thinking and creating our offerings to improve the life of all the species on our planet. We have diversified our offerings in the energy sectors, pushing the boundaries & trends creating a new benchmark since 2016.</p>
              
              <div className="stats">
                {WEBSITE_CONFIG.about.stats.map((stat, index) => (
                  <motion.div 
                    key={index}
                    className="stat-item"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
                  >
                    <span className="stat-number">{stat.number}</span>
                    <span className="stat-label">{stat.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="about-image">
              <motion.img 
                src={WEBSITE_CONFIG.about.image} 
                alt="About us"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Clients Section */}
      <div className="clients-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Clients
          </motion.h2>
          <div 
            className="clients-carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div 
              className="clients-track"
              style={{ transform: `translateX(-${currentSlide * (100 / 3)}%)` }}
            >
              {[...clients, ...clients].map((client, index) => (
                <div key={`${client.name}-${index}`} className="client-logo">
                  <i className={client.icon}></i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="testimonials-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            What Our Clients Say
          </motion.h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={testimonial.id}
                className="testimonial-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star"></i>
                  ))}
                </div>
                <p>"{testimonial.review}"</p>
                <div className="author">
                  <img 
                    src={testimonial.photo} 
                    alt={testimonial.name}
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=4CAF50&color=fff&size=100`;
                    }}
                  />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <div className="back-button-section">
          <button onClick={handleBackClick} className="back-button-bottom">
            <i className="fas fa-arrow-left"></i>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;