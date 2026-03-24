import React from 'react';
import '../styles/RenewablePages.css';

const TransmissionProducts = () => {
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / Products
          </div>
          <h1>Transmission Line Products</h1>
          <p>Advanced transmission line solutions for power distribution networks</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="products-grid">
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-plug"></i>
              </div>
              <h3>Power Cables</h3>
              <p>High-voltage transmission cables for efficient power distribution across long distances.</p>
              <ul>
                <li>High conductivity materials</li>
                <li>Weather resistant insulation</li>
                <li>Long-distance capability</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-broadcast-tower"></i>
              </div>
              <h3>Transmission Towers</h3>
              <p>Robust steel towers designed for reliable power transmission infrastructure.</p>
              <ul>
                <li>Galvanized steel construction</li>
                <li>Wind resistant design</li>
                <li>Modular assembly system</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-sliders-h"></i>
              </div>
              <h3>Switchgear Systems</h3>
              <p>Advanced electrical switchgear for power control and protection systems.</p>
              <ul>
                <li>Automated switching technology</li>
                <li>Remote monitoring capability</li>
                <li>Safety protection systems</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Insulators</h3>
              <p>High-performance insulators for electrical isolation and safety in transmission systems.</p>
              <ul>
                <li>Ceramic and composite materials</li>
                <li>High voltage rating</li>
                <li>Weather and pollution resistant</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-microchip"></i>
              </div>
              <h3>Protection Relays</h3>
              <p>Digital protection relays for fault detection and system protection.</p>
              <ul>
                <li>Microprocessor-based technology</li>
                <li>Real-time fault analysis</li>
                <li>Communication protocols</li>
              </ul>
            </div>
            
            <div className="product-card">
              <div className="product-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Hardware & Fittings</h3>
              <p>Complete range of transmission line hardware and mounting accessories.</p>
              <ul>
                <li>Conductor clamps and spacers</li>
                <li>Guy wires and anchors</li>
                <li>Grounding equipment</li>
              </ul>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Power Your Infrastructure</h2>
            <p>Contact our transmission line experts to design the perfect power distribution solution.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-phone"></i>
              Get Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransmissionProducts;