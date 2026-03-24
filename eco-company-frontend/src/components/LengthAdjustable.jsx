import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const LengthAdjustable = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBackClick = () => {
    navigate('/');
    window.scrollTo(0, 0);
  };
  return (
    <div className="renewable-page">
      
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Renewable Energy</a> / <a href="#">Solar Panel Cleaning Robots</a> / Length Adjustable
          </div>
          <h1>Length Adjustable Bots</h1>
          <p>Desert-friendly and energy-independent design with flexible panel support</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-angle-double-up"></i>
              </div>
              <h3>Flexible Tilt Support</h3>
              <p>Advanced tilt adjustment system accommodating various panel angles and orientations.</p>
              <ul>
                <li>Multi-angle operation</li>
                <li>Automatic tilt adjustment</li>
                <li>Slope adaptation</li>
                <li>Optimal cleaning angles</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-expand-arrows-alt"></i>
              </div>
              <h3>Adjustable Length</h3>
              <p>Customizable length settings to accommodate different panel sizes and configurations.</p>
              <ul>
                <li>Variable length settings</li>
                <li>Panel size adaptation</li>
                <li>Flexible configuration</li>
                <li>Universal compatibility</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-sun"></i>
              </div>
              <h3>Desert-Friendly Design</h3>
              <p>Specially engineered for harsh desert conditions with superior dust and sand resistance.</p>
              <ul>
                <li>Sand-resistant components</li>
                <li>Heat-tolerant materials</li>
                <li>Dust-proof sealing</li>
                <li>Extreme weather operation</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Energy-Independent Design</h3>
              <p>Self-sustaining operation with renewable energy sources and efficient power management.</p>
              <ul>
                <li>Solar-powered operation</li>
                <li>Battery backup system</li>
                <li>Energy-efficient design</li>
                <li>Zero grid dependency</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-cogs"></i>
              </div>
              <h3>Modular Configuration</h3>
              <p>Flexible modular design allowing customization for specific installation requirements.</p>
              <ul>
                <li>Modular components</li>
                <li>Custom configurations</li>
                <li>Easy upgrades</li>
                <li>Scalable solutions</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-mountain"></i>
              </div>
              <h3>Terrain Adaptability</h3>
              <p>Advanced terrain adaptation capabilities for installations on varied topography.</p>
              <ul>
                <li>Slope compensation</li>
                <li>Uneven terrain handling</li>
                <li>Stability control</li>
                <li>Terrain mapping</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Length Adjustable Features</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-ruler"></i>
                <h4>Customizable Size</h4>
                <p>Adjustable to fit any panel configuration and size requirement</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-thermometer-half"></i>
                <h4>Extreme Weather Ready</h4>
                <p>Built to withstand harsh environmental conditions</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-battery-three-quarters"></i>
                <h4>Self-Powered</h4>
                <p>Independent energy system for continuous operation</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Flexible Solution for Any Installation</h2>
            <p>Get a customizable cleaning solution that adapts to your specific panel configuration and environmental conditions.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-adjust"></i>
              Get Adjustable Solution
            </a>
          </div>
          
          <div className="back-button-section">
            <button onClick={handleBackClick} className="back-button-bottom">
              <i className="fas fa-arrow-left"></i>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LengthAdjustable;