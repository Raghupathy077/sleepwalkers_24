import React from 'react';
import { Link } from 'react-router-dom';
import { WEBSITE_CONFIG } from '../config/websiteConfig';
import '../styles/FooterCustom.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>{WEBSITE_CONFIG.company.name}</h3>
              <p>{WEBSITE_CONFIG.company.description}</p>
            </div>
            <div className="social-links">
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

          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="contact-info">
              <div className="contact-item">
                <div>
                  <h5>ADDRESS</h5>
                  <p>#Bajanai Koil Street,Vallanchery, Guduvanchery Post,Chennai,Tamilnadu,India 603202</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <h5>CALL US</h5>
                  <p>+91-9574164821</p>
                </div>
              </div>
              <div className="contact-item">
                <div>
                  <h5>EMAIL US</h5>
                  <p>sleepwalkerscc@sleepwalkers.in</p>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/renewable-energy">Renewable Energy</Link></li>
              <li><Link to="/transmission-lines">Transmission Lines</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li><Link to="/service/1">Solar Panel Cleaning</Link></li>
              <li><Link to="/service/2">Transmission Line Maintenance</Link></li>
              <li><Link to="/service/3">Zero Dirt Robot</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Find Us</h4>
            <div className="footer-map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8267!2d80.0622!3d12.8456!2m3!1f0!2f0!3f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUwJzQ0LjIiTiA4MMKwMDMnNDMuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Company Location"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 {WEBSITE_CONFIG.company.name}. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;