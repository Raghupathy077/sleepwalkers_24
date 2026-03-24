import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const SemiAutomatic = () => {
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
            <a href="/">Home</a> / <a href="#">Renewable Energy</a> / <a href="#">Solar Panel Cleaning Robots</a> / Semi-Automatic
          </div>
          <h1>Semi-Automatic Zero Dirt Bots</h1>
          <p>Assisted cleaning operation perfect for medium-scale solar plants</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-hand-paper"></i>
              </div>
              <h3>Assisted Cleaning Operation</h3>
              <p>Perfect balance of automation and manual control for optimal cleaning results.</p>
              <ul>
                <li>Manual override capability</li>
                <li>Operator-assisted cleaning</li>
                <li>Flexible operation modes</li>
                <li>User-friendly controls</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Easy Installation</h3>
              <p>Simple installation process with minimal setup requirements and quick deployment.</p>
              <ul>
                <li>Quick setup process</li>
                <li>Minimal infrastructure needs</li>
                <li>Plug-and-play design</li>
                <li>Reduced installation time</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Battery Protection</h3>
              <p>Advanced battery management system ensuring longevity and reliable performance.</p>
              <ul>
                <li>Overcharge protection</li>
                <li>Temperature monitoring</li>
                <li>Smart charging cycles</li>
                <li>Extended battery life</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-solar-panel"></i>
              </div>
              <h3>Medium-Scale Solar Plants</h3>
              <p>Optimally designed for efficient operation in medium-scale solar installations.</p>
              <ul>
                <li>Perfect for mid-size arrays</li>
                <li>Cost-effective solution</li>
                <li>Balanced performance</li>
                <li>Scalable deployment</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-user-cog"></i>
              </div>
              <h3>User-Friendly Interface</h3>
              <p>Intuitive control interface designed for easy operation and monitoring.</p>
              <ul>
                <li>Simple control panel</li>
                <li>Visual status indicators</li>
                <li>Easy maintenance access</li>
                <li>Operator training support</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-wrench"></i>
              </div>
              <h3>Maintenance Support</h3>
              <p>Comprehensive maintenance support with easy access to components and diagnostics.</p>
              <ul>
                <li>Self-diagnostic features</li>
                <li>Easy component access</li>
                <li>Maintenance scheduling</li>
                <li>Technical support</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Semi-Automatic Advantages</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-balance-scale"></i>
                <h4>Balanced Control</h4>
                <p>Perfect balance between automation and manual control</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-dollar-sign"></i>
                <h4>Cost Effective</h4>
                <p>Optimal cost-performance ratio for medium installations</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-user-cog"></i>
                <h4>User Friendly</h4>
                <p>Easy to operate with intuitive control interface</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Perfect Balance of Control</h2>
            <p>Get the ideal combination of automation and control for your medium-scale solar installation.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-cogs"></i>
              Get Semi-Automatic Solution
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

export default SemiAutomatic;