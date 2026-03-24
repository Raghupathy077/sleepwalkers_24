import React from 'react';
import '../styles/RenewablePages.css';

const TransmissionConsulting = () => {
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / Consulting Services
          </div>
          <h1>Transmission Line Consulting</h1>
          <p>Expert guidance for power transmission infrastructure development</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Grid Analysis</h3>
              <p>Comprehensive analysis of existing power grid infrastructure and optimization opportunities.</p>
              <ul>
                <li>Load flow analysis</li>
                <li>System stability studies</li>
                <li>Capacity planning assessments</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-drafting-compass"></i>
              </div>
              <h3>Infrastructure Design</h3>
              <p>Custom transmission line design tailored to your specific power distribution requirements.</p>
              <ul>
                <li>Route planning and surveying</li>
                <li>Tower and conductor selection</li>
                <li>Environmental impact assessment</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-hard-hat"></i>
              </div>
              <h3>Implementation Support</h3>
              <p>End-to-end project management for transmission line construction and commissioning.</p>
              <ul>
                <li>Construction supervision</li>
                <li>Quality control and testing</li>
                <li>Commissioning and handover</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Safety & Compliance</h3>
              <p>Ensure your transmission infrastructure meets all safety standards and regulatory requirements.</p>
              <ul>
                <li>Safety protocol development</li>
                <li>Regulatory compliance audits</li>
                <li>Risk assessment and mitigation</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-desktop"></i>
              </div>
              <h3>SCADA Integration</h3>
              <p>Advanced monitoring and control systems for real-time transmission line management.</p>
              <ul>
                <li>Remote monitoring systems</li>
                <li>Automated fault detection</li>
                <li>Data analytics and reporting</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-wrench"></i>
              </div>
              <h3>Maintenance Planning</h3>
              <p>Comprehensive maintenance strategies to ensure optimal transmission line performance.</p>
              <ul>
                <li>Preventive maintenance schedules</li>
                <li>Condition monitoring programs</li>
                <li>Asset lifecycle management</li>
              </ul>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-atom"></i>
              </div>
              <h3>Development of Overhead Conductor Alloys</h3>
              <p>Advanced metallurgical solutions for enhanced transmission line performance and efficiency.</p>
              <ul>
                <li>High-strength aluminum alloys</li>
                <li>Corrosion-resistant materials</li>
                <li>Temperature-resistant conductors</li>
              </ul>
              <a href="/overhead-conductor-alloys" className="btn-primary">Learn More</a>
            </div>
          </div>
          
          <div className="expertise-section">
            <h2>Our Expertise</h2>
            <div className="expertise-grid">
              <div className="expertise-item">
                <i className="fas fa-certificate"></i>
                <h4>Licensed Engineers</h4>
                <p>Certified electrical engineers with 20+ years experience</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-globe"></i>
                <h4>Global Experience</h4>
                <p>Successfully delivered 300+ transmission projects worldwide</p>
              </div>
              <div className="expertise-item">
                <i className="fas fa-award"></i>
                <h4>Industry Standards</h4>
                <p>Compliant with international power transmission standards</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Get Expert Consultation</h2>
            <p>Schedule a consultation with our transmission line specialists for your next project.</p>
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

export default TransmissionConsulting;