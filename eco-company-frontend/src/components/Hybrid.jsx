import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const Hybrid = () => {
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
            <a href="/">Home</a> / <a href="#">Renewable Energy</a> / <a href="#">Solar Panel Cleaning Robots</a> / Hybrid
          </div>
          <h1>Hybrid Zero Dirt Bots (Wet & Dry)</h1>
          <p>Flexible operation in varying environments with dual cleaning capabilities</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-tint"></i>
              </div>
              <h3>Wet & Dry Cleaning Capability</h3>
              <p>Versatile cleaning system that adapts to different environmental conditions and cleaning requirements.</p>
              <ul>
                <li>Dual cleaning modes</li>
                <li>Adaptive operation</li>
                <li>Weather-responsive cleaning</li>
                <li>Optimal cleaning selection</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-umbrella"></i>
              </div>
              <h3>Rain Protection</h3>
              <p>Advanced weather protection system ensuring safe operation during adverse conditions.</p>
              <ul>
                <li>Waterproof design</li>
                <li>Weather sensors</li>
                <li>Automatic shelter mode</li>
                <li>Storm protection</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-feather"></i>
              </div>
              <h3>Scratch-less Cleaning Mechanism</h3>
              <p>Gentle yet effective cleaning technology that protects panel surfaces in all cleaning modes.</p>
              <ul>
                <li>Surface-safe operation</li>
                <li>Gentle cleaning brushes</li>
                <li>No panel damage</li>
                <li>Protective cleaning action</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-sync-alt"></i>
              </div>
              <h3>Flexible Operation</h3>
              <p>Adaptable to varying environmental conditions with intelligent mode switching.</p>
              <ul>
                <li>Environment adaptation</li>
                <li>Smart mode selection</li>
                <li>Flexible scheduling</li>
                <li>Condition-based operation</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-thermometer-half"></i>
              </div>
              <h3>Temperature Adaptive</h3>
              <p>Smart temperature monitoring and adaptive cleaning based on environmental conditions.</p>
              <ul>
                <li>Temperature sensors</li>
                <li>Heat-adaptive operation</li>
                <li>Thermal protection</li>
                <li>Climate optimization</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-globe-americas"></i>
              </div>
              <h3>Global Compatibility</h3>
              <p>Designed for worldwide deployment with adaptability to diverse climatic conditions.</p>
              <ul>
                <li>Multi-climate operation</li>
                <li>Global standards compliance</li>
                <li>Regional customization</li>
                <li>Universal deployment</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Hybrid Technology Benefits</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-exchange-alt"></i>
                <h4>Dual Mode Operation</h4>
                <p>Seamless switching between wet and dry cleaning modes</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-cloud-rain"></i>
                <h4>Weather Adaptive</h4>
                <p>Intelligent response to changing weather conditions</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-globe"></i>
                <h4>Universal Application</h4>
                <p>Suitable for diverse environmental conditions worldwide</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Adapt to Any Environment</h2>
            <p>Experience the versatility of hybrid cleaning technology that works in any weather condition.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-cloud-sun"></i>
              Get Hybrid Solution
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

export default Hybrid;