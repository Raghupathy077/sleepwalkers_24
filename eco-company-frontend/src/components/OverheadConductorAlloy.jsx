import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const OverheadConductorAlloy = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / <a href="#">Engineering & Consultancy Services</a> / Overhead Conductor Alloy Development
          </div>
          <h1>Overhead Conductor Alloy Development</h1>
          <p>Sleepwalkers offers specialized alloy development for overhead conductors with metallurgical expertise</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-atom"></i>
              </div>
              <h3>Alloy Development Services</h3>
              <p>Sleepwalkers provides comprehensive alloy development services for overhead conductor applications.</p>
              <ul>
                <li>Custom alloy formulations</li>
                <li>Material property optimization</li>
                <li>Performance enhancement</li>
                <li>Application-specific solutions</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-industry"></i>
              </div>
              <h3>Aluminium & Special Alloy Support</h3>
              <p>Comprehensive support for aluminium and special alloy wire rod development and production.</p>
              <ul>
                <li>Aluminium alloy expertise</li>
                <li>Special alloy formulations</li>
                <li>Wire rod specifications</li>
                <li>Production optimization</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-microscope"></i>
              </div>
              <h3>Metallurgical Consultancy</h3>
              <p>Expert metallurgical consultancy services for conductor alloy development and optimization.</p>
              <ul>
                <li>Material analysis</li>
                <li>Microstructure evaluation</li>
                <li>Property characterization</li>
                <li>Performance assessment</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>Quality Control & Testing</h3>
              <p>Rigorous quality control and testing protocols to ensure alloy performance and reliability.</p>
              <ul>
                <li>Comprehensive testing protocols</li>
                <li>Quality assurance systems</li>
                <li>Performance validation</li>
                <li>Compliance verification</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-cogs"></i>
              </div>
              <h3>Manufacturing Process Optimization</h3>
              <p>Optimization of manufacturing processes for improved efficiency and cost reduction.</p>
              <ul>
                <li>Process improvement</li>
                <li>Efficiency enhancement</li>
                <li>Yield optimization</li>
                <li>Waste reduction</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Cost Reduction Strategies</h3>
              <p>Strategic approaches to reduce manufacturing costs while maintaining quality standards.</p>
              <ul>
                <li>Cost analysis</li>
                <li>Value engineering</li>
                <li>Material optimization</li>
                <li>Economic feasibility</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Sleepwalkers Metallurgical Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-flask"></i>
                <h4>Advanced Metallurgy</h4>
                <p>Deep expertise in metallurgical science and alloy development</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-certificate"></i>
                <h4>Quality Standards</h4>
                <p>Adherence to international quality and testing standards</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-lightbulb"></i>
                <h4>Innovation Focus</h4>
                <p>Continuous innovation in conductor alloy technology</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Advanced Alloy Solutions</h2>
            <p>Partner with Sleepwalkers for cutting-edge alloy development that enhances conductor performance and reduces costs.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-atom"></i>
              Get Alloy Solutions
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

export default OverheadConductorAlloy;