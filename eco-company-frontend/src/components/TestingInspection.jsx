import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const TestingInspection = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / <a href="#">Engineering & Consultancy Services</a> / Testing & Inspection
          </div>
          <h1>Testing & Inspection Services</h1>
          <p>Sleepwalkers provides comprehensive inspection and third-party testing services with international standards compliance</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-search"></i>
              </div>
              <h3>Comprehensive Inspection Services</h3>
              <p>Sleepwalkers offers thorough inspection services for all transmission line components and systems.</p>
              <ul>
                <li>Visual inspections</li>
                <li>Dimensional verification</li>
                <li>Quality assessments</li>
                <li>Compliance checking</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-certificate"></i>
              </div>
              <h3>Third-Party Testing</h3>
              <p>Independent third-party testing services ensuring unbiased and accurate results.</p>
              <ul>
                <li>Independent verification</li>
                <li>Unbiased testing protocols</li>
                <li>Certified test reports</li>
                <li>Quality assurance</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-globe"></i>
              </div>
              <h3>International Standards Compliance</h3>
              <p>Ensuring compliance with international transmission standards and regulations.</p>
              <ul>
                <li>IEC standards compliance</li>
                <li>IEEE standards adherence</li>
                <li>ASTM testing protocols</li>
                <li>Regional standard compliance</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>HTLS Conductor Testing</h3>
              <p>Specialized testing and inspection services for HTLS conductors and associated hardware.</p>
              <ul>
                <li>Conductor performance testing</li>
                <li>Temperature cycling tests</li>
                <li>Mechanical property testing</li>
                <li>Electrical performance verification</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>Tower & Foundation Inspection</h3>
              <p>Comprehensive inspection services for transmission towers and foundation systems.</p>
              <ul>
                <li>Structural integrity assessment</li>
                <li>Foundation stability evaluation</li>
                <li>Corrosion inspection</li>
                <li>Load capacity verification</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Technical Support & Supervision</h3>
              <p>Expert technical support and installation supervision throughout project execution.</p>
              <ul>
                <li>Installation guidance</li>
                <li>Quality control supervision</li>
                <li>Technical consultation</li>
                <li>Commissioning support</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Sleepwalkers Testing Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-microscope"></i>
                <h4>Advanced Testing</h4>
                <p>State-of-the-art testing facilities and methodologies</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-award"></i>
                <h4>Certified Processes</h4>
                <p>Certified testing processes and quality management systems</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-users"></i>
                <h4>Expert Team</h4>
                <p>Experienced team of testing and inspection professionals</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Ensure Quality & Compliance</h2>
            <p>Trust Sleepwalkers for comprehensive testing and inspection services that ensure your transmission systems meet the highest standards.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-check-circle"></i>
              Get Testing Services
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

export default TestingInspection;