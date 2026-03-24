import React from 'react';
import '../styles/RenewablePages.css';

const RenewableProjects = () => {
  return (
    <div className="renewable-page">
      <div className="renewable-hero">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a> / <a href="#">Renewable Energy</a> / Projects
          </div>
          <h1>Renewable Energy Projects</h1>
          <p>Explore our successful renewable energy implementations worldwide</p>
        </div>
      </div>
      
      <div className="renewable-content">
        <div className="container">
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-solar-panel"></i>
              </div>
              <div className="project-info">
                <h3>Solar Farm Installation</h3>
                <p className="project-location">California, USA</p>
                <p>50MW solar photovoltaic installation providing clean energy to 15,000 homes.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 50MW Capacity</span>
                  <span><i className="fas fa-home"></i> 15,000 Homes</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-wind"></i>
              </div>
              <div className="project-info">
                <h3>Offshore Wind Farm</h3>
                <p className="project-location">North Sea, Europe</p>
                <p>120MW offshore wind installation with 40 turbines generating sustainable power.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 120MW Capacity</span>
                  <span><i className="fas fa-wind"></i> 40 Turbines</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-industry"></i>
              </div>
              <div className="project-info">
                <h3>Industrial Solar Solution</h3>
                <p className="project-location">Mumbai, India</p>
                <p>Commercial rooftop solar system reducing industrial carbon footprint by 60%.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 25MW Capacity</span>
                  <span><i className="fas fa-leaf"></i> 60% Reduction</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-water"></i>
              </div>
              <div className="project-info">
                <h3>Micro-Hydro Plant</h3>
                <p className="project-location">Nepal</p>
                <p>5MW run-of-river hydroelectric system powering remote mountain communities.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 5MW Capacity</span>
                  <span><i className="fas fa-mountain"></i> Remote Area</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-seedling"></i>
              </div>
              <div className="project-info">
                <h3>Biomass Power Plant</h3>
                <p className="project-location">Brazil</p>
                <p>15MW biomass facility converting agricultural waste into clean electricity.</p>
                <div className="project-stats">
                  <span><i className="fas fa-bolt"></i> 15MW Capacity</span>
                  <span><i className="fas fa-recycle"></i> Waste-to-Energy</span>
                </div>
              </div>
            </div>
            
            <div className="project-card">
              <div className="project-image">
                <i className="fas fa-thermometer-half"></i>
              </div>
              <div className="project-info">
                <h3>Geothermal Heating</h3>
                <p className="project-location">Iceland</p>
                <p>District heating system serving 10,000 residents with geothermal energy.</p>
                <div className="project-stats">
                  <span><i className="fas fa-fire"></i> 30MW Thermal</span>
                  <span><i className="fas fa-users"></i> 10,000 Residents</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="project-locations">
            <h2>Our Project Locations</h2>
            <p>We have successfully delivered renewable energy projects across major cities in India</p>
            <div className="locations-grid">
              <div className="location-card">
                <div className="location-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <h3>Chennai</h3>
                <p>Solar installations and wind energy projects across Tamil Nadu's industrial hub</p>
              </div>
              
              <div className="location-card">
                <div className="location-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <h3>Kolkata</h3>
                <p>Renewable energy solutions for West Bengal's commercial and residential sectors</p>
              </div>
              
              <div className="location-card">
                <div className="location-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <h3>Mumbai</h3>
                <p>Large-scale solar and hybrid energy systems for Maharashtra's metropolitan area</p>
              </div>
              
              <div className="location-card">
                <div className="location-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <h3>Delhi</h3>
                <p>Smart grid integration and renewable energy projects in India's capital region</p>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <h2>Start Your Project</h2>
            <p>Let us help you implement a custom renewable energy solution for your organization.</p>
            <a href="/contact" className="cta-button">
              <i className="fas fa-rocket"></i>
              Launch Project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenewableProjects;