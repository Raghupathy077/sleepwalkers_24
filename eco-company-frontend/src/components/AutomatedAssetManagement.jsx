import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const AutomatedAssetManagement = () => {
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
            <a href="/">Home</a> / <a href="#">Projects / Services</a> / Automated Asset Management
          </div>
          <h1>Automated Asset Management</h1>
          <p>Sleepwalkers provides overall health management of transmission assets to predict remaining life and avoid premature replacement</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="design-overview full-width">
            <div className="overview-content-full">
              <div className="overview-text-full">
                <h2>Comprehensive Asset Health Management</h2>
                <p className="large-paragraph">
                  Sleepwalkers provides overall health management of transmission assets to predict remaining life and avoid premature replacement. Our automated asset management solutions help utilities and asset owners formulate effective maintenance strategies and reduce operational risks.
                </p>
              </div>
              <div className="overview-image">
                <img 
                  src="/asset-management.jpg" 
                  alt="Asset Management" 
                  style={{width: '100%', height: 'auto', borderRadius: '8px'}}
                  onError={(e) => {e.target.style.display='none'}}
                />
              </div>
            </div>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Transmission Asset Condition Assessment</h3>
              <p>Comprehensive evaluation of transmission asset health using advanced diagnostic techniques and monitoring systems.</p>
              <ul>
                <li>Real-time condition monitoring</li>
                <li>Asset health scoring</li>
                <li>Performance trend analysis</li>
                <li>Risk assessment protocols</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <h3>Predictive Maintenance Planning</h3>
              <p>Data-driven maintenance strategies that optimize asset performance while minimizing operational disruptions.</p>
              <ul>
                <li>Maintenance scheduling optimization</li>
                <li>Resource allocation planning</li>
                <li>Cost-benefit analysis</li>
                <li>Failure prediction models</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Remaining Life Estimation</h3>
              <p>Accurate prediction of transmission component remaining life to support strategic asset replacement decisions.</p>
              <ul>
                <li>Life cycle analysis</li>
                <li>Degradation modeling</li>
                <li>End-of-life predictions</li>
                <li>Replacement planning</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-dollar-sign"></i>
              </div>
              <h3>Economical Asset Management</h3>
              <p>Cost-effective asset management practices that maximize return on investment while ensuring reliability.</p>
              <ul>
                <li>Cost optimization strategies</li>
                <li>Budget planning support</li>
                <li>ROI analysis</li>
                <li>Economic risk assessment</li>
              </ul>
            </div>
          </div>
          
          <div className="software-section">
            <h2>LineVue® Technology</h2>
            <div className="software-grid">
              <div className="software-item">
                <i className="fas fa-eye"></i>
                <h4>Modern Line-Mounted Inspection</h4>
                <p>LineVue® is a modern line-mounted inspection device developed by Kinectrics for comprehensive conductor assessment</p>
              </div>
              <div className="software-item">
                <i className="fas fa-search"></i>
                <h4>In-Situ Inspection</h4>
                <p>Used for in-situ inspection of conductors with steel or steel alloy core using non-destructive inspection methods</p>
              </div>
              <div className="software-item">
                <i className="fas fa-shield-alt"></i>
                <h4>Advanced Detection</h4>
                <p>Detects local breaks, deep pits, and remaining cross-sectional area with high precision and reliability</p>
              </div>
              <div className="software-item">
                <i className="fas fa-bolt"></i>
                <h4>Live Line Capability</h4>
                <p>Works on both cold line and live line (hotline) conditions for maximum operational flexibility</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Optimize Your Asset Management</h2>
            <p>Partner with Sleepwalkers to implement automated asset management solutions that extend asset life and reduce operational costs.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-cogs"></i>
              Get Asset Management Solutions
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

export default AutomatedAssetManagement;