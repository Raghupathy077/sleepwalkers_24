import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/RenewablePages.css';

const DesignTransmissionLines = () => {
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
            <a href="/">Home</a> / <a href="#">Transmission Lines</a> / Design of Transmission Lines
          </div>
          <h1>Design of Transmission Lines</h1>
          <p>Comprehensive transmission line design solutions using advanced engineering software</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="design-overview full-width">
            <div className="overview-content-full">
              <div className="overview-text-full">
                <h2>Our Design Excellence</h2>
                <p className="large-paragraph">
                  Our tower & foundations are designed using software like PLS TOWER which enables us to address the customer demand efficiently and effectively. Our innovative tower & foundation designs help to reduce the site build cost without affecting the structure's potential and sturdiness.
                </p>
              </div>
              <div className="overview-image">
                <img 
                  src="/tower-image.jpg" 
                  alt="Transmission Tower Design" 
                  style={{width: '100%', height: 'auto', borderRadius: '8px'}}
                  onError={(e) => {e.target.style.display='none'}}
                />
              </div>
            </div>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-broadcast-tower"></i>
              </div>
              <h3>Single/Double Circuit Towers</h3>
              <p>Complete tower solutions for all voltage levels with optimized designs for maximum efficiency.</p>
              <div className="service-highlight">
                ♦ Single/Double Circuit all type of towers upto 1200kV
              </div>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-project-diagram"></i>
              </div>
              <h3>Multi Circuit Solutions</h3>
              <p>Advanced multi-circuit and multi-voltage tower designs for complex transmission requirements.</p>
              <div className="service-highlight">
                ♦ Multi circuit tower up-to 400kV<br/>
                ♦ Multi circuit and multi voltage towers
              </div>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-water"></i>
              </div>
              <h3>Special Towers</h3>
              <p>Specialized tower designs for challenging environments and unique crossing requirements.</p>
              <div className="service-highlight">
                ♦ Special towers (River Crossing, Sea crossing etc.)
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-layer-group"></i>
              </div>
              <h3>All Soil Types Foundation</h3>
              <p>Comprehensive foundation solutions adapted to various soil conditions and geological requirements.</p>
              <div className="service-highlight">
                ♦ All soil types of Foundation designs
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Pile Foundation Systems</h3>
              <p>Advanced pile foundation designs for transmission line structures in challenging ground conditions.</p>
              <div className="service-highlight">
                ♦ Pile foundation designs in design of transmission lines
              </div>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <i className="fas fa-network-wired"></i>
              </div>
              <h3>Multi Circuit and Multi Voltage Towers</h3>
              <p>Advanced tower designs supporting multiple circuits and voltage levels for complex transmission networks.</p>
              <div className="service-highlight">
                ♦ Multi circuit and multi voltage towers
              </div>
            </div>
          </div>
          
          <div className="software-section">
            <h2>Design Software & Tools</h2>
            <div className="software-grid">
              <div className="software-item">
                <i className="fas fa-desktop"></i>
                <h4>PLS TOWER</h4>
                <p>Advanced tower design and analysis software for optimal structural solutions</p>
              </div>
              <div className="software-item">
                <i className="fas fa-calculator"></i>
                <h4>Foundation Analysis</h4>
                <p>Comprehensive soil analysis and foundation design tools</p>
              </div>
              <div className="software-item">
                <i className="fas fa-chart-line"></i>
                <h4>Cost Optimization</h4>
                <p>Innovative designs that reduce site build costs while maintaining structural integrity</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Get Expert Design Solutions</h2>
            <p>Contact our transmission line design specialists for comprehensive engineering solutions tailored to your project requirements.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-drafting-compass"></i>
              Request Design Consultation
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

export default DesignTransmissionLines;