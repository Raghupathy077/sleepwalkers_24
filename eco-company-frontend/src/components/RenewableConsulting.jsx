import React from 'react';
import '../styles/RenewablePages.css';

const RenewableConsulting = () => {
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Renewable Energy</a> / Consulting Services
          </div>
          <h1>Renewable Energy Consulting</h1>
          <p>Expert guidance for your sustainable energy transformation journey</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-search-dollar"></i>
              </div>
              <h3>Energy Assessment</h3>
              <p>Comprehensive analysis of your current energy usage and potential for renewable integration.</p>
              <ul>
                <li>Site evaluation and feasibility studies</li>
                <li>Energy consumption analysis</li>
                <li>ROI calculations and projections</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-drafting-compass"></i>
              </div>
              <h3>System Design</h3>
              <p>Custom renewable energy system design tailored to your specific requirements and constraints.</p>
              <ul>
                <li>Technical specifications</li>
                <li>3D modeling and simulations</li>
                <li>Regulatory compliance planning</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-tasks"></i>
              </div>
              <h3>Project Management</h3>
              <p>End-to-end project management ensuring successful implementation of your renewable energy solution.</p>
              <ul>
                <li>Timeline and milestone planning</li>
                <li>Vendor coordination</li>
                <li>Quality assurance and testing</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-file-contract"></i>
              </div>
              <h3>Regulatory Compliance</h3>
              <p>Navigate complex regulations and secure necessary permits for your renewable energy projects.</p>
              <ul>
                <li>Environmental impact assessments</li>
                <li>Grid connection approvals</li>
                <li>Government incentive applications</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h3>Performance Monitoring</h3>
              <p>Ongoing system monitoring and optimization to maximize energy production and efficiency.</p>
              <ul>
                <li>Real-time performance tracking</li>
                <li>Predictive maintenance scheduling</li>
                <li>Energy yield optimization</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Training & Support</h3>
              <p>Comprehensive training programs and ongoing technical support for your team.</p>
              <ul>
                <li>Operations and maintenance training</li>
                <li>24/7 technical support hotline</li>
                <li>System troubleshooting guides</li>
              </ul>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Our Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-certificate"></i>
                <h4>Certified Engineers</h4>
                <p>Licensed professionals with 15+ years experience</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-globe"></i>
                <h4>Global Projects</h4>
                <p>Successfully delivered 500+ projects worldwide</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-award"></i>
                <h4>Industry Recognition</h4>
                <p>Award-winning sustainable energy solutions</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Get Expert Consultation</h2>
            <p>Schedule a free consultation with our renewable energy specialists today.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-calendar"></i>
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenewableConsulting;