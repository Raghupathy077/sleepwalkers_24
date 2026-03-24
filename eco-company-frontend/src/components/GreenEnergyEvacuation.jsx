import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const GreenEnergyEvacuation = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / <a href="#">Engineering & Consultancy Services</a> / Green Energy Evacuation
          </div>
          <h1>Green Energy Evacuation</h1>
          <p>Sleepwalkers supports green energy evacuation from solar and wind plants with reliable transmission solutions</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3>Renewable Energy Integration</h3>
              <p>Sleepwalkers specializes in integrating renewable energy sources into existing transmission networks.</p>
              <ul>
                <li>Solar plant integration</li>
                <li>Wind farm connectivity</li>
                <li>Grid synchronization</li>
                <li>Power quality management</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-solar-panel"></i>
              </div>
              <h3>Solar Power Evacuation</h3>
              <p>Comprehensive solutions for evacuating power from solar installations to the main grid.</p>
              <ul>
                <li>Solar farm connectivity</li>
                <li>DC to AC conversion systems</li>
                <li>Power conditioning</li>
                <li>Grid tie-in solutions</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-wind"></i>
              </div>
              <h3>Wind Power Transmission</h3>
              <p>Specialized transmission network design for efficient wind power evacuation.</p>
              <ul>
                <li>Wind farm collection systems</li>
                <li>Offshore transmission</li>
                <li>Variable power management</li>
                <li>Grid stability solutions</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-network-wired"></i>
              </div>
              <h3>Transmission Network Design</h3>
              <p>Custom transmission network design optimized for renewable energy evacuation requirements.</p>
              <ul>
                <li>Network topology design</li>
                <li>Capacity planning</li>
                <li>Load flow analysis</li>
                <li>System optimization</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Reliable Power Evacuation</h3>
              <p>Ensuring reliable and efficient power evacuation from renewable energy sources.</p>
              <ul>
                <li>System reliability analysis</li>
                <li>Redundancy planning</li>
                <li>Fault tolerance design</li>
                <li>Performance monitoring</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Efficiency Optimization</h3>
              <p>Maximizing transmission efficiency for optimal renewable energy utilization.</p>
              <ul>
                <li>Loss minimization</li>
                <li>Power factor correction</li>
                <li>Voltage regulation</li>
                <li>System efficiency analysis</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Sleepwalkers Green Energy Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-recycle"></i>
                <h4>Renewable Integration</h4>
                <p>Specialized expertise in renewable energy grid integration</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-plug"></i>
                <h4>Grid Connectivity</h4>
                <p>Advanced solutions for seamless grid connectivity</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-globe"></i>
                <h4>Sustainable Solutions</h4>
                <p>Commitment to sustainable and environmentally friendly solutions</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Accelerate Green Energy Transition</h2>
            <p>Partner with Sleepwalkers to efficiently evacuate renewable energy and contribute to a sustainable future.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-leaf"></i>
              Get Green Solutions
            </a>
          </div>
          
          <div className="back-button-section">
            <button onClick={() => {navigate('/'); setTimeout(() => window.scrollTo(0, 0), 100);}} className="back-button-bottom">
              <i className="fas fa-arrow-left"></i>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GreenEnergyEvacuation;