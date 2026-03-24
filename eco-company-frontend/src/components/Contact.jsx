import React, { useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const controls = useAnimation();

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start('visible');
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('contact');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [controls]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1000);
  };

  const textVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 120,
        duration: 0.6
      }
    }
  };

  const formVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
        duration: 0.7
      }
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.h2
          variants={textVariants}
          initial="hidden"
          animate={controls}
          style={{ color: 'var(--primary-green)' }}
        >
          Contact Us
        </motion.h2>
        
        <div className="contact-content">
          <motion.div 
            className="contact-form-section"
            variants={formVariants}
            initial="hidden"
            animate={controls}
          >
            <h3>Enquiry Us</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <motion.input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02, y: -2 }}
              />
              <motion.input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02, y: -2 }}
              />
              <motion.input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02, y: -2 }}
              />
              <motion.input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02, y: -2 }}
              />
              <motion.textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                whileFocus={{ scale: 1.02, y: -2 }}
              ></motion.textarea>
              <motion.button 
                type="submit" 
                disabled={isSubmitting}
                whileHover={{ 
                  scale: 1.08,
                  y: -4,
                  boxShadow: "0 15px 35px rgba(76, 175, 80, 0.5)",
                  background: "linear-gradient(135deg, #66BB6A 0%, #4CAF50 100%)",
                  transition: { duration: 0.3, type: "spring", stiffness: 300 }
                }}
                whileTap={{ scale: 0.92 }}
                animate={{
                  boxShadow: [
                    "0 8px 25px rgba(76, 175, 80, 0.4)",
                    "0 12px 35px rgba(76, 175, 80, 0.5)",
                    "0 8px 25px rgba(76, 175, 80, 0.4)"
                  ],
                  transition: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>
          
          <motion.div 
            className="contact-info"
            variants={textVariants}
            initial="hidden"
            animate={controls}
          >
            <h3>Reach Out to Us</h3>
            <div className="info-item">
              <div className="info-icon">
                <i className="fas fa-phone"></i>
              </div>
              <div>
                <h4>Talk to Our Team</h4>
                <p>+91-9574164821</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <h4>Email</h4>
                <p>sleepwalkerscc@sleepwalkers.in</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <h4>Address</h4>
                <p>#Bajanai Koil Street, Vallanchery<br />Guduvanchery Post, Chennai<br />Tamilnadu, India 603202</p>
                <div className="social-media">
                  <h4>Follow Us</h4>
                  <div className="contact-social-links">
                    <a href="https://wa.me/919574164821" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                      <i className="fab fa-whatsapp"></i>
                    </a>
                    <a href="https://facebook.com/sleepwalkers" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="https://twitter.com/sleepwalkers" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href="https://youtube.com/sleepwalkers" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                      <i className="fab fa-youtube"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {showSuccess && (
        <motion.div 
          className="success-popup"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
        >
          <div className="success-content">
            <span className="checkmark">✓</span>
            <p>Message sent successfully!</p>
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Contact;