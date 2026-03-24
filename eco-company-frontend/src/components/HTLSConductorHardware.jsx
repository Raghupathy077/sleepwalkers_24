import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const HTLSConductorHardware = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / <a href="#">Engineering & Consultancy Services</a> / HTLS Conductor & Hardware Development
          </div>
          <h1>HTLS Conductor & Hardware Development</h1>
          <p>Sleepwalkers specializes in HTLS conductor technology and compatible hardware development</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>HTLS Conductor Technology</h3>
              <p>Sleepwalkers specializes in High Temperature Low Sag conductor technology for enhanced transmission capacity.</p>
              <ul>
                <li>Advanced conductor materials</li>
                <li>High temperature resistance</li>
                <li>Low sag characteristics</li>
                <li>Enhanced current carrying capacity</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Line Rating Enhancement</h3>
              <p>Enhance transmission line ratings without altering existing tower structures or foundations.</p>
              <ul>
                <li>Increased power transmission</li>
                <li>No structural modifications</li>
                <li>Cost-effective upgrades</li>
                <li>Minimal downtime requirements</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Compatible Hardware Development</h3>
              <p>Development and selection of hardware components compatible with HTLS conductors.</p>
              <ul>
                <li>Custom hardware solutions</li>
                <li>Compatibility testing</li>
                <li>Performance optimization</li>
                <li>Quality assurance</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <h3>Cost-Effective Solutions</h3>
              <p>Reliable and cost-effective transmission solutions that maximize return on investment.</p>
              <ul>
                <li>Economic feasibility analysis</li>
                <li>Lifecycle cost optimization</li>
                <li>Budget-friendly implementations</li>
                <li>Value engineering</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Reliability & Performance</h3>
              <p>Ensuring high reliability and optimal performance of HTLS conductor systems.</p>
              <ul>
                <li>Performance monitoring</li>
                <li>Reliability testing</li>
                <li>Quality control measures</li>
                <li>Long-term durability</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-cogs"></i>
              </div>
              <h3>Technical Support</h3>
              <p>Comprehensive technical support throughout the project lifecycle.</p>
              <ul>
                <li>Design consultation</li>
                <li>Installation guidance</li>
                <li>Commissioning support</li>
                <li>Maintenance recommendations</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Sleepwalkers HTLS Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-thermometer-half"></i>
                <h4>High Temperature Performance</h4>
                <p>Specialized expertise in high-temperature conductor applications</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-expand-arrows-alt"></i>
                <h4>Low Sag Technology</h4>
                <p>Advanced low sag solutions for enhanced transmission efficiency</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-award"></i>
                <h4>Industry Standards</h4>
                <p>Compliance with international HTLS conductor standards</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Enhance Your Transmission Capacity</h2>
            <p>Partner with Sleepwalkers for advanced HTLS conductor solutions that maximize your transmission line performance.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-rocket"></i>
              Get HTLS Solutions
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

export default HTLSConductorHardware;