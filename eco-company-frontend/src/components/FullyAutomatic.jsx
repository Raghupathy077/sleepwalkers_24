import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const FullyAutomatic = () => {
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
            <a href="/">Home</a> / <a href="#">Renewable Energy</a> / <a href="#">Solar Panel Cleaning Robots</a> / Fully Automatic
          </div>
          <h1>Fully Automatic Zero Dirt Bots</h1>
          <p>Advanced autonomous cleaning technology for large-scale PV plants</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-broom"></i>
              </div>
              <h3>Dry Cleaning Technology</h3>
              <p>Advanced dry cleaning system that removes dust and debris without water usage.</p>
              <ul>
                <li>No water consumption</li>
                <li>Effective dust removal</li>
                <li>Environmentally friendly</li>
                <li>Cost-effective operation</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-droplet-slash"></i>
              </div>
              <h3>Waterless & Scratch-less Cleaning</h3>
              <p>Innovative cleaning mechanism that protects panel surfaces while ensuring thorough cleaning.</p>
              <ul>
                <li>Zero water requirement</li>
                <li>Scratch-free operation</li>
                <li>Panel surface protection</li>
                <li>Gentle cleaning action</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-robot"></i>
              </div>
              <h3>Fully Autonomous Operation</h3>
              <p>Complete automation with intelligent navigation and cleaning patterns.</p>
              <ul>
                <li>Self-navigating system</li>
                <li>Automated scheduling</li>
                <li>No human intervention</li>
                <li>Smart path optimization</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-industry"></i>
              </div>
              <h3>Large-Scale PV Plants</h3>
              <p>Specifically designed for efficient operation in large-scale solar installations.</p>
              <ul>
                <li>High-capacity cleaning</li>
                <li>Scalable deployment</li>
                <li>Industrial-grade durability</li>
                <li>Optimized for large arrays</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-microchip"></i>
              </div>
              <h3>AI-Powered Intelligence</h3>
              <p>Advanced artificial intelligence for optimal cleaning performance and efficiency.</p>
              <ul>
                <li>Machine learning algorithms</li>
                <li>Adaptive cleaning patterns</li>
                <li>Predictive maintenance</li>
                <li>Smart decision making</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>24/7 Operation Capability</h3>
              <p>Continuous operation capability with intelligent scheduling and energy management.</p>
              <ul>
                <li>Round-the-clock operation</li>
                <li>Optimal timing algorithms</li>
                <li>Energy-efficient scheduling</li>
                <li>Weather-adaptive operation</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Fully Automatic Features</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-magic"></i>
                <h4>Zero Intervention</h4>
                <p>Complete autonomous operation requiring no manual oversight</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-tachometer-alt"></i>
                <h4>High Efficiency</h4>
                <p>Maximum cleaning efficiency with optimized cleaning cycles</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-expand-arrows-alt"></i>
                <h4>Scalable Solution</h4>
                <p>Easily scalable for installations of any size</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Automate Your Solar Cleaning</h2>
            <p>Experience the future of solar panel maintenance with our fully automatic cleaning solution.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-rocket"></i>
              Get Fully Automatic Solution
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

export default FullyAutomatic;