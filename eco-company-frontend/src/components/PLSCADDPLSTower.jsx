import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const PLSCADDPLSTower = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / <a href="#">Engineering & Consultancy Services</a> / Design & Validation using PLS-CADD & PLS-TOWER
          </div>
          <h1>Design & Validation using PLS-CADD & PLS-TOWER</h1>
          <p>Sleepwalkers delivers detailed engineering using advanced PLS-CADD & PLS-TOWER software for optimal design verification</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-desktop"></i>
              </div>
              <h3>Advanced Engineering Software</h3>
              <p>Sleepwalkers utilizes industry-leading PLS-CADD and PLS-TOWER software for precise engineering analysis.</p>
              <ul>
                <li>PLS-CADD line design</li>
                <li>PLS-TOWER structural analysis</li>
                <li>Integrated design workflow</li>
                <li>Advanced modeling capabilities</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-check-double"></i>
              </div>
              <h3>Design Validation Services</h3>
              <p>Comprehensive validation of transmission line designs ensuring safety and reliability.</p>
              <ul>
                <li>Design verification</li>
                <li>Performance validation</li>
                <li>Safety factor analysis</li>
                <li>Code compliance checking</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-wind"></i>
              </div>
              <h3>Loading Scenario Analysis</h3>
              <p>Detailed analysis of various loading scenarios including wind, ice, and seismic conditions.</p>
              <ul>
                <li>Wind loading analysis</li>
                <li>Ice loading calculations</li>
                <li>Seismic load assessment</li>
                <li>Combined loading scenarios</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-mountain"></i>
              </div>
              <h3>Terrain & Altitude Analysis</h3>
              <p>Comprehensive analysis considering terrain variations and altitude effects on transmission line design.</p>
              <ul>
                <li>Terrain modeling</li>
                <li>Altitude corrections</li>
                <li>Topographical analysis</li>
                <li>Environmental factors</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Reliable Design Verification</h3>
              <p>Ensuring reliable and optimized design verification through advanced analytical methods.</p>
              <ul>
                <li>Structural reliability</li>
                <li>Performance optimization</li>
                <li>Risk assessment</li>
                <li>Design optimization</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-chart-area"></i>
              </div>
              <h3>Comprehensive Reporting</h3>
              <p>Detailed engineering reports with comprehensive analysis results and recommendations.</p>
              <ul>
                <li>Analysis reports</li>
                <li>Design documentation</li>
                <li>Calculation summaries</li>
                <li>Recommendation reports</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Sleepwalkers PLS Software Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-laptop-code"></i>
                <h4>Software Mastery</h4>
                <p>Expert proficiency in PLS-CADD and PLS-TOWER software applications</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-calculator"></i>
                <h4>Analytical Excellence</h4>
                <p>Advanced analytical capabilities for complex transmission line scenarios</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-thumbs-up"></i>
                <h4>Proven Results</h4>
                <p>Track record of successful design validation and optimization projects</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Optimize Your Transmission Design</h2>
            <p>Leverage Sleepwalkers' expertise in PLS-CADD and PLS-TOWER for reliable, optimized transmission line designs.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-cogs"></i>
              Get Design Validation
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

export default PLSCADDPLSTower;